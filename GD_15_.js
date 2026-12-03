class SaldoTidakCukupError extends Error {
  constructor(message) {
    super(message);
    this.name = "SaldoTidakCukupError";
  }
}
function prosesPenarikan(npm, kelas, saldo, nominalTarik) {
  try {
    if (typeof saldo !== "number" || typeof nominalTarik !== "number" || nominalTarik <= 0) {
      throw new Error("Nominal penarikan harus berupa angka positif!");
    }
    if (nominalTarik > saldo) {
      throw new SaldoTidakCukupError("Saldo tidak mencukupi untuk penarikan!");
    }
    const sisaSaldo = saldo - nominalTarik;
    console.log(`[Kelas ${kelas} - NPM ${npm}] Penarikan Rp ${nominalTarik} berhasil! Sisa saldo: Rp ${sisaSaldo}`);
  } catch (error) {
    if (error instanceof SaldoTidakCukupError) {
      console.log(`[Kelas ${kelas} - NPM ${npm}] [CUSTOM ERROR] SaldoTidakCukupError: Saldo tidak mencukupi untuk penarikan!`);
    } else {
      console.log(`[Kelas ${kelas} - NPM ${npm}] [VALIDASI GAGAL] ` + error.message);
    }
  }
}

prosesPenarikan("251713255", "B", 500000, 0);
prosesPenarikan("251713255", "B", 500000, 750000);
prosesPenarikan("251713255", "B", 500000, 200000);