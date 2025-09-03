// 絵本閲覧サイトのJavaScript

let currentPage = 0;
const totalPages = 3;

// 絵本を開く（モーダル表示）
function openBook() {
  document.getElementById("bookModal").style.display = "block";
  currentPage = 0;
  showPage(currentPage);
}

// 絵本ページを開く（別ページ遷移）
function openBookPage() {
  window.location.href = "book.html";
}

// 絵本を閉じる
function closeBook() {
  document.getElementById("bookModal").style.display = "none";
}

// 指定されたページを表示
function showPage(pageNum) {
  const pages = document.querySelectorAll(".page");
  pages.forEach((page, index) => {
    page.style.display = index === pageNum ? "block" : "none";
  });

  const pageIndicator = document.querySelector(".page-indicator");
  pageIndicator.textContent = `${pageNum + 1} / ${totalPages}`;
}

// 次のページへ
function nextPage() {
  if (currentPage < totalPages - 1) {
    currentPage++;
    showPage(currentPage);
  }
}

// 前のページへ
function previousPage() {
  if (currentPage > 0) {
    currentPage--;
    showPage(currentPage);
  }
}

// 絵本の詳細情報を表示
function showBookDetails() {
  alert(
    "絵本の詳細情報を表示します。\n\nタイトル: 森の小さな冒険\n作者: あなたの名前\n対象年齢: 3-8歳\nページ数: 24ページ\n\nこの絵本は、森の動物たちの友情と冒険を描いた心温まる物語です。"
  );
}

// 戻るボタンの機能
function goBack() {
  window.history.back();
}

// ページ読み込み完了時の初期化
document.addEventListener("DOMContentLoaded", function () {
  console.log("DOMContentLoaded: 初期化開始");

  // フローティングアクションボタンの初期化
  initializeFloatingActionButton();

  console.log("DOMContentLoaded: 初期化完了");
});

// フローティングアクションボタンの機能
function initializeFloatingActionButton() {
  console.log("initializeFloatingActionButton: 開始");

  const scrollToTopBtn = document.getElementById("scrollToTopBtn");
  console.log("ボタン要素:", scrollToTopBtn);

  if (!scrollToTopBtn) {
    console.error("scrollToTopBtn が見つかりません");
    return;
  }

  console.log("ボタンが見つかりました。イベントリスナーを設定中...");

  // ボタンクリック時の処理
  scrollToTopBtn.addEventListener("click", function (e) {
    console.log("ボタンがクリックされました");
    e.preventDefault();

    // スムーズスクロールで一番上に戻る
    try {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      console.log("スムーズスクロール実行完了");
    } catch (error) {
      console.log("スムーズスクロールがサポートされていません。代替方法を使用");
      // 代替方法: 直接スクロール
      window.scrollTo(0, 0);
      console.log("直接スクロール実行完了");
    }

    console.log("スクロール実行完了");

    // フォーカスをヘッダーに移動（アクセシビリティ向上）
    const header = document.querySelector("header");
    if (header) {
      header.setAttribute("tabindex", "-1");
      header.focus();
    }
  });

  // キーボードナビゲーション対応
  scrollToTopBtn.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      this.click();
    }
  });

  console.log("フローティングアクションボタンの初期化完了");
}
