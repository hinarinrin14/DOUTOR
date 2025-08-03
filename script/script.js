document.addEventListener('DOMContentLoaded', function () {
    var gachaButton = document.getElementById('gacha-button');
    var gachaResult = document.getElementById('gacha-result');
    var resultText = document.getElementById('result-text');
    var saveButton = document.getElementById('save-button');
	
	
    var hasGachaRun = false; // ガチャの実行状態を管理

    gachaButton.addEventListener('click', function () {
        if (hasGachaRun) {
            alert('ガチャは1回だけ回せます！');
            return;
        }

        hasGachaRun = true;
        var coupons = [
            '沖縄黒糖ラテM(HOT/ICE)  50円引き',
            '宇治抹茶豆乳ラテM(HOT/ICE)  50円引き',
            '宇治抹茶ラテM(HOT/ICE)  50円引き',
            'ココアM(HOT/ICE)  50円引き',
            'カフェ・モカM(HOT/ICE)  50円引き',
            'タピオカ黒糖ミルクM  80円引き',
            'タピオカロイヤルミルクティーM  80円引き',
            'ブレンドコーヒーM＋ジャーマンドック  50円引き',
            'アメリカンコーヒーM＋ツナチェダーチーズ  50円引き',
            'エスプレッソコーヒーM  50円引き',
            'アイスコーヒーM＋カルツォーネ  50円引き',
            'カフェ・ラテM(HOT/ICE)  50円引き',
            '豆乳ラテM(HOT/ICE)  50円引き',
            'ハニーカフェ・オレM(HOT/ICE)  50円引き',
            'ティーM(HOT/ICE)  30円引き',
            'ルイボスティーM(HOT/ICE)  30円引き',
            'ロイヤルミルクティーM(HOT/ICE)  50円引き',
            '豆乳ティーM(HOT/ICE)  50円引き',
            '青森県産りんごストレートジュースM  50円引き',
            '国産みかんジュースM  50円引き',
            'ミラノサンドA  50円引き',
            'チーズinミラノサンドA  50円引き',
            'ミラノサンドB  50円引き',
            'レタスドック  30円引き',
            '全粒粉サンド  50円引き',   
            'ベイクドチーズケーキ  50円引き',
            'ミルクレープ  40円引き',
			'ミラノサンドa＋好きなドリンク＋ミルクレープ　150円引き ',
        ];

        var randomIndex = Math.floor(Math.random() * coupons.length);
        var result = coupons[randomIndex];
        
        resultText.textContent = result;
         setTimeout(function () {
            var opacity = 0;
            gachaResult.classList.remove('result-hidden');
            gachaResult.style.opacity = opacity; // 初期透明度を設定

            var fadeIn = setInterval(function () {
                opacity += 0.05; // 徐々に透明度を増加
                gachaResult.style.opacity = opacity;

                if (opacity >= 1) {
                    clearInterval(fadeIn); // 完全に表示されたら終了
                }
            }, 50); // 50msごとに透明度を増加
        }, 1500); // 1.5秒後にフェードイン開始
 
        
     
    });

    saveButton.addEventListener('click', function () {
        if (gachaResult.classList.contains('result-hidden')) {
            alert('結果が表示されていません。');
            return;
        }

        var result = resultText.textContent;
        alert('結果「' + result + '」を保存しました。クーポンをメールで送信します。');
    });
});

/*ガチャスタート*/
document.getElementById('gacha-button').addEventListener('click', function () {
    var gif = document.getElementById('myGif');
    gif.style.display = 'block'; // GIFを表示
});

document.getElementById('gacha-button').addEventListener('click', function () {
    var img = document.getElementById('gacha-image');
    img.style.display = 'none'; // imgを非表示
});

/*ガチャストップ*/
document.getElementById('gacha-button').addEventListener('click', function () {
    var gif = document.getElementById('myGif');
    var img = document.getElementById('gacha-owari');

    // GIFの再生時間後にGIFを停止し、静止画に切り替える
setTimeout(function () {
        gif.style.display = 'none'; // GIFを非表示にする
        img.style.display = 'block'; // 静止画を表示する
    }, 1500); // ここでGIFの再生時間を指定（例として3秒後に切り替え）
});



//logoの表示
$(window).on('load',function(){
  $("#splash").delay(1500).fadeOut('slow');//ローディング画面を1.5秒（1500ms）待機してからフェードアウト
  $("#splash_logo").delay(1200).fadeOut('slow');//ロゴを1.2秒（1200ms）待機してからフェードアウト
  
});





$(".openbtn").click(function () {//ボタンがクリックされたら
	$(this).toggleClass('active');//ボタン自身に activeクラスを付与し
    $("#g-nav").toggleClass('panelactive');//ナビゲーションにpanelactiveクラスを付与
});

$("#g-nav").click(function () {//ナビゲーションのリンクがクリックされたら
    $(".openbtn").removeClass('active');//ボタンの activeクラスを除去し
    $("#g-nav").removeClass('panelactive');//ナビゲーションのpanelactiveクラスも除去
});