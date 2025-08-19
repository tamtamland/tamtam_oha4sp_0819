jQuery("#js-drawer-icon").on("click",function(e){
e.preventDefault();
jQuery("#js-drawer-icon").toggleClass("is-checked");
jQuery("#js-drawer-content").toggleClass("is-checked");
});


// 下記JavaScriptで書き換えることもできる
// const drawerIcon =document.querySelector("#js-drawer-icon");
// const drawerContent =document.querySelector("#js-drawer-content");
// drawerIcon.addEventListener("click",function(e){
//     e.preventDefault();
//     drawerIcon.classList.toggle("is-checked");
//     drawerContent.classList.toggle("is-checked");
// });






// script.jsに追加するコード

// document.addEventListener('DOMContentLoaded', function() {
//     const compareContent = document.querySelector('.compare__content');
//     const scrollbarThumb = document.querySelector('.compare__scrollbar-thumb');
//     const scrollbarContainer = document.querySelector('.compare__scrollbar');
    
//     if (!compareContent || !scrollbarThumb || !scrollbarContainer) return;
    
//     // スクロールバーの幅とハンドルの幅
//     const scrollbarWidth = 345; // スクロールバー全体の幅
//     const thumbWidth = 60; // ハンドルの幅
//     const maxThumbPosition = scrollbarWidth - thumbWidth; // ハンドルの最大移動距離
    
//     // テーブルのスクロールを監視
//     compareContent.addEventListener('scroll', function() {
//         const scrollLeft = compareContent.scrollLeft;
//         const maxScrollLeft = compareContent.scrollWidth - compareContent.clientWidth;
        
//         // スクロール位置の割合を計算（0から1の範囲）
//         const scrollRatio = maxScrollLeft > 0 ? scrollLeft / maxScrollLeft : 0;
        
//         // ハンドルの位置を計算
//         const thumbPosition = scrollRatio * maxThumbPosition;
        
//         // ハンドルの位置を更新
//         scrollbarThumb.style.left = thumbPosition + 'px';
//     });
    
//     // スクロールバーをクリックした時の処理
//     scrollbarContainer.addEventListener('click', function(e) {
//         const rect = scrollbarContainer.getBoundingClientRect();
//         const clickX = e.clientX - rect.left;
        
//         // クリック位置からハンドル中央までの位置を計算
//         const targetThumbPosition = Math.max(0, Math.min(clickX - thumbWidth / 2, maxThumbPosition));
        
//         // クリック位置の割合を計算
//         const clickRatio = targetThumbPosition / maxThumbPosition;
        
//         // テーブルのスクロール位置を計算
//         const maxScrollLeft = compareContent.scrollWidth - compareContent.clientWidth;
//         const targetScrollLeft = clickRatio * maxScrollLeft;
        
//         // スムーズスクロール
//         compareContent.scrollTo({
//             left: targetScrollLeft,
//             behavior: 'smooth'
//         });
//     });
    
//     // ハンドルをドラッグできるようにする
//     let isDragging = false;
//     let startX = 0;
//     let startScrollLeft = 0;
    
//     scrollbarThumb.addEventListener('mousedown', function(e) {
//         isDragging = true;
//         startX = e.clientX;
//         startScrollLeft = compareContent.scrollLeft;
//         scrollbarThumb.style.cursor = 'grabbing';
//         e.preventDefault();
//     });
    
//     document.addEventListener('mousemove', function(e) {
//         if (!isDragging) return;
        
//         const deltaX = e.clientX - startX;
//         const maxScrollLeft = compareContent.scrollWidth - compareContent.clientWidth;
        
//         // ドラッグ距離をスクロール距離に変換
//         const scrollDelta = (deltaX / maxThumbPosition) * maxScrollLeft;
//         const newScrollLeft = Math.max(0, Math.min(startScrollLeft + scrollDelta, maxScrollLeft));
        
//         compareContent.scrollLeft = newScrollLeft;
//     });
    
//     document.addEventListener('mouseup', function() {
//         if (isDragging) {
//             isDragging = false;
//             scrollbarThumb.style.cursor = 'grab';
//         }
//     });
    
//     // 初期位置を設定
//     scrollbarThumb.style.cursor = 'grab';
// });