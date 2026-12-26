/* 網站目錄：側邊導覽、首頁卡片、上一頁／下一頁、進度條都從這裡產生。
   新增一頁：在對應 part 的 pages 加一筆，done:true 表示這頁有「我學完了」勾選並計入進度。 */
window.SITE = {
 "title": "線性代數自學站",
 "subtitle": "期中＋Quiz 2＋期末範圍 · Spence《Elementary Linear Algebra》· 馮世邁老師班",
 "countdown": {
  "label": "期末考 12/28（一）10:00–12:00",
  "date": "2026-12-28T10:00:00"
 },
 "parts": [
  {
   "id": "fin",
   "label": "期末範圍",
   "sub": "CH 5–7",
   "eyebrow": "PART I · 期末範圍",
   "heading": "Ch 5、Ch 6、Ch 7",
   "note": "期末考 12/28（一）10:00–12:00，範圍 Ch 5、Ch 6、Ch 7，標 * 的不考。依章節排列：5.1–6.3 是 Quiz 2 學過的，6.4–6.6 與 Ch 7 是新的。最後是 Quiz 2 的模擬考。",
   "pages": [
    {
     "id": "fscope",
     "sec": "總覽",
     "nav": "期末範圍總覽",
     "title": "期末考範圍總覽",
     "href": "final/index.html",
     "done": false,
     "kind": "範圍與檢核"
    },
    {
     "id": "cram",
     "sec": "考前",
     "nav": "考前兩天：計畫與必背證明",
     "title": "考前兩天：計畫與必背證明",
     "href": "final/cram.html",
     "done": true
    },
    {
     "id": "s51",
     "sec": "5.1",
     "nav": "特徵值與特徵向量",
     "title": "特徵值與特徵向量",
     "href": "quiz2/5-1.html",
     "done": true
    },
    {
     "id": "s52",
     "sec": "5.2",
     "nav": "特徵多項式、相似",
     "title": "特徵多項式與相似矩陣",
     "href": "quiz2/5-2.html",
     "done": true
    },
    {
     "id": "s53",
     "sec": "5.3",
     "nav": "對角化",
     "title": "矩陣對角化",
     "href": "quiz2/5-3.html",
     "done": true
    },
    {
     "id": "s61",
     "sec": "6.1",
     "nav": "內積與投影到直線",
     "title": "內積、長度與投影到直線",
     "href": "quiz2/6-1.html",
     "done": true
    },
    {
     "id": "s62",
     "sec": "6.2",
     "nav": "正交集、Gram–Schmidt",
     "title": "正交集與 Gram–Schmidt",
     "href": "quiz2/6-2.html",
     "done": true
    },
    {
     "id": "s63",
     "sec": "6.3",
     "nav": "正交補空間與投影",
     "title": "正交補空間與正交投影",
     "href": "quiz2/6-3.html",
     "done": true
    },
    {
     "id": "f64",
     "sec": "6.4",
     "nav": "Least squares",
     "title": "Least-squares approximation",
     "href": "final/6-4.html",
     "done": true
    },
    {
     "id": "f65",
     "sec": "6.5",
     "nav": "Orthogonal matrix",
     "title": "Orthogonal matrix 與 orthogonal operator",
     "href": "final/6-5.html",
     "done": true
    },
    {
     "id": "f66",
     "sec": "6.6",
     "nav": "Symmetric matrix",
     "title": "Symmetric matrix 與 orthogonal diagonalization",
     "href": "final/6-6.html",
     "done": true
    },
    {
     "id": "f71",
     "sec": "7.1",
     "nav": "Vector space",
     "title": "Vector space 與 subspace",
     "href": "final/7-1.html",
     "done": true
    },
    {
     "id": "f72",
     "sec": "7.2",
     "nav": "Linear transformation",
     "title": "Linear transformation 與 isomorphism",
     "href": "final/7-2.html",
     "done": true
    },
    {
     "id": "f73",
     "sec": "7.3",
     "nav": "Basis、dimension",
     "title": "Basis 與 dimension",
     "href": "final/7-3.html",
     "done": true
    },
    {
     "id": "f74",
     "sec": "7.4",
     "nav": "Matrix representation",
     "title": "Matrix representation of a linear operator",
     "href": "final/7-4.html",
     "done": true
    },
    {
     "id": "f75",
     "sec": "7.5",
     "nav": "Inner product space",
     "title": "Inner product space",
     "href": "final/7-5.html",
     "done": true
    },
    {
     "id": "pfin",
     "sec": "模考",
     "nav": "歷屆期末考卷 2011–2024",
     "title": "歷屆期末考卷（2011–2024）",
     "href": "final/past-finals.html",
     "done": true
    },
    {
     "id": "ptf",
     "sec": "模考",
     "nav": "歷屆期末 T/F 題庫（53 題）",
     "title": "歷屆期末 T/F 題庫",
     "href": "final/past-tf.html",
     "done": true
    },
    {
     "id": "fpast",
     "sec": "模考",
     "nav": "歷屆期末出過的功課",
     "title": "歷屆期末出過的功課（2011–2024 對照）",
     "href": "final/past-hw.html",
     "done": true
    },
    {
     "id": "fmock",
     "sec": "模考",
     "nav": "期末模擬卷 I・II・III（A4）",
     "title": "期末模擬卷 I・II・III（全英文 A4）",
     "href": "final/mock-papers.html",
     "done": true
    },
    {
     "id": "mock",
     "sec": "模考",
     "nav": "2024 Quiz 2",
     "title": "模擬考：2024/11/29 Quiz 2",
     "href": "quiz2/mock-2024.html",
     "done": true
    },
    {
     "id": "mock2",
     "sec": "模考",
     "nav": "模擬卷 I・II（A4）",
     "title": "模擬卷 I・II（全英文 A4）",
     "href": "quiz2/mock-papers.html",
     "done": true
    }
   ]
  },
  {
   "id": "tools",
   "label": "工具與資源",
   "sub": "",
   "eyebrow": "工具與資源",
   "heading": "講義、計算器與延伸閱讀",
   "note": "",
   "pages": [
    {
     "id": "notes",
     "sec": "講義",
     "nav": "老師講義",
     "title": "老師講義（Lecture01–11）",
     "href": "notes.html",
     "done": false,
     "kind": "講義 PDF"
    },
    {
     "id": "tools",
     "sec": "工具",
     "nav": "對答案計算器",
     "title": "對答案計算器",
     "href": "tools.html",
     "done": false,
     "kind": "計算器"
    },
    {
     "id": "res",
     "sec": "延伸",
     "nav": "好用的教學網站",
     "title": "好用的教學網站，以及這個網站借了什麼",
     "href": "resources.html",
     "done": false,
     "kind": "延伸閱讀"
    }
   ]
  },
  {
   "id": "mid",
   "label": "期中範圍",
   "sub": "CH 1–3、4.1–4.3",
   "eyebrow": "PART II · 期中範圍",
   "heading": "Ch 1–3、Sec 4.1–4.3",
   "note": "依課本章號排列（老師授課順序是 Ch 1 → Ch 2 → 4.1–4.3 → Ch 3）。所有標 * 的整節與小節都不在範圍內。用語：row ＝橫列、column ＝直行。",
   "pages": [
    {
     "id": "m11",
     "sec": "1.1",
     "nav": "Matrix、vector",
     "title": "Matrix、vector 與 linear combination",
     "href": "midterm/1-1.html",
     "done": true
    },
    {
     "id": "m13",
     "sec": "1.3",
     "nav": "Linear system、RREF",
     "title": "Linear system、REF 與 RREF",
     "href": "midterm/1-3.html",
     "done": true
    },
    {
     "id": "m14",
     "sec": "1.4",
     "nav": "Gaussian elimination、rank",
     "title": "Gaussian elimination、rank 與 nullity",
     "href": "midterm/1-4.html",
     "done": true
    },
    {
     "id": "m16",
     "sec": "1.6",
     "nav": "Span",
     "title": "Span",
     "href": "midterm/1-6.html",
     "done": true
    },
    {
     "id": "m17",
     "sec": "1.7",
     "nav": "Linear independence",
     "title": "Linearly independent 與 linearly dependent",
     "href": "midterm/1-7.html",
     "done": true
    },
    {
     "id": "m21",
     "sec": "2.1",
     "nav": "Matrix multiplication",
     "title": "Matrix multiplication",
     "href": "midterm/2-1.html",
     "done": true
    },
    {
     "id": "m23",
     "sec": "2.3",
     "nav": "Elementary matrix",
     "title": "Invertible、elementary matrix 與 column correspondence",
     "href": "midterm/2-3.html",
     "done": true
    },
    {
     "id": "m24",
     "sec": "2.4",
     "nav": "Inverse、IMT",
     "title": "Inverse 與 Invertible Matrix Theorem",
     "href": "midterm/2-4.html",
     "done": true
    },
    {
     "id": "m27",
     "sec": "2.7",
     "nav": "Linear transformation",
     "title": "Linear transformation 與 standard matrix",
     "href": "midterm/2-7.html",
     "done": true
    },
    {
     "id": "m28",
     "sec": "2.8",
     "nav": "One-to-one、onto",
     "title": "Composition、one-to-one 與 onto",
     "href": "midterm/2-8.html",
     "done": true
    },
    {
     "id": "m31",
     "sec": "3.1",
     "nav": "Cofactor expansion",
     "title": "Determinant 與 cofactor expansion",
     "href": "midterm/3-1.html",
     "done": true
    },
    {
     "id": "m32",
     "sec": "3.2",
     "nav": "Determinant 性質",
     "title": "Determinant 的性質",
     "href": "midterm/3-2.html",
     "done": true
    },
    {
     "id": "m41",
     "sec": "4.1",
     "nav": "Subspace",
     "title": "Subspace",
     "href": "midterm/4-1.html",
     "done": true
    },
    {
     "id": "m42",
     "sec": "4.2",
     "nav": "Basis、dimension",
     "title": "Basis 與 dimension",
     "href": "midterm/4-2.html",
     "done": true
    },
    {
     "id": "m43",
     "sec": "4.3",
     "nav": "Col、Row、Null",
     "title": "Col、Row、Null 與 Rank–Nullity Theorem",
     "href": "midterm/4-3.html",
     "done": true
    },
    {
     "id": "mmock",
     "sec": "模考",
     "nav": "2024 期中考",
     "title": "模擬考：2024 期中考（113-1）",
     "href": "midterm/mock-2024.html",
     "done": true
    },
    {
     "id": "mexam",
     "sec": "考古",
     "nav": "歷屆期中考卷",
     "title": "歷屆期中考卷與題型對照",
     "href": "midterm/exams.html",
     "done": false,
     "kind": "考卷與題型"
    }
   ]
  }
 ]
};
