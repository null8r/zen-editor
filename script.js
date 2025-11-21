document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('editor');
    const preview = document.getElementById('preview');

    // 初期テキスト
    const initialText = `# 禅エディタ

心を静め、ただ書くことに集中する。

## 特徴
- **シンプル**: 余計な機能はありません。
- **リアルタイム**: 書いたそばからプレビューされます。
- **和の心**: 縦書きではありませんが、落ち着きのある空間を目指しました。

---

> "Simplicity is the ultimate sophistication."  
> — Leonardo da Vinci

ここにあなたの思考を書き記してください。
`;

    // エディタに初期値をセット
    editor.value = initialText;

    // Markdownをパースしてプレビューを更新する関数
    const updatePreview = () => {
        const markdownText = editor.value;
        // marked.parse は非同期ではなく同期的にHTMLを返す（バージョンによるが基本はそう）
        // サニタイズなどは今回は簡易的に省略するが、実運用ではDOMPurifyなどを推奨
        preview.innerHTML = marked.parse(markdownText);
    };

    // 入力イベントで更新
    editor.addEventListener('input', updatePreview);

    // ダウンロード機能
    const downloadBtn = document.getElementById('download-btn');
    downloadBtn.addEventListener('click', () => {
        const text = editor.value;
        const blob = new Blob([text], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        // 日時フォーマット: yymmdd-hhmm
        const now = new Date();
        const yy = String(now.getFullYear()).slice(-2);
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const hh = String(now.getHours()).padStart(2, '0');
        const min = String(now.getMinutes()).padStart(2, '0');
        const dateStr = `${yy}${mm}${dd}-${hh}${min}`;

        // 1行目のh1を取得してファイル名にする
        const h1Match = text.match(/^#\s+(.+)$/m);
        let title = 'untitled';
        if (h1Match) {
            // ファイル名に使えない文字をアンダースコアに置換
            title = h1Match[1].trim().replace(/[\\/:*?"<>|]/g, '_');
        }

        a.href = url;
        a.download = `${dateStr}_${title}.md`;
        
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    // 初回実行
    updatePreview();
});
