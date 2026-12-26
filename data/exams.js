/* 歷屆期中考題索引（2015–2024，缺 2019、2023、2025）。lesson 決定它出現在哪一節的「現在去寫考古題」表格。
   同一 lesson 內的先後順序就是表格順序；勾選紀錄依順序存，插題請加在該 lesson 的最後。 */
window.EXAMS = {
"files": [
{
"year": 2015,
"orig": "files/LA_2015_Mid.pdf",
"majors": 7
},
{
"year": 2016,
"orig": "files/LA_2016_Mid.pdf",
"majors": 7
},
{
"year": 2017,
"orig": "files/LA_2017_Mid.pdf",
"majors": 8
},
{
"year": 2018,
"orig": null,
"majors": 6
},
{
"year": 2020,
"orig": null,
"majors": 8
},
{
"year": 2021,
"orig": null,
"majors": 12
},
{
"year": 2022,
"orig": null,
"majors": 10
},
{
"year": 2024,
"orig": null,
"majors": 8
}
],
"items": [
{
"lesson": "m11",
"year": 2020,
"q": "Q8(c)",
"w": "6%",
"desc": "{Av+xb} 重寫為 Span{A 的 columns,b}，判斷 subspace 並求 dimension。",
"pages": "9–10",
"flaw": false
},
{
"lesson": "m11",
"year": 2017,
"q": "Q1(c)",
"w": "3%",
"desc": "RHS 改成 b−4.73a₂，利用 Ae₂=a₂ 平移 particular solution。",
"pages": "1–2",
"flaw": false
},
{
"lesson": "m11",
"year": 2015,
"q": "Q6(c)",
"w": "6%",
"desc": "明確構造 x 使 Ax=b，證明 b∈Col A。",
"pages": "7–8",
"flaw": false
},
{
"lesson": "m13",
"year": 2024,
"q": "Q1(b)",
"w": "4%",
"desc": "vector form general solution。",
"pages": "2",
"flaw": false
},
{
"lesson": "m13",
"year": 2022,
"q": "Q1(e)",
"w": "2%",
"desc": "由 Ax=c≠0 唯一解是否能直接談 A⁻¹？解答答 True，但題目缺 A 方陣條件，見訂正區。",
"pages": "1",
"flaw": true
},
{
"lesson": "m13",
"year": 2022,
"q": "Q1(h)",
"w": "2%",
"desc": "「homogeneous 方程恰有一個 nontrivial solution」的前提不可能，因非零倍數仍為解；不能照解答直接當一般邏輯判斷。",
"pages": "1–2",
"flaw": true
},
{
"lesson": "m13",
"year": 2021,
"q": "Q12(b)",
"w": "4%",
"desc": "vector form general solution 及 Null A basis，各占 2%。",
"pages": "6",
"flaw": false
},
{
"lesson": "m13",
"year": 2021,
"q": "Q3",
"w": "7%",
"desc": "證明每個 elementary matrix invertible；逐一給逆操作，也可用 det≠0／full rank。",
"pages": "1–2",
"flaw": false
},
{
"lesson": "m13",
"year": 2021,
"q": "Q10(f)",
"w": "2%",
"desc": "RREF 存在且唯一的結論；不要求唯一性證明。",
"pages": "4–5",
"flaw": false
},
{
"lesson": "m13",
"year": 2018,
"q": "Q1(b)",
"w": "4%",
"desc": "由 RREF 求 vector form general solution。",
"pages": "1–2",
"flaw": false
},
{
"lesson": "m13",
"year": 2017,
"q": "Q1(b)",
"w": "4%",
"desc": "由 RREF 寫 vector form general solution。",
"pages": "1",
"flaw": false
},
{
"lesson": "m13",
"year": 2015,
"q": "Q4(a)",
"w": "5%",
"desc": "已知 vector form general solution，讀出 free variable 個數，再求 nullity、rank。",
"pages": "3",
"flaw": false
},
{
"lesson": "m14",
"year": 2024,
"q": "Q1(a)",
"w": "12%",
"desc": "求 [A|b] 的 RREF，並找 P 使 P[A|b]=[R|c]。兩部分各 6%。",
"pages": "1",
"flaw": false
},
{
"lesson": "m14",
"year": 2022,
"q": "Q10(a)",
"w": "5%",
"desc": "det A≠0，直接求 RREF([3A|A])=[I|(1/3)I]。",
"pages": "10–11",
"flaw": false
},
{
"lesson": "m14",
"year": 2021,
"q": "Q12(a)",
"w": "4%",
"desc": "求 [A|b] 的 RREF。",
"pages": "5–6",
"flaw": false
},
{
"lesson": "m14",
"year": 2021,
"q": "Q12(c)",
"w": "2%",
"desc": "RHS 是 A 的 columns 的指定 linear combination，不重算消去即可判斷 consistent。",
"pages": "6",
"flaw": false
},
{
"lesson": "m14",
"year": 2021,
"q": "Q7(b)",
"w": "4%",
"desc": "求 rank、nullity。",
"pages": "3",
"flaw": false
},
{
"lesson": "m14",
"year": 2020,
"q": "Q2(a)",
"w": "4%",
"desc": "求 3×3 matrix 的 RREF。",
"pages": "2",
"flaw": false
},
{
"lesson": "m14",
"year": 2020,
"q": "Q2(b)",
"w": "4%",
"desc": "求 rank。",
"pages": "2",
"flaw": false
},
{
"lesson": "m14",
"year": 2018,
"q": "Q1(a)",
"w": "10%",
"desc": "augmented matrix 消去至 RREF。",
"pages": "1",
"flaw": false
},
{
"lesson": "m14",
"year": 2018,
"q": "Q1(c)",
"w": "6%",
"desc": "從 A 抽不同 columns 得 A′、A″，判斷同一 b 是否仍在各自 Col 裡。可同步套原 row operations。",
"pages": "2",
"flaw": false
},
{
"lesson": "m14",
"year": 2018,
"q": "Q6(a)",
"w": "8%",
"desc": "只知 A 是 4×5、rank=3，求 RREF(Rᵀ)，R=RREF(A)。",
"pages": "8",
"flaw": false
},
{
"lesson": "m14",
"year": 2017,
"q": "Q1(a)",
"w": "8%",
"desc": "計算 [A|b] 的 RREF。",
"pages": "1",
"flaw": false
},
{
"lesson": "m14",
"year": 2017,
"q": "Q5(a)",
"w": "5%",
"desc": "消去求 rank，再求 dim Null A。",
"pages": "5–6",
"flaw": false
},
{
"lesson": "m14",
"year": 2016,
"q": "Q6(a)",
"w": "5%",
"desc": "計算 2×4 matrix 的 RREF。",
"pages": "6–7",
"flaw": false
},
{
"lesson": "m14",
"year": 2015,
"q": "Q6(a)",
"w": "8%",
"desc": "含 a,b 的 4×3 matrix，消去後找 columns linearly independent 的參數條件；注意不可隨意除以可能為零的式子。",
"pages": "7",
"flaw": false
},
{
"lesson": "m14",
"year": 2015,
"q": "Q6(b)",
"w": "6%",
"desc": "特殊參數 a=b≠1 下求 rank、nullity。",
"pages": "7",
"flaw": false
},
{
"lesson": "m14",
"year": 2015,
"q": "Q4(c)",
"w": "7%",
"desc": "A 的前兩 columns 交換、最後一 column 變號，且 b 改成 b+a₃。以未知數替換與 particular solution 平移求新 general solution。",
"pages": "3–4",
"flaw": false
},
{
"lesson": "m16",
"year": 2021,
"q": "Q10(b)",
"w": "2%",
"desc": "對每個 b consistent 的 rank 判準，分清 m、n。",
"pages": "4–5",
"flaw": false
},
{
"lesson": "m16",
"year": 2016,
"q": "Q1(a)",
"w": "5%",
"desc": "Ax=b 對每個 b∈ℛᵐ 都 consistent，是否必 n≥m？由 rank A=m≤n。",
"pages": "1",
"flaw": false
},
{
"lesson": "m17",
"year": 2024,
"q": "Q6",
"w": "6%",
"desc": "判斷 ℛ⁴ 中四個 vector 是否 linearly independent；組成 A，檢查 Ax=0 或 RREF 是否 I。",
"pages": "9–10",
"flaw": false
},
{
"lesson": "m17",
"year": 2024,
"q": "Q7",
"w": "6%",
"desc": "linearly independent 集合各 vector 乘非零 scalar 後仍 linearly independent；係數乘積非全零的反證。",
"pages": "10",
"flaw": false
},
{
"lesson": "m17",
"year": 2022,
"q": "Q5",
"w": "6%",
"desc": "Q invertible 時，linearly dependent 性在 {uᵢ} 與 {Quᵢ} 間等價；證兩方向。",
"pages": "6",
"flaw": false
},
{
"lesson": "m17",
"year": 2021,
"q": "Q10(h)",
"w": "2%",
"desc": "原集合與累加和 vector 集合的 linear independence 是否等價？",
"pages": "4–5",
"flaw": false
},
{
"lesson": "m17",
"year": 2021,
"q": "Q9",
"w": "8%",
"desc": "求 c 使 Ax=0 有 nontrivial solution；轉成 det A=0。",
"pages": "4",
"flaw": false
},
{
"lesson": "m17",
"year": 2020,
"q": "Q3",
"w": "7%",
"desc": "判斷 AB 第三 column 是否 pivot；由 B 的 b₃=−b₂，推 Ab₃=−Ab₂，免算完整 AB。",
"pages": "3",
"flaw": false
},
{
"lesson": "m17",
"year": 2017,
"q": "Q3",
"w": "10%",
"desc": "原 vector 集合 linearly independent，經 Q 後 linearly dependent，證 Q 不 invertible。用反證法或逆否命題。",
"pages": "4",
"flaw": false
},
{
"lesson": "m17",
"year": 2016,
"q": "Q1(b)",
"w": "5%",
"desc": "對每個 b 至多一解，是否推出 rank A=m？反駁；正確是 rank A=n，未必等於 m。",
"pages": "1–2",
"flaw": false
},
{
"lesson": "m17",
"year": 2016,
"q": "Q7(a-b)",
"w": "各5%",
"desc": "以不同頂點為起點的差 vector，證明 linear independence 保持；重寫為原本 linearly independent 的差 vector linear combination。",
"pages": "8",
"flaw": false
},
{
"lesson": "m17",
"year": 2016,
"q": "Q7(c)",
"w": "10%",
"desc": "將差 vector linear independence 推廣到 ℛⁿ、n+1 個點。",
"pages": "8–9",
"flaw": false
},
{
"lesson": "m17",
"year": 2015,
"q": "Q3(a)",
"w": "6%",
"desc": "Q invertible 且 {uᵢ} linearly independent，證明 {Quᵢ} linearly independent。將 linear combination 提成 Q，再左乘 Q⁻¹。",
"pages": "2",
"flaw": false
},
{
"lesson": "m17",
"year": 2015,
"q": "Q3(b)",
"w": "4%",
"desc": "{Pu₁,…,Puₖ} linearly independent 是否必有 k≤n？用 ℛⁿ 的 linearly independent 集合最多 n 個 vector。",
"pages": "2",
"flaw": false
},
{
"lesson": "m21",
"year": 2022,
"q": "Q7(c)",
"w": "4%",
"desc": "用 transpose 及 rank A=rank Aᵀ 推出 rank AB≤rank B。",
"pages": "8",
"flaw": false
},
{
"lesson": "m23",
"year": 2024,
"q": "Q1(d)",
"w": "3%",
"desc": "以 Col A 的 basis 組成 A′，找 C 使 A=A′C。",
"pages": "2",
"flaw": false
},
{
"lesson": "m23",
"year": 2022,
"q": "Q3",
"w": "5%",
"desc": "已知 row-equivalent matrix B 與 A 的指定 columns，用 column correspondence 還原其餘 columns。",
"pages": "3–4",
"flaw": false
},
{
"lesson": "m23",
"year": 2021,
"q": "Q10(d)",
"w": "2%",
"desc": "每個 column 可由 pivot columns 表示。",
"pages": "4–5",
"flaw": false
},
{
"lesson": "m23",
"year": 2018,
"q": "Q6(b)",
"w": "8%",
"desc": "證 A=PDQ，P、Q invertible，D 為 rank normal form。",
"pages": "9",
"flaw": false
},
{
"lesson": "m23",
"year": 2018,
"q": "Q6(c)",
"w": "4%",
"desc": "由 PDQ 將 A 分解成 4×3 與 3×5 matrix 乘積。",
"pages": "9–10",
"flaw": false
},
{
"lesson": "m23",
"year": 2017,
"q": "Q1(d)",
"w": "5%",
"desc": "找 4×3 的 B 與 3×4 的 C，使 A=BC；取 pivot columns 為 B。",
"pages": "2",
"flaw": false
},
{
"lesson": "m23",
"year": 2016,
"q": "Q5(b)",
"w": "5%",
"desc": "證明 AB invertible，運用 inverse 或 det 乘法。",
"pages": "6",
"flaw": false
},
{
"lesson": "m23",
"year": 2016,
"q": "Q6(b)",
"w": "5%",
"desc": "找 invertible P 使 PA=R。追蹤 elementary matrices 或同步化簡 [A|I]。",
"pages": "7",
"flaw": false
},
{
"lesson": "m23",
"year": 2015,
"q": "Q7(a)",
"w": "8%",
"desc": "由 PA=R、P invertible，證明 A 與 R 的 rows 的 linear independence 等價。",
"pages": "8–9",
"flaw": false
},
{
"lesson": "m23",
"year": 2015,
"q": "Q7(b)",
"w": "7%",
"desc": "rank A=m 時，證明 P=[pivot columns]⁻¹，且滿足 PA=R 的 P 唯一。",
"pages": "9",
"flaw": false
},
{
"lesson": "m24",
"year": 2024,
"q": "Q3(b)",
"w": "5%",
"desc": "正確結論 rank AB≤rank A，應由 Col AB⊆Col A 證明，不能援用 Q3(a) 的錯命題；全員給分。",
"pages": "3–4",
"flaw": true
},
{
"lesson": "m24",
"year": 2022,
"q": "Q1(f)",
"w": "2%",
"desc": "額外明定 A 方陣後，Ax=0 唯一解可推出 Aᵀx=0 唯一解。",
"pages": "1",
"flaw": false
},
{
"lesson": "m24",
"year": 2022,
"q": "Q7(b)",
"w": "4%",
"desc": "由 subspace 包含推出 rank AB≤rank A。",
"pages": "8",
"flaw": false
},
{
"lesson": "m24",
"year": 2021,
"q": "Q10(c)",
"w": "2%",
"desc": "A、B invertible 是否保證和 invertible？",
"pages": "4–5",
"flaw": false
},
{
"lesson": "m24",
"year": 2020,
"q": "Q4(b)",
"w": "2%",
"desc": "由上一結論推出 rank AB≤rank B。",
"pages": "4",
"flaw": false
},
{
"lesson": "m24",
"year": 2018,
"q": "Q2",
"w": "10%",
"desc": "用 [A|I] 求 3×3 inverse。",
"pages": "3",
"flaw": false
},
{
"lesson": "m24",
"year": 2016,
"q": "Q3(b)",
"w": "5%",
"desc": "T:ℛⁿ→ℛⁿ onto 是否必 one-to-one？同 dimension 下 rank 條件相同。",
"pages": "4–5",
"flaw": false
},
{
"lesson": "m24",
"year": 2016,
"q": "Q5(a)",
"w": "5%",
"desc": "A、B invertible 是否推出 A+B invertible？用 I、−I 反例。",
"pages": "6",
"flaw": false
},
{
"lesson": "m24",
"year": 2016,
"q": "Q5(c)",
"w": "5%",
"desc": "證明 det BA⁻¹ invertible；非零 scalar 乘 invertible matrix，或算 determinant。",
"pages": "6",
"flaw": false
},
{
"lesson": "m27",
"year": 2024,
"q": "Q5(a-b)",
"w": "各4%",
"desc": "求兩個 linear transformation 的 standard matrix。",
"pages": "8",
"flaw": false
},
{
"lesson": "m27",
"year": 2022,
"q": "Q2(a)",
"w": "3%",
"desc": "已知三個非標準輸入的 image，求 standard matrix。用 linear combination 或 AX=Y。",
"pages": "2",
"flaw": false
},
{
"lesson": "m27",
"year": 2022,
"q": "Q9(a)",
"w": "4%",
"desc": "判斷 T(x,y)=(x,y,x+y) 是否線性，需說明。",
"pages": "9–10",
"flaw": false
},
{
"lesson": "m27",
"year": 2022,
"q": "Q9(b)",
"w": "5%",
"desc": "判斷座標交換 T(x,y)=(y,x) 是否線性；可視為反射。",
"pages": "9–10",
"flaw": false
},
{
"lesson": "m27",
"year": 2021,
"q": "Q7(a)",
"w": "4%",
"desc": "由 T 的公式求 standard matrix。",
"pages": "3",
"flaw": false
},
{
"lesson": "m27",
"year": 2021,
"q": "Q8",
"w": "8%",
"desc": "已知 range dimension 及兩個 image，從四個候選 standard matrix 挑可能者；同時核對 rank 與 image。",
"pages": "3–4",
"flaw": false
},
{
"lesson": "m27",
"year": 2020,
"q": "Q6(a-b)",
"w": "3%＋2%",
"desc": "由 T([2,1]ᵀ)、T([0,1]ᵀ) 求 T([2,0]ᵀ)、T(e₁)。",
"pages": "6",
"flaw": false
},
{
"lesson": "m27",
"year": 2020,
"q": "Q6(c-d)",
"w": "各3%",
"desc": "求一般 T(x) 公式及 standard matrix。",
"pages": "6",
"flaw": false
},
{
"lesson": "m27",
"year": 2018,
"q": "Q3(a)",
"w": "5%",
"desc": "線性座標公式；求 standard matrix、range dimension、nullspace dimension。",
"pages": "4",
"flaw": false
},
{
"lesson": "m27",
"year": 2018,
"q": "Q3(b)",
"w": "5%",
"desc": "含 x₁x₂ 等乘積的映射，用不保留加法反例。",
"pages": "4",
"flaw": false
},
{
"lesson": "m27",
"year": 2018,
"q": "Q3(c)",
"w": "5%",
"desc": "含常數位移的映射，不線性。",
"pages": "4",
"flaw": false
},
{
"lesson": "m27",
"year": 2018,
"q": "Q3(d)",
"w": "5%",
"desc": "f(v)=2v；求 standard matrix 2I 與 range/nullspace dimension。",
"pages": "4–5",
"flaw": false
},
{
"lesson": "m27",
"year": 2017,
"q": "Q7(a)",
"w": "5%",
"desc": "從座標公式驗證線性：保留加法與 scalar 乘法。",
"pages": "7–8",
"flaw": false
},
{
"lesson": "m27",
"year": 2017,
"q": "Q7(b)",
"w": "5%",
"desc": "含常數位移的映射，利用 T(0)≠0 反駁線性。",
"pages": "8",
"flaw": false
},
{
"lesson": "m27",
"year": 2015,
"q": "Q5(a)",
"w": "8%",
"desc": "求 T₁、T₂、T₁T₂、T₂T₁ 的 standard matrix。",
"pages": "4–5",
"flaw": false
},
{
"lesson": "m28",
"year": 2024,
"q": "Q5(c)",
"w": "4%",
"desc": "求 T₂T₁ 的 standard matrix BA。",
"pages": "9",
"flaw": false
},
{
"lesson": "m28",
"year": 2024,
"q": "Q5(d)",
"w": "4%",
"desc": "以合成 matrix rank 判斷 one-to-one、onto，各 2%。",
"pages": "9",
"flaw": false
},
{
"lesson": "m28",
"year": 2022,
"q": "Q1(a)",
"w": "2%",
"desc": "Range(T_A)∩Null(T_A) 是否一定 {0}？非零平方為零 matrix 的反例。",
"pages": "1",
"flaw": false
},
{
"lesson": "m28",
"year": 2021,
"q": "Q10(e)",
"w": "2%",
"desc": "rank A=n 是否保證 onto？正確為 one-to-one，onto 要 rank=m。",
"pages": "4–5",
"flaw": false
},
{
"lesson": "m28",
"year": 2020,
"q": "Q6(e)",
"w": "5%",
"desc": "求 range dimension，判斷 onto。",
"pages": "7",
"flaw": false
},
{
"lesson": "m28",
"year": 2020,
"q": "Q6(f)",
"w": "5%",
"desc": "求 nullspace dimension，判斷 one-to-one。",
"pages": "7",
"flaw": false
},
{
"lesson": "m28",
"year": 2020,
"q": "Q6(g)",
"w": "3%",
"desc": "判斷 T:ℛ²→ℛ³ 可否 invertible；輸入輸出 dimension 不同，不能雙射。",
"pages": "7",
"flaw": false
},
{
"lesson": "m28",
"year": 2015,
"q": "Q2",
"w": "10%",
"desc": "證明 T_A 與 T_(Aᵀ) 的 range dimension 相同。用 dim Range=rank 及 rank A=rank Aᵀ。",
"pages": "1–2",
"flaw": false
},
{
"lesson": "m28",
"year": 2015,
"q": "Q5(d)",
"w": "4%",
"desc": "證明兩個 one-to-one 變換的合成仍 one-to-one。",
"pages": "6",
"flaw": false
},
{
"lesson": "m28",
"year": 2015,
"q": "Q5(b)",
"w": "4%",
"desc": "由合成 matrix rank 判斷 onto、one-to-one。",
"pages": "5",
"flaw": false
},
{
"lesson": "m28",
"year": 2015,
"q": "Q5(c)",
"w": "4%",
"desc": "用 dimension 判斷經中間空間的合成能否 onto；區分 m>n 與 m<p 的條件。",
"pages": "5–6",
"flaw": false
},
{
"lesson": "m31",
"year": 2024,
"q": "Q2(a)",
"w": "6%",
"desc": "4×4 determinant，先 row operations 造零，再 cofactor 降階。",
"pages": "3",
"flaw": false
},
{
"lesson": "m31",
"year": 2021,
"q": "Q1",
"w": "7%",
"desc": "特殊 5×5 matrix determinant；扣去第一 row 後為上三角。",
"pages": "1",
"flaw": false
},
{
"lesson": "m31",
"year": 2020,
"q": "Q2(c)",
"w": "4%",
"desc": "求 det，解答使用 cofactor expansion。",
"pages": "2",
"flaw": false
},
{
"lesson": "m31",
"year": 2020,
"q": "Q7",
"w": "8%",
"desc": "5×5 determinant，用 row operations 化三角，追蹤交換的負號。",
"pages": "8",
"flaw": false
},
{
"lesson": "m31",
"year": 2018,
"q": "Q4",
"w": "6%",
"desc": "計算含參數 c 的 det A，求 A invertible 的條件。",
"pages": "5",
"flaw": false
},
{
"lesson": "m32",
"year": 2024,
"q": "Q2(b)",
"w": "3%",
"desc": "只改一個 entry，使 M 不 invertible；讓兩 rows 成比例。",
"pages": "3",
"flaw": false
},
{
"lesson": "m32",
"year": 2024,
"q": "Q2(c)(i)",
"w": "3%",
"desc": "反轉四個 columns，求新 matrix inverse 的 determinant；兩次交換不變號，再取倒數。",
"pages": "3",
"flaw": false
},
{
"lesson": "m32",
"year": 2024,
"q": "Q2(c)(ii)",
"w": "3%",
"desc": "det([[A,2A],[2A,3A]])，用 block row 消去與分塊三角公式。",
"pages": "3",
"flaw": false
},
{
"lesson": "m32",
"year": 2022,
"q": "Q1(d)",
"w": "2%",
"desc": "長方形 A、B，det AB 是否等於 det BA？以 2×1、1×2 反例。",
"pages": "1",
"flaw": false
},
{
"lesson": "m32",
"year": 2022,
"q": "Q6",
"w": "8%",
"desc": "已知 det A=10，新 matrix 各 rows 為 A 的 rows 的 linear combination，求 det；寫 B=MA。",
"pages": "7",
"flaw": false
},
{
"lesson": "m32",
"year": 2022,
"q": "Q8",
"w": "10%",
"desc": "5×5 determinant，消去法或降階法。",
"pages": "8–9",
"flaw": false
},
{
"lesson": "m32",
"year": 2022,
"q": "Q10(b)",
"w": "5%",
"desc": "8×8 分塊 determinant，用 block row 消去成 [[A,3A],[0,−4A]]，注意 (−4)⁴。",
"pages": "10–11",
"flaw": false
},
{
"lesson": "m32",
"year": 2017,
"q": "Q8",
"w": "10%",
"desc": "已知 A、B similar，證 det A=det B，用 B=P⁻¹AP 消去 det P。",
"pages": "8",
"flaw": false
},
{
"lesson": "m32",
"year": 2015,
"q": "Q1",
"w": "10%",
"desc": "證明或反駁 det A=det(RREF(A))。追蹤 row operations 對 det 的影響，或給 diag(2,1) 的反例。",
"pages": "1",
"flaw": false
},
{
"lesson": "m41",
"year": 2024,
"q": "Q4(a)",
"w": "4%",
"desc": "homogeneous 線性條件 x+2y−z=0；判斷 subspace 並求 dimension。",
"pages": "5–6",
"flaw": false
},
{
"lesson": "m41",
"year": 2024,
"q": "Q4(b)",
"w": "4%",
"desc": "x²+y²+z²=1 不含 zero vector，不是 subspace。",
"pages": "6",
"flaw": false
},
{
"lesson": "m41",
"year": 2024,
"q": "Q4(c)",
"w": "4%",
"desc": "兩個 homogeneous 線性條件，同時成立的集合，求 subspace dimension。",
"pages": "6–7",
"flaw": false
},
{
"lesson": "m41",
"year": 2024,
"q": "Q8(a)",
"w": "3%",
"desc": "將條件集合寫成 Null A，援用 Null A 為 subspace。",
"pages": "11",
"flaw": false
},
{
"lesson": "m41",
"year": 2022,
"q": "Q4(a)",
"w": "5%",
"desc": "{v:Av=Bv}=Null(A−B)，證為 subspace。",
"pages": "4–6",
"flaw": false
},
{
"lesson": "m41",
"year": 2022,
"q": "Q4(b)",
"w": "5%",
"desc": "subspace W 在線性 T 下的原像是否 subspace？驗證封閉性。",
"pages": "4–6",
"flaw": false
},
{
"lesson": "m41",
"year": 2022,
"q": "Q4(c)",
"w": "5%",
"desc": "x²+y²=0 的實數集合是零 subspace。",
"pages": "4–6",
"flaw": false
},
{
"lesson": "m41",
"year": 2021,
"q": "Q2",
"w": "7%",
"desc": "證明 V+W 是 subspace。",
"pages": "1",
"flaw": false
},
{
"lesson": "m41",
"year": 2021,
"q": "Q10(g)",
"w": "2%",
"desc": "三個 subspace 的交集是否 subspace？",
"pages": "4–5",
"flaw": false
},
{
"lesson": "m41",
"year": 2020,
"q": "Q1(a)",
"w": "7%",
"desc": "證明 V∩W 是 subspace。",
"pages": "1",
"flaw": false
},
{
"lesson": "m41",
"year": 2020,
"q": "Q1(b)",
"w": "8%",
"desc": "v∈V 是否保證 v+W 是 subspace？反例；關鍵是 v 是否在 W 中。",
"pages": "1",
"flaw": false
},
{
"lesson": "m41",
"year": 2020,
"q": "Q8(a)",
"w": "6%",
"desc": "x+y≥0 不是 subspace；取 −1 scalar 反例。",
"pages": "9–10",
"flaw": false
},
{
"lesson": "m41",
"year": 2020,
"q": "Q8(b)",
"w": "6%",
"desc": "(x+y+z−1)²=0 不含 zero vector，因此不是 subspace。",
"pages": "9–10",
"flaw": false
},
{
"lesson": "m41",
"year": 2018,
"q": "Q5(a)",
"w": "8%",
"desc": "Null M∩Col N：判斷 subspace，將條件合併成 homogeneous 約束求 basis、dimension。",
"pages": "6–7",
"flaw": false
},
{
"lesson": "m41",
"year": 2018,
"q": "Q5(c)",
"w": "8%",
"desc": "Row M∪Span{v}：先證 Span{v}⊆Row M，聯集才是 subspace；求 basis、dimension。",
"pages": "7–8",
"flaw": false
},
{
"lesson": "m41",
"year": 2017,
"q": "Q2(a)",
"w": "5%",
"desc": "linear transformation 下 subspace V 的像 W=T(V) 仍為 subspace。",
"pages": "2–3",
"flaw": false
},
{
"lesson": "m41",
"year": 2017,
"q": "Q6(a)",
"w": "5%",
"desc": "x²+y²=0 的集合是否 subspace？實數下是 {0}。",
"pages": "6",
"flaw": false
},
{
"lesson": "m41",
"year": 2017,
"q": "Q6(b)",
"w": "5%",
"desc": "(x+y)²=0 的集合是否 subspace？等價於 x+y=0。",
"pages": "6–7",
"flaw": false
},
{
"lesson": "m41",
"year": 2017,
"q": "Q6(c)",
"w": "5%",
"desc": "x+y=1 不是 subspace；zero vector 或封閉性反例。",
"pages": "7",
"flaw": false
},
{
"lesson": "m41",
"year": 2016,
"q": "Q1(c)",
"w": "5%",
"desc": "任意 Ax=b 的解集合是否都是 subspace？用 b≠0 或空集合反例；b=0 時另論。",
"pages": "2",
"flaw": false
},
{
"lesson": "m41",
"year": 2016,
"q": "Q4",
"w": "10%",
"desc": "證明 V+W 是 subspace；分別驗證 zero vector 及兩種封閉性。",
"pages": "5",
"flaw": false
},
{
"lesson": "m41",
"year": 2016,
"q": "Q6(c)",
"w": "5%",
"desc": "證明 Ax=0 的解集合為 subspace，再求 basis。",
"pages": "7",
"flaw": false
},
{
"lesson": "m42",
"year": 2022,
"q": "Q1(g)",
"w": "2%",
"desc": "M、M⁻¹ 的 columns 都是 V 的 basis，是否推出 M=M⁻¹？用 2I、(1/2)I。",
"pages": "1–2",
"flaw": false
},
{
"lesson": "m42",
"year": 2020,
"q": "Q5",
"w": "8%",
"desc": "把 basis 的第一個 vector 換成所有 basis vector 總和，證新集合仍為 basis。",
"pages": "5",
"flaw": false
},
{
"lesson": "m42",
"year": 2018,
"q": "Q5(b)",
"w": "8%",
"desc": "給 Span 的生成 vector，刪去 linearly dependent vector 成 basis，再求 dimension。",
"pages": "7",
"flaw": false
},
{
"lesson": "m42",
"year": 2017,
"q": "Q2(b)",
"w": "5%",
"desc": "V 的 basis 的像 span T(V)。",
"pages": "3",
"flaw": false
},
{
"lesson": "m42",
"year": 2017,
"q": "Q2(c)",
"w": "5%",
"desc": "找條件使 basis 的像仍為 T(V) 的 basis；可取 T 在 V 上 injective，即 V∩Null T={0}。",
"pages": "3–4",
"flaw": false
},
{
"lesson": "m42",
"year": 2015,
"q": "Q4(b)",
"w": "3%",
"desc": "由 general solution 的參數方向 vector 取 Null A 的 basis；不取 nonhomogeneous particular solution。",
"pages": "3",
"flaw": false
},
{
"lesson": "m43",
"year": 2024,
"q": "Q1(c)(i)",
"w": "3%",
"desc": "Col A basis：原 A 的 pivot columns。",
"pages": "2",
"flaw": false
},
{
"lesson": "m43",
"year": 2024,
"q": "Q1(c)(ii)",
"w": "3%",
"desc": "Row A basis：R 的 nonzero rows。",
"pages": "2",
"flaw": false
},
{
"lesson": "m43",
"year": 2024,
"q": "Q3(a)",
"w": "5%",
"desc": "原命題把 AB 的 pivot 位置對應到 A，同樣位置關係不成立；解答給反例，註明題目有誤、全員給分。",
"pages": "3–4",
"flaw": true
},
{
"lesson": "m43",
"year": 2024,
"q": "Q8(b)",
"w": "4%",
"desc": "解 homogeneous 系統找 basis。",
"pages": "11",
"flaw": false
},
{
"lesson": "m43",
"year": 2024,
"q": "Q8(c)",
"w": "3%",
"desc": "由 basis 個數或 nullity 求 dimension。",
"pages": "12",
"flaw": false
},
{
"lesson": "m43",
"year": 2022,
"q": "Q1(b)",
"w": "2%",
"desc": "A 的 homogeneous 方程唯一解，是否 Aᵀ 也唯一解？用高 matrix 反例。",
"pages": "1",
"flaw": false
},
{
"lesson": "m43",
"year": 2022,
"q": "Q1(c)",
"w": "2%",
"desc": "A 與其 RREF 的 nullspace 是否相同？",
"pages": "1",
"flaw": false
},
{
"lesson": "m43",
"year": 2022,
"q": "Q2(b)",
"w": "3%",
"desc": "求 Null A 的 basis。",
"pages": "3",
"flaw": false
},
{
"lesson": "m43",
"year": 2022,
"q": "Q2(c)",
"w": "3%",
"desc": "取原 A 的 pivot columns 為 Col A basis。",
"pages": "3",
"flaw": false
},
{
"lesson": "m43",
"year": 2022,
"q": "Q7(a)",
"w": "4%",
"desc": "證 Col AB⊆Col A。",
"pages": "7–8",
"flaw": false
},
{
"lesson": "m43",
"year": 2021,
"q": "Q4",
"w": "7%",
"desc": "證 Col AB⊆Col A，用 ABx=A(Bx) 或各 column linear combination。",
"pages": "2",
"flaw": false
},
{
"lesson": "m43",
"year": 2021,
"q": "Q5",
"w": "7%",
"desc": "比較 Null PA 與 Null A，證正確方向的包含並給反方向反例。",
"pages": "2",
"flaw": false
},
{
"lesson": "m43",
"year": 2021,
"q": "Q6",
"w": "7%",
"desc": "比較 Null AQ 與 Null A，用反例說明一般無包含關係。",
"pages": "3",
"flaw": false
},
{
"lesson": "m43",
"year": 2021,
"q": "Q10(a)",
"w": "2%",
"desc": "判斷 rank A+dim Null Aᵀ=n；正確右邊為 m。",
"pages": "4–5",
"flaw": false
},
{
"lesson": "m43",
"year": 2020,
"q": "Q4(a)",
"w": "6%",
"desc": "證 nullity B≤nullity AB。可由 Null B⊆Null AB，或 Row AB⊆Row B 配 rank–nullity。",
"pages": "4",
"flaw": false
},
{
"lesson": "m43",
"year": 2017,
"q": "Q5(b)",
"w": "5%",
"desc": "dim Range(A)=rank A。",
"pages": "5–6",
"flaw": false
},
{
"lesson": "m43",
"year": 2017,
"q": "Q5(c)",
"w": "5%",
"desc": "已知 Col Bᵀ=Null A，串聯兩 matrix 的 rank/nullity，求 Bx=0 解空間的 dimension。",
"pages": "5–6",
"flaw": false
}
],
"outside": [
{
"year": 2016,
"q": "Q2(a)／10%",
"desc": "同一 linear operator 在不同 bases 的 matrix，證明 nullity 相同。涉及換 basis 與 similar matrices。",
"mapping": "範圍外：4.5-H01"
},
{
"year": 2016,
"q": "Q2(b)／5%",
"desc": "同上 matrix 的 determinant 相同。需先建立不同 basis 表示之間的 similarity。",
"mapping": "範圍外：4.5-H01；代數工具為 3.2"
},
{
"year": 2016,
"q": "Q3(a)／5%",
"desc": "證明座標映射 x↦[x]_α 線性。",
"mapping": "範圍外：4.4-H01"
},
{
"year": 2017,
"q": "Q4／10%",
"desc": "換 basis 後是否保留 columns 原來的同係數線性關係？反例顯示右乘改變關係。",
"mapping": "範圍外：4.5-H01"
},
{
"year": 2021,
"q": "Q11／8%",
"desc": "不先算 A⁻¹，直接用 [A|B] 化成 [I|A⁻¹B]。",
"mapping": "今年排除：2.4-H01*"
}
]
};
