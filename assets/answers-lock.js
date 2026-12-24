// Opens the password-protected answers. The password is not stored in the website.
(function () {
  const box = document.querySelector(".answers-lock");
  if (!box) return;
  const KEY = "dba710-answers";
  const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const remember = {
    get() { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { v === null ? sessionStorage.removeItem(KEY) : sessionStorage.setItem(KEY, v); } catch (e) { /* private window */ } },
  };
  async function open(password) {
    const d = box.dataset;
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: bytes(d.salt), iterations: Number(d.iter) },
      base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(d.iv) }, key, bytes(d.answers)));
  }
  box.innerHTML = `
    <p class="answers-title"><strong>Answers</strong></p>
    <form class="answers-form">
      <label for="answers-password">These answers are password-protected.</label>
      <div class="answers-row">
        <input id="answers-password" class="form-control" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Password">
        <button class="btn btn-primary" type="submit">Show answers</button>
      </div>
      <p class="answers-message" role="status"></p>
      <p class="answers-note"><strong>Instructors:</strong> email <a href="mailto:muhammadusama.islam@metrostate.edu?subject=DBA%20710%20answers%20password">muhammadusama.islam@metrostate.edu</a> for the password. You may use it as you please, such as sharing it with your students or using these questions as a test.</p>
    </form>
    <div class="answers-shown" hidden><div class="answers-list"></div><button class="btn btn-outline-secondary btn-sm" type="button">Hide answers</button></div>`;
  const form = box.querySelector("form"), input = box.querySelector("input"), message = box.querySelector(".answers-message");
  const shown = box.querySelector(".answers-shown"), list = box.querySelector(".answers-list"), button = form.querySelector("button");

  async function tryOpen(password, quiet) {
    if (!password) { message.textContent = "Type the password first."; return; }
    if (!window.crypto || !crypto.subtle) { message.textContent = "This browser can't open the answers. Use the https:// address of the book in a current browser."; return; }
    button.disabled = true; message.textContent = quiet ? "" : "Checking…";
    try {
      list.innerHTML = await open(password);
      remember.set(password); input.value = ""; message.textContent = "";
      form.hidden = true; shown.hidden = false;
    } catch (e) {
      remember.set(null);
      message.textContent = quiet ? "" : "That password is not right. Capital letters matter.";
      if (!quiet) input.select();
    }
    button.disabled = false;
  }
  form.addEventListener("submit", (e) => { e.preventDefault(); tryOpen(input.value.trim(), false); });
  shown.querySelector("button").addEventListener("click", () => {
    remember.set(null); list.textContent = ""; shown.hidden = true; form.hidden = false;
  });
  const saved = remember.get();
  if (saved) tryOpen(saved, true);
})();
