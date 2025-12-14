(() => {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobileMenu");
  const year = document.getElementById("year");
  const form = document.getElementById("trialForm");
  const formNote = document.getElementById("formNote");

  year.textContent = new Date().getFullYear();

  const closeMenu = () => {
    if (!menu) return;
    menu.hidden = true;
    burger?.setAttribute("aria-expanded", "false");
  };

  burger?.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    menu.hidden = open;
  });

  // モバイルメニュー：リンククリックで閉じる
  document.querySelectorAll(".mobile-menu a").forEach((a) => {
    a.addEventListener("click", closeMenu);
  });

  // 体験フォーム：デモ送信（後でGoogleフォーム/予約サービスに差し替え）
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();

    formNote.textContent =
      `送信デモです。${name ? name + "さん、" : ""}このフォームは後で予約導線（Googleフォーム/LINE/予約サービス）に差し替えます。`;
    form.reset();
  });
})();
