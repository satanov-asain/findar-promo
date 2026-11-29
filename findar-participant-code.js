/* A short reference for the conversation, shared by pages on the same origin. */
(() => {
  const key = 'findarParticipantCode';
  let code;
  window.getFindarParticipantCode = () => {
    if (code) return code;
    try {
      const saved = sessionStorage.getItem(key);
      if (/^[1-9][0-9]{5}$/.test(saved ?? '')) {
        code = saved;
        return code;
      }
    } catch { /* Storage can be blocked in private contexts. */ }

    code = String(100000 + Math.floor(Math.random() * 900000));
    try {
      sessionStorage.setItem(key, code);
    } catch { /* The visible code and links still share this in-memory value. */ }
    return code;
  };
})();
