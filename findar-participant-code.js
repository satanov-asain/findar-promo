/* Six-character reference for the conversation, shared across pages on the same origin.
   Alternating unambiguous Latin letters and digits; not a globally unique account ID. */
(() => {
  const key = 'findarParticipantCode';
  const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ';
  const digits = '23456789';
  const valid = /^[ABCDEFGHJKMNPQRSTUVWXYZ][2-9][ABCDEFGHJKMNPQRSTUVWXYZ][2-9][ABCDEFGHJKMNPQRSTUVWXYZ][2-9]$/;
  let code;
  function pick(alphabet) {
    if (globalThis.crypto?.getRandomValues) {
      const values = new Uint8Array(1);
      const limit = 256 - 256 % alphabet.length;
      do { globalThis.crypto.getRandomValues(values); } while (values[0] >= limit);
      return alphabet[values[0] % alphabet.length];
    }
    return alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  window.getFindarParticipantCode = () => {
    if (code) return code;
    try {
      const saved = sessionStorage.getItem(key);
      if (valid.test(saved ?? '')) { code = saved; return code; }
    } catch { /* Storage can be blocked in private contexts. */ }
    code = Array.from({length: 3}, () => pick(letters) + pick(digits)).join('');
    try { sessionStorage.setItem(key, code); } catch { /* Use in-memory value. */ }
    return code;
  };
})();
