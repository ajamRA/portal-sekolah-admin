(function () {
  const STORAGE_KEY = "skmkj_murid_local_changes_v1";
  const SNAPSHOT_STORAGE_KEY = "skmkj_pibg_snapshot_preview_v1";
  const PARENT_NAME_PATTERN = /\b(?:BIN|BINTI|BT|BTE|A\/P|A\/L)\s+(.+)$/;

  function normalize(value) {
    return String(value || "")
      .trim()
      .toUpperCase()
      .replace(/\s+/g, " ");
  }

  function cleanIc(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function readStudentIc(student) {
    return cleanIc(student?.no_pengenalan || student?.icNumber || student?.ic || student?.noIc);
  }

  function readStudentName(student) {
    return normalize(student?.nama || student?.name);
  }

  function readStudentYear(student) {
    return normalize(student?.tahun || student?.year);
  }

  function readStudentClass(student) {
    return normalize(student?.kelas || student?.className).replace(/^AL /, "AL-");
  }

  function weakStudentKey(student) {
    return [readStudentName(student), readStudentYear(student), readStudentClass(student)].join("|");
  }

  function diffComparableStudent(student) {
    return {
      nama: readStudentName(student),
      tahun: readStudentYear(student),
      kelas: readStudentClass(student),
      no_pengenalan: readStudentIc(student),
      jantina: normalize(student?.jantina || student?.gender),
      rumah_sukan: normalize(student?.rumah_sukan || student?.rumahSukan),
      unit_beruniform: normalize(student?.unit_beruniform || student?.unitBeruniform),
      sukan_permainan: normalize(student?.sukan_permainan || student?.sukanPermainan),
      kelab_persatuan: normalize(student?.kelab_persatuan || student?.kelabPersatuan),
    };
  }

  function hasStudentChanged(oldStudent, newStudent) {
    const oldComparable = diffComparableStudent(oldStudent);
    const newComparable = diffComparableStudent(newStudent);
    return Object.keys(newComparable).some((key) => oldComparable[key] !== newComparable[key]);
  }

  function isClassChanged(oldStudent, newStudent) {
    return readStudentYear(oldStudent) !== readStudentYear(newStudent) || readStudentClass(oldStudent) !== readStudentClass(newStudent);
  }

  function createDiffItem(oldStudent, newStudent, matchType, reason = "") {
    return {
      matchType,
      reason,
      key: readStudentIc(newStudent || oldStudent) || weakStudentKey(newStudent || oldStudent),
      oldStudent: oldStudent || null,
      newStudent: newStudent || null,
    };
  }

  function indexOldStudentsForDiff(oldStudents) {
    const byIc = new Map();
    const byWeakKey = new Map();
    const duplicateWeakKeys = new Set();

    for (const student of oldStudents || []) {
      const ic = readStudentIc(student);
      if (ic && !byIc.has(ic)) {
        byIc.set(ic, student);
      }

      const weakKey = weakStudentKey(student);
      if (!weakKey.replace(/\|/g, "")) continue;
      if (byWeakKey.has(weakKey)) {
        duplicateWeakKeys.add(weakKey);
      } else {
        byWeakKey.set(weakKey, student);
      }
    }

    for (const key of duplicateWeakKeys) {
      byWeakKey.delete(key);
    }

    return { byIc, byWeakKey, duplicateWeakKeys };
  }

  function buildStudentDiff(oldStudents = [], newKpmStudents = []) {
    const result = {
      added: [],
      updated: [],
      removed: [],
      classChanged: [],
      weakMatched: [],
      unmatched: [],
    };

    const oldIndex = indexOldStudentsForDiff(oldStudents);
    const matchedOldStudents = new Set();

    for (const newStudent of newKpmStudents || []) {
      const ic = readStudentIc(newStudent);
      let oldStudent = null;
      let matchType = "";

      // Strong match: IC/no_pengenalan is the stable identity from KPM.
      if (ic && oldIndex.byIc.has(ic)) {
        oldStudent = oldIndex.byIc.get(ic);
        matchType = "ic";
      }

      // Weak match: only used when IC is missing. Duplicate weak keys are not trusted.
      if (!oldStudent && !ic) {
        const weakKey = weakStudentKey(newStudent);
        if (oldIndex.duplicateWeakKeys.has(weakKey)) {
          result.unmatched.push(createDiffItem(null, newStudent, "weak", "Weak match ambiguous: nama+tahun+kelas has duplicates in old data."));
          continue;
        }
        if (oldIndex.byWeakKey.has(weakKey)) {
          oldStudent = oldIndex.byWeakKey.get(weakKey);
          matchType = "weak";
          result.weakMatched.push(createDiffItem(oldStudent, newStudent, "weak", "Matched by nama+tahun+kelas because no_pengenalan is missing."));
        }
      }

      if (!oldStudent) {
        result.added.push(createDiffItem(null, newStudent, ic ? "ic" : "none", "New KPM student not found in old data."));
        continue;
      }

      matchedOldStudents.add(oldStudent);

      const classChanged = isClassChanged(oldStudent, newStudent);
      if (classChanged) {
        result.classChanged.push(createDiffItem(oldStudent, newStudent, matchType, "Tahun or kelas changed."));
        continue;
      }

      if (hasStudentChanged(oldStudent, newStudent)) {
        result.updated.push(createDiffItem(oldStudent, newStudent, matchType, "Existing student has changed fields."));
      }
    }

    for (const oldStudent of oldStudents || []) {
      if (matchedOldStudents.has(oldStudent)) continue;
      result.removed.push(createDiffItem(oldStudent, null, readStudentIc(oldStudent) ? "ic" : "weak", "Old student not found in latest KPM data. Mark inactive later, do not delete."));
    }

    return result;
  }

  function digitsOnly(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function normalizeIdentifier(value) {
    return String(value || "")
      .toUpperCase()
      .replace(/[^0-9A-Z]+/g, "");
  }

  function slugify(value) {
    return normalize(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function extractParentNameFromStudentName(name) {
    const match = normalize(name).match(PARENT_NAME_PATTERN);
    return match ? match[1].replace(/\s+/g, " ").trim() : "";
  }

  function makeKey(student) {
    if (student.local_id) return `local:${student.local_id}`;
    if (student.no_pengenalan) return `ic:${normalize(student.no_pengenalan)}`;
    return `nama:${normalize(student.nama)}|${normalize(student.tahun)}|${normalize(student.kelas)}`;
  }

  function makeIdentityKey(student) {
    const ic = normalize(student.no_pengenalan);
    if (ic) return `ic:${ic}`;
    return `nama:${normalize(student.nama)}|${normalize(student.tahun)}|${normalize(student.kelas)}`;
  }

  function emptyChanges() {
    return { added: [], updates: {}, exited: {}, logs: [] };
  }

  function loadChanges() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "");
      return {
        ...emptyChanges(),
        ...(parsed && typeof parsed === "object" ? parsed : {}),
      };
    } catch (error) {
      return emptyChanges();
    }
  }

  function saveChanges(changes) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(changes));
  }

  function pushLog(changes, text) {
    changes.logs = [
      {
        text,
        at: new Date().toISOString(),
      },
      ...(Array.isArray(changes.logs) ? changes.logs : []),
    ].slice(0, 40);
  }

  function baseStudents() {
    return Array.isArray(window.MURID_DATABASE) ? window.MURID_DATABASE : [];
  }

  function syncStudentsSource() {
    return Array.isArray(window.MURID_SYNC_DATABASE) ? window.MURID_SYNC_DATABASE : baseStudents();
  }

  function getMergedStudents(base = syncStudentsSource()) {
    const changes = loadChanges();
    const map = new Map();

    for (const student of base) {
      const record = {
        ...student,
        local_status: "Aktif",
      };
      record.local_key = makeKey(record);
      map.set(record.local_key, record);
    }

    for (const [key, update] of Object.entries(changes.updates || {})) {
      if (map.has(key)) {
        map.set(key, { ...map.get(key), ...update, local_key: key });
      }
    }

    for (const student of changes.added || []) {
      const record = {
        ...student,
        local_status: student.local_status || "Aktif",
        aktiviti_status: student.aktiviti_status || "local_added",
      };
      record.local_key = makeKey(record);
      map.set(record.local_key, record);
    }

    for (const [key, exitInfo] of Object.entries(changes.exited || {})) {
      if (map.has(key)) {
        map.set(key, {
          ...map.get(key),
          local_status: "Keluar/Pindah",
          keluar_note: exitInfo.note || "",
          keluar_at: exitInfo.at || "",
        });
      }
    }

    return Array.from(map.values());
  }

  function addStudent(student) {
    const changes = loadChanges();
    const name = normalize(student.nama);
    const year = student.tahun || "";
    const className = normalize(student.kelas).replace(/^AL /, "AL-");

    if (!name || !year || !className) {
      return { ok: false, message: "Nama, tahun dan kelas wajib diisi." };
    }

    const normalizedIc = normalize(student.no_pengenalan);
    const duplicate = getMergedStudents().find((item) => {
      const sameIc = normalizedIc && normalize(item.no_pengenalan) === normalizedIc;
      const sameClassIdentity =
        normalize(item.nama) === name &&
        normalize(item.tahun) === normalize(year) &&
        normalize(item.kelas) === className;
      return sameIc || sameClassIdentity;
    });

    if (duplicate) {
      const status = duplicate.local_status || "Aktif";
      return {
        ok: false,
        message: `Murid ini sudah ada dalam senarai (${status}). Semak semula IC atau nama/tahun/kelas.`,
      };
    }

    const record = {
      local_id: `new-${Date.now()}`,
      no_pengenalan: normalizedIc,
      nama: name,
      nama_key: name,
      tahun: year,
      kelas: className,
      jantina: student.jantina || "",
      rumah_sukan: normalize(student.rumah_sukan),
      unit_beruniform: normalize(student.unit_beruniform),
      sukan_permainan: normalize(student.sukan_permainan),
      kelab_persatuan: normalize(student.kelab_persatuan),
      local_status: "Aktif",
      aktiviti_status: "local_added",
      created_at: new Date().toISOString(),
    };

    changes.added = [...(changes.added || []), record];
    pushLog(changes, `Tambah murid local: ${record.nama} (${record.tahun} ${record.kelas})`);
    saveChanges(changes);
    return { ok: true, record };
  }

  function markExited(query, note) {
    const q = normalize(query);
    if (!q) return { ok: false, message: "Isi nama atau IC murid dulu." };

    const students = getMergedStudents();
    let matches = students.filter(
      (student) => normalize(student.no_pengenalan) === q || normalize(student.nama) === q
    );

    if (!matches.length) {
      matches = students.filter((student) => normalize(student.nama).includes(q));
    }

    if (!matches.length) {
      return {
        ok: false,
        message: "Murid tidak dijumpai dalam data portal semasa. Jika ini rekod test lama, reset perubahan local dulu.",
      };
    }
    if (matches.length > 1) {
      return {
        ok: false,
        message: `Jumpa ${matches.length} padanan. Taip nama penuh atau IC supaya tak tersalah murid.`,
      };
    }

    const student = matches[0];
    const changes = loadChanges();
    changes.exited = {
      ...(changes.exited || {}),
      [student.local_key || makeKey(student)]: {
        note: note || "Pindah/Keluar",
        at: new Date().toISOString(),
      },
    };
    pushLog(changes, `Tanda keluar/pindah: ${student.nama} (${student.tahun} ${student.kelas})`);
    saveChanges(changes);
    return { ok: true, record: student };
  }

  function resetLocalChanges() {
    localStorage.removeItem(STORAGE_KEY);
  }

  function toPibgStudent(student, index) {
    const localStatus = student.local_status || "Aktif";
    return {
      id: student.no_pengenalan || student.local_id || `portal-${index + 1}`,
      name: student.nama || "",
      ic: student.no_pengenalan || "",
      icNumber: student.no_pengenalan || "",
      year: student.tahun || "",
      className: student.kelas || "",
      status: localStatus === "Keluar/Pindah" ? "keluar" : "aktif",
      familyKey: student.familyKey || student.family_key || "",
      familyMatchMethod: student.familyMatchMethod || student.family_match_method || "",
      guardianName: student.penjaga_1 || student.guardianName || "",
      guardian2Name: student.penjaga_2 || student.guardian2Name || "",
      guardianIc1: student.no_pengenalan_penjaga_1 || student.guardianIc1 || "",
      guardianIc2: student.no_pengenalan_penjaga_2 || student.guardianIc2 || "",
      phone: student.telefon_penjaga_1 || student.phone || "",
      phoneAlt: student.telefon_penjaga_2 || student.phoneAlt || "",
      rumahSukan: student.rumah_sukan || "",
      unitBeruniform: student.unit_beruniform || "",
      sukanPermainan: student.sukan_permainan || "",
      kelabPersatuan: student.kelab_persatuan || "",
      sourceKey: student.local_key || makeKey(student),
      sourceStatus: localStatus,
      keluarNote: student.keluar_note || "",
      keluarAt: student.keluar_at || "",
    };
  }

  function collectFamilyCandidates(student) {
    const strong = [];
    const guardians = [
      {
        name: student.guardianName || student.penjaga_1 || "",
        ic: student.guardianIc1 || student.no_pengenalan_penjaga_1 || "",
        phone: student.phone || student.telefon_penjaga_1 || "",
      },
      {
        name: student.guardian2Name || student.penjaga_2 || "",
        ic: student.guardianIc2 || student.no_pengenalan_penjaga_2 || "",
        phone: student.phoneAlt || student.telefon_penjaga_2 || "",
      },
    ];

    guardians.forEach((guardian) => {
      const guardianId = normalizeIdentifier(guardian.ic);
      const guardianPhone = digitsOnly(guardian.phone);
      const guardianNameSlug = slugify(guardian.name);

      if (guardianId) {
        strong.push({
          key: `guardian-ic:${guardianId}`,
          familyKey: `penjaga-ic-${guardianId}`,
          method: "guardian-ic",
          priority: 1,
        });
      }

      if (guardianPhone && guardianNameSlug) {
        strong.push({
          key: `guardian-phone-name:${guardianPhone}:${guardianNameSlug}`,
          familyKey: `penjaga-tel-${guardianPhone}-${guardianNameSlug}`,
          method: "guardian-phone-name",
          priority: 2,
        });
      }
    });

    return { strong };
  }

  function deriveFamilyAssignments(students) {
    const candidatesByIndex = students.map(collectFamilyCandidates);
    const candidateToIndexes = new Map();

    candidatesByIndex.forEach((entry, index) => {
      entry.strong.forEach((candidate) => {
        const linked = candidateToIndexes.get(candidate.key) || [];
        linked.push(index);
        candidateToIndexes.set(candidate.key, linked);
      });
    });

    const assignments = students.map((student) => ({
      familyKey: student.familyKey || "",
      familyMatchMethod: student.familyMatchMethod || "",
    }));
    const visited = new Set();

    for (let index = 0; index < students.length; index += 1) {
      if (visited.has(index)) continue;

      const queue = [index];
      visited.add(index);
      const componentIndexes = [];
      const strongCandidateMap = new Map();
      const strongCandidateCounts = new Map();

      while (queue.length) {
        const current = queue.shift();
        componentIndexes.push(current);

        for (const candidate of candidatesByIndex[current].strong) {
          if (!strongCandidateMap.has(candidate.key)) {
            strongCandidateMap.set(candidate.key, candidate);
          }
          strongCandidateCounts.set(candidate.key, (strongCandidateCounts.get(candidate.key) || 0) + 1);

          for (const linkedIndex of candidateToIndexes.get(candidate.key) || []) {
            if (visited.has(linkedIndex)) continue;
            visited.add(linkedIndex);
            queue.push(linkedIndex);
          }
        }
      }

      const strongCandidates = Array.from(strongCandidateMap.values()).sort((left, right) => {
        const leftCount = strongCandidateCounts.get(left.key) || 0;
        const rightCount = strongCandidateCounts.get(right.key) || 0;
        if (leftCount !== rightCount) return rightCount - leftCount;
        if (left.priority !== right.priority) return left.priority - right.priority;
        return left.familyKey.localeCompare(right.familyKey);
      });

      if (strongCandidates.length) {
        const chosen = strongCandidates[0];
        componentIndexes.forEach((componentIndex) => {
          assignments[componentIndex] = {
            familyKey: chosen.familyKey,
            familyMatchMethod: chosen.method,
          };
        });
        continue;
      }

      componentIndexes.forEach((componentIndex) => {
        const existingFamilyKey = students[componentIndex].familyKey || "";
        const existingMethod = students[componentIndex].familyMatchMethod || "";
        assignments[componentIndex] = existingFamilyKey
          ? {
              familyKey: existingFamilyKey,
              familyMatchMethod: existingMethod || "existing",
            }
          : {
              familyKey: "",
              familyMatchMethod: "portal_sync",
            };
      });
    }

    return students.map((student, index) => ({
      ...student,
      familyKey: assignments[index].familyKey,
      familyMatchMethod: assignments[index].familyMatchMethod,
      guardianIc1: normalizeIdentifier(student.guardianIc1),
      guardianIc2: normalizeIdentifier(student.guardianIc2),
      phone: digitsOnly(student.phone),
      phoneAlt: digitsOnly(student.phoneAlt),
    }));
  }

  function buildPibgSnapshot() {
    const students = deriveFamilyAssignments(getMergedStudents().map(toPibgStudent));
    const active = students.filter((student) => student.status !== "keluar");
    const exited = students.filter((student) => student.status === "keluar");
    const missingFamilyKey = active.filter((student) => !student.familyKey).length;
    const changes = loadChanges();

    return {
      generatedAt: new Date().toISOString(),
      source: "portal-sekolah-local-preview",
      note: "Preview local sahaja. Belum sync ke Firebase PIBG.",
      stats: {
        total: students.length,
        active: active.length,
        exited: exited.length,
        addedLocal: Array.isArray(changes.added) ? changes.added.length : 0,
        missingFamilyKey,
      },
      students,
    };
  }

  function createPibgSnapshot() {
    const snapshot = buildPibgSnapshot();
    localStorage.setItem(SNAPSHOT_STORAGE_KEY, JSON.stringify(snapshot));
    return snapshot;
  }

  function loadPibgSnapshot() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SNAPSHOT_STORAGE_KEY) || "");
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function clearPibgSnapshot() {
    localStorage.removeItem(SNAPSHOT_STORAGE_KEY);
  }

  window.MuridLocal = {
    STORAGE_KEY,
    SNAPSHOT_STORAGE_KEY,
    normalize,
    digitsOnly,
    normalizeIdentifier,
    makeKey,
    loadChanges,
    saveChanges,
    buildStudentDiff,
    makeIdentityKey,
    getMergedStudents,
    addStudent,
    markExited,
    resetLocalChanges,
    buildPibgSnapshot,
    createPibgSnapshot,
    loadPibgSnapshot,
    clearPibgSnapshot,
  };
})();
