const YT=id=>'https://youtu.be/'+id;
const TOPICS=[
{n:1,t:'أساسيات حل المسائل',en:'Fundamentals'},
{n:2,t:'رموز النمو والتحليل',en:'Asymptotics'},
{n:3,t:'القوة الغاشمة',en:'Brute Force'},
{n:4,t:'فرّق تسد',en:'Divide & Conquer'},
{n:5,t:'البرمجة الديناميكية',en:'Dynamic Programming'},
{n:6,t:'الخوارزميات الجشعة',en:'Greedy'},
{n:7,t:'خوارزميات الـGraph',en:'Graphs'},
{n:8,t:'المسائل الصعبة',en:'Hard Problems'}];

const LESSONS=[
{id:1,tp:1,lec:'Lecture 01',t:'وش هي الخوارزمية أصلًا؟',en:'What Is an Algorithm?',
one:'الخوارزمية = خطوات <code>unambiguous</code> تحل مسألة لأي <code>legitimate input</code> وتخلص في وقت محدود.',
an:'زي وصفة كبسة مكتوبة بدقة: أي أحد يطبقها يطلع نفس الطبخة، وتنتهي لما تنطبخ. «حطي ملح لين يصير حلو» مو خطوة، لأن كل واحد بيفهمها بشكل.',
body:`<p>تعريف <code>Levitin 1.1</code>: <code>A sequence of unambiguous instructions for solving a problem, for obtaining a required output for any legitimate input in a finite amount of time.</code></p>
<p>كل كلمة لها وزن: <b>unambiguous</b> يعني لو اثنين نفذوا الخطوات يطلعون نفس الشي. <b>any legitimate input</b> يعني لازم تحدد بالضبط وش المدخلات المسموحة. <b>finite time</b> يعني لازم توقف.</p>
<p>نفس المسألة لها أكثر من خوارزمية. مثال المحاضرة: <code>gcd(60, 24)</code> بثلاث طرق:</p>
<ul><li><b>Consecutive integer checking</b>: تبدأ من <code>t = min(m, n)</code> وتنزل لين تلقى رقم يقسم الاثنين. هنا جربنا 13 رقم.</li>
<li><b>Middle-school</b>: تحليل لعوامل أولية. بس مو خوارزمية «شرعية» لين تحدد كيف تطلع الأعداد الأولية.</li>
<li><b>EUCLID</b>: قسمتين بس.</li></ul>`,
ex:`ALGORITHM EUCLID(m, n)
while n ≠ 0 do
    r ← m mod n
    m ← n
    n ← r
return m

gcd(1071, 462):
1071 mod 462 = 147 → (462, 147)
462 mod 147  = 21  → (147, 21)
147 mod 21   = 0   → (21, 0) → 21`,
keys:['ليش EUCLID صح؟ لأن <code>gcd(m, n) = gcd(n, m mod n)</code>.','ليش يوقف؟ لأن <code>n</code> يصغر كل مرة وما يصير سالب، فلازم يوصل 0.','<code>gcd(m, 0) = m</code>.'],
terms:[['Algorithm','خوارزمية','خطوات واضحة تحل مسألة لكل مدخل مسموح وتنتهي.'],['Unambiguous','غير غامضة','كل خطوة لها معنى واحد بس.'],['Legitimate input','مدخل مسموح','أي مدخل الخوارزمية تقول إنها تتعامل معه.'],['gcd','القاسم المشترك الأكبر','أكبر رقم يقسم الرقمين بدون باقي.']],
quiz:[
{rm:1,q:'وش يرجّع <code>EUCLID(45, 10)</code>؟',o:['5','10','15','1'],a:0,w:'<code>45 mod 10 = 5 → (10, 5)</code>، ثم <code>10 mod 5 = 0 → (5, 0)</code>، فيرجع 5.'},
{q:'ليش «كرر لين يبان صح» مو خوارزمية؟',o:['لأنها غامضة: كل واحد بينفذها بطريقة','لأنها بطيئة','لأنها مو مكتوبة بـpseudocode','لأنها ما ترجع رقم'],a:0,w:'التعريف يشترط <code>unambiguous</code>. لو قارئين ممكن ينفذونها بشكلين، تسقط.'},
{rm:1,q:'ليش طريقة المدرسة (التحليل للعوامل) ما تعتبر خوارزمية كاملة؟',o:['لأن خطوة إيجاد الأعداد الأولية ما هي محددة','لأنها تطلع جواب غلط','لأنها ما توقف أبد','لأنها تشتغل على الأعداد الصغيرة بس'],a:0,w:'فيها مهام فرعية (تحليل <code>m</code> و<code>n</code>) ما انكتب لها طريقة واضحة.'}],
v:[['Basics of Algorithms - Introduction','ar','OPIPx7DUuK8']]},

{id:2,tp:1,lec:'Lecture 02',t:'من المسألة للبرنامج',en:'From Problem to Program',
one:'سبع خطوات: افهم، قرر exact ولا approximate، اختر الـdata structure، اختر التقنية، ثم specify وprove وanalyze.',
an:'زي ما تبنين بيت: أول تفهمين وش يبي صاحبه (لو فهمتي غلط بتبنين بيت حلو بس مو المطلوب)، بعدين المخطط، بعدين تتأكدين إنه ما يطيح، وبعدين تحسبين التكلفة قبل ما تبنين.',
body:`<p>الخطوات بالترتيب:</p>
<ol><li>افهم المسألة لكل <code>legitimate inputs</code>. هذي نص الشغل، وأغلب الأخطاء تجي منها.</li>
<li>قرر: <code>exact</code> ولا <code>approximate</code>.</li>
<li>اختر <code>data structures</code>. مقولة Wirth: <code>algorithms + data structures = programs</code>.</li>
<li>اختر <code>design technique</code> (brute force، divide and conquer…).</li>
<li><b>Specify</b>: اكتب <code>pseudocode</code> دقيق.</li>
<li><b>Prove</b>: أثبت إنه صح لكل مدخل.</li>
<li><b>Analyze</b>: احسب الكفاءة، وبعدين اكتب الكود.</li></ol>
<p><b>Approximate نوعين:</b> <i>forced</i> لما ما فيه جواب دقيق أصلًا (زي <code>√2</code>، أرقامه ما تخلص). و<i>chosen</i> لما الجواب الدقيق موجود بس مكلف (زي طريق 50 مدينة: تقريبًا <code>3 × 10⁶²</code> طريق).</p>
<p><b>أنواع المسائل (§1.3):</b> Sorting، Searching، String processing، Graph problems، Combinatorial، Geometric، Numerical. إذا عرفت النوع، صار عندك كل خوارزمياته الجاهزة.</p>`,
keys:['الخطوات 5 و6 و7 (specify، prove، analyze) هي الـhabits، مو قائمة ثانية.','سؤال «forced ولا chosen؟»: هل فيه إجراء يوقف ويطلع الجواب الدقيق؟ إذا إيه فهو chosen.','Sorting = ترتيب non-decreasing. Searching = تلقى search key.'],
terms:[['Approximation algorithm','خوارزمية تقريبية','تعطي جواب قريب بخطأ معروف، باختيارك أو غصب.'],['Design technique','أسلوب تصميم','طريقة عامة لبناء خوارزميات، زي divide and conquer.'],['Pseudocode','شبه كود','وصف دقيق للخوارزمية بين اللغة والكود.'],['Combinatorial problem','مسألة تركيبية','تدور على ترتيب أو اختيار أو تجميعة تحقق شرط.']],
quiz:[
{q:'طريق أقصر بين 50 مدينة له جواب دقيق، بس ما فيه جهاز يقدر يجرب كل الطرق. التقريب هنا…',o:['chosen','forced','مستحيل','غلط'],a:0,w:'فيه إجراء يوقف ويطلع الجواب (جرّب كل الطرق). بس مكلف جدًا، فالتقريب اختيار.'},
{q:'تبي تحسب <code>√2</code> بأي دقة. التقريب هنا…',o:['forced','chosen','ما يحتاج تقريب','exhaustive'],a:0,w:'<code>√2</code> أرقامه العشرية ما تخلص، فما فيه إجراء يكتبها كاملة.'},
{q:'«تلقى أقصر طريق بين مدينتين» من أي نوع؟',o:['Graph problem','Sorting','String processing','Numerical'],a:0,w:'المدن نقاط والطرق خطوط، يعني graph.'}],
v:[]},

{id:3,tp:1,lec:'Lecture 03',t:'صندوق الـData Structures',en:'The Data-Structure Toolbox',
one:'الحاوية تحدد التكلفة: الـarray يقفز، والـlist يمشي.',
an:'الـarray زي عمارة شققها مرقمة: تبين شقة 9؟ تروحين لها على طول. الـlinked list زي كنز: كل ورقة تقولك وين الورقة الجاية، لازم تمشين 9 مرات.',
body:`<p><b>Array</b>: خانات جنب بعض وبنفس الحجم. <code>A[i]</code> خطوة وحدة مهما كان <code>i</code> لأن العنوان ينحسب. بس حجمه ثابت، والإدخال بالنص يزحزح الباقي كله.</p>
<p><b>Linked list</b>: كل <code>node</code> فيه قيمة ومؤشر للي بعده. الوصول للموقع <code>k</code> يكلف <code>k</code> قفزات. بس يكبر ويصغر بسهولة، والإدخال = تعديل مؤشرين.</p>
<p><b>Stack (LIFO)</b>: تضيف وتشيل من نفس الطرف، زي صحون مكدسة. <b>Queue (FIFO)</b>: تضيف من ورا وتشيل من قدام، زي طابور.</p>
<p><b>Graph</b> ينحفظ بطريقتين: <code>adjacency matrix</code> (<code>n²</code> خانة دائمًا، ومتماثلة في الـundirected) أو <code>adjacency lists</code> (قائمة لكل vertex، وكل edge يظهر مرتين في الـundirected).</p>
<p>ومعها: <code>Tree</code> (graph متصل بدون cycle)، <code>Set</code>، <code>Dictionary</code> (search وadd وdelete).</p>`,
ex:`Graph: A–B, A–C, B–C, C–D   (4 edges)

Matrix:   A B C D        Lists:
      A   0 1 1 0        A → B, C
      B   1 0 1 0        B → A, C
      C   1 1 0 1        C → A, B, D
      D   0 0 1 0        D → C
عدد الـ1 = 8 = 2 × 4 edges`,
keys:['Matrix: سؤال «هل u–v edge؟» بنظرة وحدة.','Lists: أوفر للـgraph اللي edges قليلة (sparse).','زر Back في المتصفح = stack.'],
terms:[['Stack','مكدّس','LIFO: آخر داخل أول طالع.'],['Queue','طابور','FIFO: أول داخل أول طالع.'],['Adjacency matrix','مصفوفة التجاور','n × n، الخانة 1 إذا فيه edge.'],['Sparse graph','graph متفرق','edges قليلة مقارنة بالممكن.']],
quiz:[
{q:'الوصول لـ<code>A[i]</code> في array كم يكلف؟',o:['خطوة وحدة','i خطوات','n خطوات','log n'],a:0,w:'العنوان ينحسب من <code>i</code> مباشرة، فما فيه مشي.'},
{q:'graph غير موجّه فيه 5 edges. كم 1 في الـmatrix؟',o:['10','5','25','20'],a:0,w:'كل edge يظهر مرتين لأن المصفوفة متماثلة: <code>2 × 5 = 10</code>.'},
{q:'وش أنسب حاوية لمهام طباعة لازم تنفذ بالدور؟',o:['Queue','Stack','Array مرتب','Tree'],a:0,w:'أول مهمة تجي أول وحدة تنطبع، وهذا FIFO.'}],
v:[]},

{id:4,tp:2,lec:'Lecture 04',t:'رتب النمو والرموز الثلاثة',en:'Orders of Growth · O, Ω, Θ',
one:'نعد الـbasic operation مو الثواني، ونهتم بالنمو لما n يكبر: O سقف، Ω أرضية، Θ الاثنين.',
an:'O زي لما تقولين «المشوار ما ياخذ أكثر من ساعة». ممكن ياخذ 10 دقايق والكلام صح. Ω «ما ياخذ أقل من 20 دقيقة». Θ «ياخذ حول نص ساعة بالضبط تقريبًا»، وهو الجواب اللي نبيه عادة.',
body:`<p><b>ثلاث كلمات:</b> <code>n</code> = حجم المدخل (تختاره وتقوله). <code>basic operation</code> = الخطوة اللي تتكرر أكثر شي. <code>C(n)</code> = كم مرة تنفذ، كمعادلة في <code>n</code>.</p>
<p><b>ترتيب النمو من الأبطأ للأسرع:</b> <code>1 &lt; log n &lt; n &lt; n log n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n!</code></p>
<p>عند <code>n = 1000</code>: <code>n log n ≈ 10,000</code> و<code>n² = 1,000,000</code>، يعني 100 مرة. و<code>2ⁿ ≈ 10³⁰¹</code>، أكثر من ذرات الكون (<code>10⁸⁰</code>).</p>
<p><b>التعريفات:</b></p>
<ul><li><code>t(n) ∈ O(g(n))</code> إذا فيه <code>c &gt; 0</code> و<code>n₀</code> بحيث <code>t(n) ≤ c·g(n)</code> لكل <code>n ≥ n₀</code>.</li>
<li><code>Ω</code>: نفسها بس <code>≥</code>.</li>
<li><code>Θ</code>: فيه <code>c₁</code> و<code>c₂</code> و<code>n₀</code>: <code>c₂·g(n) ≤ t(n) ≤ c₁·g(n)</code>.</li></ul>
<p>الـloopين المتداخلين: <b>nested = اضرب</b>، <b>ورا بعض = اجمع</b>. <code>n × n = n²</code> مو <code>n + n</code>.</p>`,
ex:`Prove: 100n + 5 ∈ O(n²)
for n ≥ 5:  100n + 5 ≤ 100n + n = 101n ≤ 101n²
→ c = 101, n₀ = 5 ✓

n ∈ O(n²) ✓   but   n ∉ Θ(n²)
because no c₂ > 0 makes c₂·n² ≤ n for all large n`,
keys:['O ممكن يكون عالي جدًا ويبقى صح. Θ «بالضبط هذي الرتبة».','الثوابت والحدود الصغيرة تنشال لأنها ما تفرق لما n يكبر.','الإثبات = تعطي c و n₀ وتتحقق.'],
terms:[['Basic operation','العملية الأساسية','الخطوة الأكثر تكرارًا اللي نعدها.'],['Big-O','حد أعلى','t(n) ≤ c·g(n) من n₀ وطالع.'],['Big-Omega','حد أدنى','t(n) ≥ c·g(n) من n₀ وطالع.'],['Big-Theta','حد محكم','بين ثابتين ضرب g(n).']],
quiz:[
{q:'أي وحدة أسرع نموًا؟',o:['n!','2ⁿ','n³','n log n'],a:0,w:'الترتيب: <code>n log n &lt; n³ &lt; 2ⁿ &lt; n!</code>.'},
{q:'وش الصح عن <code>n</code> و<code>n²</code>؟',o:['n ∈ O(n²) بس n ∉ Θ(n²)','n ∈ Θ(n²)','n ∉ O(n²)','n ∈ Ω(n²)'],a:0,w:'<code>n²</code> سقف صح لـ<code>n</code>، بس مو أرضية، فـΘ تسقط.'},
{q:'وش الـorder لـ<code>n² + 100n</code>؟',o:['Θ(n²)','Θ(n)','Θ(n³)','Θ(100n)'],a:0,w:'الحد الأكبر يحسم. <code>100n</code> يصير صغير لما n يكبر.'}],
v:[['Time & Space Complexity (Part 1)','ar','84h5DjTtC58'],['Time & Space Complexity (Part 2)','ar','ZRnVYsBJgSs'],['Asymptotic Notations #1','en','A03oI0znAoc'],['Asymptotic Notations #2','en','Nd0XDY-jVHs'],['Priori Analysis','en','-JTq1BFBwmo']]},

{id:5,tp:2,lec:'Lecture 05',t:'عدّ الـLoop',en:'Counting a Loop',
one:'خمس خطوات: n، الـbasic operation، هل فيه cases؟، اكتب Σ، بسّطها.',
an:'زي ما تعدين كم مرة تصعدين درج: كل loop درجة، والـnested loop يعني درج داخل كل درجة. تكتبين العدد كمجموع، والمعادلات تختصره لك.',
body:`<p><b>الخطوات الخمس</b> (كل سؤال تحليل ينصحح عليها):</p>
<ol><li>حدد <code>n</code>.</li><li>سمِّ الـ<code>basic operation</code>.</li><li>هل العدد يعتمد على <code>n</code> بس؟ إذا لا، فـbest وworst وaverage ثلاث أجوبة. (هذي اللي الطلاب ينسونها)</li><li>اكتب العدد كـ<code>Σ</code>.</li><li>بسّطها أو سمِّ الـorder.</li></ol>
<p><b>Best / Worst / Average:</b> ثلاث أعداد مختلفة، مو نفس فكرة O وΩ وΘ. سؤال ما حدد case = worst، لأنه الوعد الوحيد اللي ما ينكسر. في sequential search: best = 1، worst = <code>n</code>، average (K موجود) ≈ <code>(n+1)/2</code>.</p>
<p><b>المعادلتين:</b> <code>Σ 1 (i=l..u) = u − l + 1</code> و<code>Σ i (i=1..n) = n(n+1)/2</code>.</p>
<p>انتبهي للحدود: <code>Σ i (i=1..n−1) = (n−1)n/2</code> مو <code>n(n+1)/2</code>.</p>`,
ex:`UniqueElements(A[0..n-1])
for i ← 0 to n-2 do
    for j ← i+1 to n-1 do
        if A[i] = A[j] return false
return true

Worst (all distinct or last pair equal):
C(n) = Σ(i=0..n-2) Σ(j=i+1..n-1) 1
     = Σ(i=0..n-2) (n-1-i)
     = (n-1) + (n-2) + … + 1 = n(n-1)/2 ∈ Θ(n²)`,
keys:['MaxElement: C(n) = n − 1 ∈ Θ(n)، ما فيه cases.','Average لازم تكتب الافتراض عن المدخلات.','Average مو متوسط best وworst.'],
terms:[['Worst case','أسوأ حالة','أكبر عدد للعملية بين كل المدخلات بحجم n.'],['Best case','أحسن حالة','أقل عدد.'],['Average case','الحالة المتوسطة','عدد موزون باحتمال كل مدخل.'],['Summation','مجموع','Σ: حد لكل دورة من الـloop.']],
quiz:[
{q:'<code>for i←0 to n-1: for j←0 to i: s←s+1</code>. كم <code>C(n)</code>؟',o:['n(n+1)/2','n(n−1)/2','n²','n'],a:0,w:'الـinner يدور <code>i+1</code> مرة: <code>1+2+…+n = n(n+1)/2</code>.'},
{q:'طالب كتب «هذي الخوارزمية Θ(n²)» وworst = n² وbest = n. وش الناقص؟',o:['ما حدد الـcase','الرمز لازم O','لازم يكتب n','ما فيه نقص'],a:0,w:'Θ ينحط على عدد واحد. لازم تقول worst case is Θ(n²).'},
{q:'<code>Σ i</code> من 1 إلى <code>n−1</code> = ؟',o:['(n−1)n/2','n(n+1)/2','n²/2 + n','(n+1)/2'],a:0,w:'عوّض <code>n−1</code> مكان <code>n</code> في <code>n(n+1)/2</code>.'}],
v:[['Runtime Estimation','ar','aRAICPcmLlE'],['Average Case Analysis','ar','GDNQQ5KH-SA']]},

{id:6,tp:2,lec:'Lecture 06',t:'لما الخوارزمية تنادي نفسها',en:'Recurrences · Backward Substitution',
one:'العد في الـrecursive = recurrence + initial condition، وتحلها بـbackward substitution.',
an:'زي الدمى الروسية: عشان تعرفين كم طبقة، تفتحين وحدة وحدة لين توصلين للصغيرة اللي ما تنفتح (الـinitial condition)، وتعدين كم مرة فتحتي.',
body:`<p><b>Recurrence</b>: يعطيك العدد على حجم <code>n</code> بدلالة العدد على حجم أصغر. <b>Initial condition</b>: القيمة عند أصغر حجم. الاثنين تقرأهم من الخوارزمية، ما تختارهم.</p>
<p><b>Backward substitution:</b> عوّض المعادلة في نفسها، لاحظ النمط بعد <code>i</code> مرات، ثم اختر <code>i</code> يوصلك للـinitial condition.</p>
<p><b>القاعدة الذهبية:</b></p>
<ul><li>نداء واحد على <code>n−1</code> → <code>n</code></li><li>نداء واحد على <code>n/2</code> → <code>log n</code></li><li>نداءين على <code>n−1</code> → <code>2ⁿ</code></li></ul>
<p>Tower of Hanoi: <code>M(n) = 2M(n−1) + 1</code>، <code>M(1) = 1</code> → <code>M(n) = 2ⁿ − 1</code>.</p>`,
ex:`F(n) = n!     M(n) = M(n-1) + 1,  M(0) = 0
M(n) = M(n-1) + 1
     = M(n-2) + 2
     = M(n-3) + 3
     = M(n-i) + i        ← pattern
i = n:  M(n) = M(0) + n = n ∈ Θ(n)

Hanoi: M(n) = 2M(n-1) + 1
     = 4M(n-2) + 2 + 1
     = 2ⁱM(n-i) + 2ⁱ - 1
i = n-1: 2ⁿ⁻¹·1 + 2ⁿ⁻¹ - 1 = 2ⁿ - 1`,
keys:['لا تنسين الـinitial condition، بدونه الجواب ناقص.','اكتب السطر العام M(n−i) دائمًا، عليه درجات.','Quiz 1: M(n) = M(n−1)+3 → M(n−i)+3i → 3n−1 (مع M(1)=2).'],
terms:[['Recurrence relation','علاقة تكرارية','العدد على n بدلالة عدد على مدخل أصغر.'],['Initial condition','شرط ابتدائي','قيمة العدد عند أصغر مدخل.'],['Backward substitution','التعويض العكسي','تعوّض المعادلة في نفسها لين توصل للبداية.'],['Tower of Hanoi','برج هانوي','نقل n قرص: 2ⁿ − 1 حركة.']],
quiz:[
{q:'<code>M(n) = M(n−1) + 3</code>، <code>M(1) = 2</code>. وش <code>M(n)</code>؟',o:['3n − 1','3n','3n + 2','n + 3'],a:0,w:'<code>M(n) = M(n−i) + 3i</code>. عند <code>i = n−1</code>: <code>2 + 3(n−1) = 3n − 1</code>.'},
{q:'خوارزمية تنادي نفسها مرتين على <code>n−1</code> وتسوي شغل ثابت. الـorder؟',o:['Θ(2ⁿ)','Θ(n²)','Θ(n log n)','Θ(n)'],a:0,w:'نداءين على حجم أصغر بواحد يضاعف العدد كل مستوى.'},
{q:'<code>C(n) = C(n/2) + 1</code>، <code>C(1) = 1</code>، <code>n = 2ᵏ</code>. الجواب؟',o:['log₂ n + 1','n','n/2','2ⁿ'],a:0,w:'<code>C(2ᵏ) = C(2ᵏ⁻ⁱ) + i</code>. عند <code>i = k</code>: <code>1 + k = log₂ n + 1</code>.'}],
v:[['Recurrence Relations - Expansion Method (النص الثاني)','ar','JMBfqHiNTpo']]},

{id:7,tp:2,lec:'Lecture 07',t:'كود بالقطع: log n وفروع',en:'Code in Pieces',
one:'عداد يتضاعف = log n. Nested تضرب، ورا بعض تجمع والأكبر يحسم. وفيه if؟ سمِّ الـcase.',
an:'زي طي ورقة لين تصير بحجم ظفر: كل طية تنصّفها، فعدد الطيات log. ولو عندك مهمتين ورا بعض، وحدة ساعة ووحدة دقيقة، الوقت «تقريبًا ساعة».',
body:`<p><b>العداد اللي يتضاعف:</b> <code>i ← 1; while i ≤ n: i ← 2i</code> يدور <code>⌊log₂ n⌋ + 1</code> مرة. لو يضرب في 3 أو 10، برضو <code>Θ(log n)</code>، لأن تغيير الأساس = ضرب ثابت.</p>
<p><b>مجموع المضاعفات:</b> <code>1 + 2 + 4 + … + 2ⁿ = 2ⁿ⁺¹ − 1</code>.</p>
<p><b>قطع ورا بعض:</b> <code>C = C₁ + C₂</code>، والـorder = الأكبر. الصغير ما صار مجاني، بس ما عاد يفرق.</p>
<p><b>if داخل loop:</b> ما فيه جواب واحد. الـworst case يدفع الفرع الغالي كل مرة.</p>`,
ex:`Fragment 1: for i←1 to n: for j←1 to 2i: x←x+1
   Σ 2i = 2·n(n+1)/2 = n(n+1)
Fragment 2: for k←1 to 3n: y←y+1   → 3n
C(n) = n(n+1) + 3n = n² + 4n ∈ Θ(n²)    (Quiz 1 Q6)`,
keys:['⌊log₂ n⌋ + 1 مرة للمضاعفة.','الأساس في log ما يفرق في الرتبة.','اجمع القطع، الأكبر يحسم.'],
terms:[['Logarithmic','لوغاريتمي','ينمو مثل log n: عدد مرات التنصيف.'],['Geometric series','متسلسلة هندسية','1 + 2 + … + 2ⁿ = 2ⁿ⁺¹ − 1.'],['Fragment','قطعة كود','جزء يُعد لحاله ثم يُجمع.'],['Floor','الجزء الصحيح','⌊x⌋ أكبر عدد صحيح ≤ x.']],
quiz:[
{q:'<code>i←1; while i ≤ 100: i←2i</code>. كم مرة يدور؟',o:['7','6','100','50'],a:0,w:'<code>⌊log₂ 100⌋ + 1 = 6 + 1 = 7</code> (i = 1,2,4,8,16,32,64).'},
{q:'قطعة <code>Θ(n²)</code> ثم قطعة <code>Θ(n log n)</code>. المجموع؟',o:['Θ(n²)','Θ(n³ log n)','Θ(n log n)','Θ(n² + n)'],a:0,w:'ورا بعض = جمع، والأكبر يحسم.'},
{q:'عداد يضرب في 3 كل مرة لين يتعدى n. الرتبة؟',o:['Θ(log n)','Θ(n/3)','Θ(3ⁿ)','Θ(n)'],a:0,w:'<code>log₃ n = log₂ n / log₂ 3</code>، ضرب ثابت.'}],
v:[['Runtime Estimation','ar','aRAICPcmLlE']]},

{id:8,tp:2,lec:'Lecture 08',t:'رقم واحد وطريقتين: Fibonacci',en:'Two Ways, One Number',
one:'نسخ التعريف كـrecursive يطلع أسّي (≈1.618ⁿ)، والـloop يطلع Θ(n). السبب: شغل يتكرر.',
an:'زي لو كل مرة أحد يسألك عن عمرك تحسبينه من تاريخ ميلادك. بس لو كتبتيه بورقة مرة وحدة خلاص. الـloop يكتب، والـrecursive ينسى.',
body:`<p><code>F(n) = F(n−1) + F(n−2)</code>، <code>F(0) = 0</code>، <code>F(1) = 1</code>. الـrecurrence يرجع خطوتين، فيحتاج <b>initial conditionين</b>.</p>
<p><b>النسخة المباشرة:</b> عدد الجمعات <code>A(n) = A(n−1) + A(n−2) + 1</code> → <code>A(n) = F(n+1) − 1</code>، يعني تقريبًا <code>1.618ⁿ</code> (الـgolden ratio φ). في المحاضرة كلفت حسبة وحدة 438 يوم!</p>
<p><b>السبب:</b> ارسمي شجرة النداءات: <code>F(n−2)</code> ينحسب مرتين، و<code>F(n−3)</code> ثلاث… أي شي يتكرر في الشجرة انحسب أكثر من مرة.</p>
<p><b>النسخة بالـloop:</b> تمشي من تحت وتحفظ آخر رقمين → <code>n − 1</code> جمعة، <code>Θ(n)</code>.</p>`,
ex:`F(5)
├─ F(4)
│  ├─ F(3) ← again below
│  └─ F(2)
└─ F(3)   ← computed twice
   ├─ F(2)
   └─ F(1)

Loop: a←0; b←1; for i←2 to n: c←a+b; a←b; b←c
→ n−1 additions`,
keys:['التعريف مو طريقة.','الحل = اكتب الجواب مرة وحدة (وهذي بذرة Dynamic Programming).','الفرق في الـorder، مو في الكود.'],
terms:[['Fibonacci numbers','أعداد فيبوناتشي','كل رقم = مجموع اللي قبله اثنين.'],['Golden ratio','النسبة الذهبية','φ ≈ 1.618، أساس نمو النسخة المباشرة.'],['Call tree','شجرة النداءات','رسم لكل نداء recursive وأبنائه.'],['Exponential','أسّي','ينمو مثل aⁿ.']],
quiz:[
{q:'كم initial condition تحتاج <code>F(n) = F(n−1) + F(n−2)</code>؟',o:['2','1','0','3'],a:0,w:'يرجع خطوتين لورا، فلازم قيمتين ابتدائيتين.'},
{q:'ليش النسخة المباشرة أسّية؟',o:['تحسب نفس القيم مرات كثيرة','الجمع بطيء','الـrecursion ممنوع','n كبير'],a:0,w:'شجرة النداءات فيها تكرار، وكل تكرار شغل ضايع.'},
{q:'كم جمعة تسوي النسخة بالـloop لـ<code>F(n)</code>؟',o:['n − 1','F(n+1) − 1','2ⁿ','n²'],a:0,w:'جمعة وحدة لكل <code>i</code> من 2 إلى <code>n</code>.'}],
v:[]},

{id:9,tp:3,lec:'Lecture 09',t:'Brute Force وفرزين',en:'Brute Force · Selection & Bubble Sort',
one:'Brute force = من نص المسألة للطريقة مباشرة. دايم تقدر تكتبه، وغالبًا بطيء.',
an:'زي ما تدورين مفتاحك بكل جيب جيب: أكيد بتلقينه، بس ما فيه ذكاء.',
body:`<p><b>Selection sort:</b> في الدورة <code>i</code> دوري أصغر عنصر من <code>i</code> للآخر وبدّليه مع <code>A[i]</code>.</p>
<p><b>Bubble sort:</b> قارني الجيران وبدّلي لو مقلوبين، فأكبر واحد «يطفو» لآخر القائمة كل دورة.</p>
<p><b>العد:</b> الاثنين يسوون <code>n(n−1)/2</code> مقارنة، <code>Θ(n²)</code>.</p>
<p><b>بس التكلفة تختلف:</b> سطر الـswap في selection يتنفذ <code>n − 1</code> مرة دائمًا. في bubble من 0 إلى <code>n(n−1)/2</code> حسب المدخل. نفس الـorder ≠ نفس التكلفة.</p>
<p><b>Sequential search:</b> worst = <code>n</code>. حيلة الـ<code>sentinel</code>: تحطين المفتاح بالآخر عشان تشيلين فحص نهاية القائمة.</p>`,
ex:`Selection sort on 89 45 68 90 29 34 17
i=0: min=17 → 17 | 45 68 90 29 34 89
i=1: min=29 → 17 29 | 68 90 45 34 89
i=2: min=34 → 17 29 34 | 90 45 68 89
i=3: min=45 → 17 29 34 45 | 90 68 89
i=4: min=68 → 17 29 34 45 68 | 90 89
i=5: min=89 → 17 29 34 45 68 89 | 90`,
keys:['Selection: swaps = n − 1 دائمًا.','Bubble: swaps تعتمد على المدخل.','كلهم Θ(n²) مقارنات.'],
terms:[['Brute force','القوة الغاشمة','حل مباشر من نص المسألة بدون ذكاء.'],['Selection sort','الفرز بالاختيار','تختار الأصغر وتحطه بمكانه.'],['Bubble sort','الفرز الفقاعي','تبديل الجيران المقلوبين.'],['Sentinel','حارس','قيمة بالآخر تختصر فحص النهاية.']],
quiz:[
{q:'كم swap يسوي selection sort على 10 عناصر؟',o:['9','45','10','يعتمد على المدخل'],a:0,w:'swap وحد لكل <code>i</code> من 0 إلى <code>n−2</code>، يعني <code>n − 1 = 9</code>.'},
{q:'كم مقارنة يسوي bubble sort (النسخة الأساسية) على 10 عناصر؟',o:['45','9','100','90'],a:0,w:'<code>n(n−1)/2 = 10×9/2 = 45</code>.'},
{q:'وش الصح؟',o:['نفس الـorder ممكن تكلفة مختلفة','نفس الـorder = نفس عدد الخطوات','Bubble أسرع دائمًا','Selection يعتمد على المدخل في المقارنات'],a:0,w:'الثوابت والسطور الثانية تفرق، بس الرتبة وحدة.'}],
v:[['Sorting Problem (Selection Sort)','ar','YC8_o92Zya4']]},

{id:10,tp:3,lec:'Lecture 10',t:'نصوص وجولات ومجموعات',en:'String Matching · Exhaustive Search',
one:'Exhaustive search = ابنِ كل candidate، افحصه، خذ الأفضل. البناء هو اللي يكلّف.',
an:'زي ما تجربين كل تركيبات قفل الشنطة: أكيد بتفتح، بس مع 6 خانات الأرقام تنفجر.',
body:`<p><b>Brute-force string matching:</b> النص طوله <code>n</code> والـpattern طوله <code>m</code>. جرّبي الـpattern في كل مكان ممكن يبدأ فيه (<code>n − m + 1</code> مكان). الـworst case <code>m(n − m + 1)</code> مقارنة، يعني <code>O(nm)</code>. ليش O مو Θ؟ لأن الـbest أقل بكثير (أول حرف يختلف دايم).</p>
<p><b>Exhaustive search</b> = brute force لمسألة تدور «الأفضل». الـcandidate = جواب محتمل.</p>
<ul><li><b>TSP</b> (أقصر جولة تمر بكل مدينة وترجع): <code>(n − 1)!</code> جولة (ثبّتي البداية). أو <code>(n−1)!/2</code> لو الاتجاه ما يفرق.</li>
<li><b>Knapsack</b> (أعلى قيمة بدون ما تتعدين الوزن): كل subset = <code>2ⁿ</code>.</li>
<li><b>Assignment</b> (n شخص لـn مهمة بأقل تكلفة): <code>n!</code> توزيعة.</li></ul>
<p>4 مدن = 6 جولات تحلينها بورقة. 20 مدينة = <code>19!</code>، تقريبًا 4 سنين بمليار جولة بالثانية.</p>`,
ex:`Text:    N O B O D Y _ N O T I C E D
Pattern: N O T
shift 0: N O B   ✗ at 3rd
shift 1: O       ✗
...
shift 7: N O T   ✓ match`,
keys:['TSP: (n−1)!، Knapsack: 2ⁿ، Assignment: n!.','كتابة الطريقة ≠ تشغيلها.','String matching worst: O(nm).'],
terms:[['Exhaustive search','البحث الشامل','تجرب كل الحلول المحتملة وتختار الأفضل.'],['Candidate','مرشح','جواب محتمل نفحصه.'],['TSP','مسألة البائع المتجول','أقصر جولة تزور كل مدينة مرة.'],['Knapsack problem','مسألة الحقيبة','أعلى قيمة بوزن ≤ W.']],
quiz:[
{q:'كم جولة يفحص exhaustive search لـTSP بـ5 مدن (البداية ثابتة)؟',o:['24','120','5','32'],a:0,w:'<code>(5−1)! = 24</code>.'},
{q:'Knapsack بـ10 أغراض. كم subset؟',o:['1024','100','3,628,800','10'],a:0,w:'<code>2¹⁰ = 1024</code>.'},
{rm:1,q:'ليش string matching الـworst <code>O(nm)</code> وما نكتب <code>Θ(nm)</code> للخوارزمية؟',o:['لأن حالات كثيرة أقل بكثير','لأن m ثابت','لأن الجواب n + m','لأنها recursive'],a:0,w:'O سقف للخوارزمية كلها. أغلب النصوص الحقيقية تفشل من أول حرف، فما هو Θ لكل المدخلات.'}],
v:[]},

{id:11,tp:4,lec:'Lecture 11',t:'فرّق تسد',en:'Divide and Conquer',
one:'قسّم لمسائل أصغر من نفس النوع، حل كل وحدة، اجمع. والتكلفة في الجمع f(n)، مو في التقسيم.',
an:'زي تصحيح 100 ورقة: توزعينها على اثنين، كل واحد يوزع على اثنين… بس لو جمع الدرجات في الآخر متعب، التوزيع ما وفّر شي.',
body:`<p><b>الخطوات الثلاث:</b> Divide → Conquer (recursively) → Combine.</p>
<p><b>الـrecurrence العام:</b> <code>T(n) = aT(n/b) + f(n)</code></p>
<ul><li><code>a</code> = كم قطعة نحلها</li><li><code>b</code> = كم مرة أصغر كل قطعة</li><li><code>f(n)</code> = تكلفة التقسيم والجمع</li></ul>
<p><b>مثال المحاضرة:</b> أكبر عنصر بالتنصيف: <code>C(n) = 2C(n/2) + 1</code>، <code>C(1) = 0</code> → <code>n − 1</code>. نفس الـloop العادي! التقسيم بحد ذاته ما وفّر.</p>
<p>لو الجمع <code>f(n) = n</code> بدال 1، يصير <code>n log n</code>. اللي غيّر الجواب هو <code>f(n)</code>.</p>`,
ex:`C(n) = 2C(n/2) + 1, C(1) = 0, n = 2ᵏ
     = 4C(n/4) + 2 + 1
     = 2ⁱC(n/2ⁱ) + (2ⁱ − 1)
i = k: n·0 + n − 1 = n − 1`,
keys:['التكلفة تعيش في الـcombine.','a و b و f(n) تقرأهم من الخوارزمية.','الحل دايم بـbackward substitution (أو Master Theorem).'],
terms:[['Divide and conquer','فرّق تسد','قسّم، حل، اجمع.'],['Combine step','خطوة الدمج','جمع حلول القطع، تكلفتها f(n).'],['Subproblem','مسألة فرعية','نسخة أصغر من نفس المسألة.'],['General recurrence','العلاقة العامة','T(n) = aT(n/b) + f(n).']],
quiz:[
{q:'في <code>T(n) = 3T(n/4) + n²</code>، وش <code>a</code> و<code>b</code>؟',o:['a = 3، b = 4','a = 4، b = 3','a = 3، b = 2','a = 2، b = 4'],a:0,w:'<code>a</code> = عدد القطع (3)، <code>b</code> = كم أصغر (4).'},
{q:'أكبر عنصر بالتنصيف كم مقارنة؟',o:['n − 1','n log n','log n','n/2'],a:0,w:'<code>C(n) = 2C(n/2) + 1</code> يطلع <code>n − 1</code>، نفس الـloop.'},
{q:'وش اللي يحدد إذا divide and conquer وفّر؟',o:['تكلفة الجمع f(n) مع a و b','إنك قسّمت بالنص','الـrecursion نفسه','حجم المدخل بس'],a:0,w:'التقسيم مو توفير تلقائي. الـrecurrence كله يحكم.'}],
v:[['Divide and Conquer - Introduction','ar','W0uVesUeVUY']]},

{id:12,tp:4,lec:'Lecture 12',t:'Mergesort',en:'Mergesort',x:1,
one:'قسّم بالموقع، رتّب كل نص، والمقارنة كلها في Merge. Θ(n log n) دائمًا بس يحتاج مساحة إضافية.',
an:'زي دمج طابورين مرتبين بالطول: تقارنين أول اثنين، الأقصر يدخل، وتكملين. لما يخلص طابور، الثاني يدخل كله بدون مقارنة.',
body:`<p><b>Mergesort:</b> انسخ النص الأول في <code>B</code> والثاني في <code>C</code>، رتّب كل واحد بنفس الطريقة، ادمجهم في <code>A</code>.</p>
<p><b>Merge:</b> قارن الأماميين، انسخ الأصغر. لما يفضى جانب، انسخ الباقي بدون مقارنة. أقصى شي <code>n − 1</code> مقارنة.</p>
<p><b>Recurrence (worst):</b> <code>C(n) = 2C(n/2) + n − 1</code>، <code>C(1) = 0</code> → <code>C(n) = n log₂ n − n + 1</code> عند <code>n = 2ᵏ</code>.</p>
<p>العدد يتغير مع ترتيب المدخل، بس الـorder لا: <code>Θ(n log n)</code> دائمًا. ويحتاج مساحة <code>Θ(n)</code> إضافية. وهو <code>stable</code>.</p>`,
ex:`8 3 2 9 7 1 5 4
split → 8 3 2 9 | 7 1 5 4
      → 8 3 | 2 9 | 7 1 | 5 4
sorted→ 3 8 | 2 9 | 1 7 | 4 5
merge → 2 3 8 9 | 1 4 5 7
merge → 1 2 3 4 5 7 8 9`,
keys:['Merge: ≤ n − 1 مقارنة.','Θ(n log n) لكل المدخلات.','مساحة إضافية Θ(n).'],
terms:[['Merge','دمج','دمج قائمتين مرتبتين في وحدة.'],['Stable sort','فرز مستقر','المتساويين يحافظون على ترتيبهم.'],['Extra space','مساحة إضافية','ذاكرة فوق المدخل.'],['n log n','n log n','رتبة أسرع خوارزميات الفرز بالمقارنة.']],
quiz:[
{q:'أقصى عدد مقارنات لدمج قائمتين مرتبتين مجموعهم 8؟',o:['7','8','4','16'],a:0,w:'<code>n − 1 = 7</code>.'},
{q:'وش الـrecurrence لـmergesort (worst)؟',o:['C(n) = 2C(n/2) + n − 1','C(n) = C(n/2) + 1','C(n) = C(n−1) + n','C(n) = 2C(n−1) + 1'],a:0,w:'نصين بنفس الطريقة + دمج <code>n − 1</code>.'},
{q:'وش عيب mergesort مقارنة بـquicksort؟',o:['يحتاج مساحة Θ(n) إضافية','worst case Θ(n²)','مو stable','ما يشتغل على أعداد زوجية'],a:0,w:'ينسخ النصين في arrays جديدة.'}],
v:[['Divide and Conquer (فيه mergesort)','ar','W0uVesUeVUY']]},

{id:13,tp:4,lec:'Lecture 13',t:'Quicksort',en:'Quicksort',x:1,
one:'الشغل كله في القسمة (partition): الـpivot يروح لمكانه النهائي والدمج مجاني. Best Θ(n log n)، Worst Θ(n²).',
an:'زي ترتيب صف بالطول: تختارين بنت (pivot)، الأقصر منها يمين والأطول يسار، وهي خلاص بمكانها. تعيدين نفس الشي لكل جهة.',
body:`<p><b>Partition (Hoare)</b> مع <code>p = A[l]</code>: <code>i</code> يمشي يمين لين يلقى <code>≥ p</code>، و<code>j</code> يمشي يسار لين يلقى <code>≤ p</code>. لو <code>i &lt; j</code> بدّلهم وكمّل. لو تقاطعوا، بدّل <code>p</code> مع <code>A[j]</code>.</p>
<p>النتيجة: الأصغر أو يساوي يسار، الأكبر أو يساوي يمين، والـpivot في مكانه النهائي.</p>
<p><b>Best</b> (القسمة بالنص): <code>C(n) = 2C(n/2) + n</code> → <code>Θ(n log n)</code>.</p>
<p><b>Worst</b> (array مرتب! لأن أول عنصر = أصغر عنصر): <code>C(n) = C(n−1) + n + 1</code> → <code>(n+1)(n+2)/2 − 3</code> = <code>Θ(n²)</code>.</p>
<p><b>Average</b> ≈ <code>1.39 n log₂ n</code>.</p>`,
ex:`p = 5:  5 3 1 9 8 2 4 7
i→9, j←4: swap  → 5 3 1 4 8 2 9 7
i→8, j←2: swap  → 5 3 1 4 2 8 9 7
i→8, j←2: crossed → swap p with A[j]=2
result:  2 3 1 4 5 8 9 7
          (≤5)     ↑    (≥5)`,
keys:['ضد mergesort: ما يحتاج array ثاني، بس ما فيه ضمان.','Worst على المرتب.','مو stable.'],
terms:[['Pivot','المحور','العنصر اللي نقسم حوله.'],['Partition','تقسيم','ترتيب حول الـpivot ووضعه بمكانه.'],['In-place','في مكانه','ما يحتاج array ثاني.'],['Worst-case input','أسوأ مدخل','لـquicksort: array مرتب.']],
quiz:[
{q:'وش أسوأ مدخل لـquicksort (pivot = أول عنصر)؟',o:['Array مرتب','Array عشوائي','كل العناصر مختلفة','Array فيه عنصرين'],a:0,w:'أول عنصر = الأصغر، فالقسمة تطلع 0 و<code>n−1</code> كل مرة.'},
{q:'Best case لـquicksort؟',o:['Θ(n log n)','Θ(n)','Θ(n²)','Θ(log n)'],a:0,w:'لما كل partition يقسم بالنص: <code>2C(n/2) + n</code>.'},
{q:'بعد الـpartition، وين الـpivot؟',o:['في مكانه النهائي','في أول الـarray','في آخر الـarray','عشوائي'],a:0,w:'كل اللي يساره ≤ وكل اللي يمينه ≥، فما يتحرك بعدها.'}],
v:[['Divide and Conquer - Quick Sort','ar','hnWpgFAWLms']]},

{id:14,tp:4,lec:'Lecture 14',t:'Binary Search والـMaster Theorem',en:'Binary Search · Master Theorem',
one:'Binary search: نداء واحد على النص، Θ(log n). والـMaster Theorem يقرأ الرتبة من a وb وd.',
an:'زي لعبة «فكري برقم من 1 لـ100»: كل سؤال «أكبر ولا أصغر؟» ينصّف. بـ7 أسئلة توصلين.',
body:`<p><b>Binary search</b> على array مرتب: قارني بالنص <code>m</code>. لو أصغر روحي يسار، لو أكبر يمين.</p>
<p><code>C(n) = C(n/2) + 1</code>، <code>C(1) = 1</code> → <code>C(n) = log₂ n + 1</code> عند <code>n = 2ᵏ</code>. Worst <code>Θ(log n)</code>. (هذا <i>decrease by half</i>: نداء واحد على نص واحد.)</p>
<p><b>Master Theorem (صيغة الكتاب):</b> <code>T(n) = aT(n/b) + f(n)</code> مع <code>f(n) ∈ Θ(nᵈ)</code>، <code>d ≥ 0</code>:</p>
<ul><li><code>a &lt; bᵈ</code> → <code>Θ(nᵈ)</code></li><li><code>a = bᵈ</code> → <code>Θ(nᵈ log n)</code></li><li><code>a &gt; bᵈ</code> → <code>Θ(n^(log_b a))</code></li></ul>
<p><b>تحقق من الشكل أول:</b> لو <code>f(n)</code> مو <code>Θ(nᵈ)</code> (مثل <code>n log n</code>)، أو المسألة الأصغر مو <code>n/b</code> (مثل <code>n−1</code>)، النظرية ما تقول شي. استخدمي substitution.</p>`,
ex:`Mergesort:  2C(n/2) + n   a=2 b=2 d=1 → 2 = 2¹ → Θ(n log n)
Max by halves: 2C(n/2)+1   a=2 b=2 d=0 → 2 > 1  → Θ(n^log₂2)=Θ(n)
Binary search: C(n/2)+1    a=1 b=2 d=0 → 1 = 1  → Θ(log n)
T(n)=4T(n/2)+n:            a=4 > 2¹             → Θ(n²)`,
keys:['قارن a مع bᵈ.','T(n) = T(n−1) + n: النظرية ما تنطبق.','Binary search يحتاج array مرتب.'],
terms:[['Binary search','البحث الثنائي','تنصيف array مرتب كل خطوة.'],['Master Theorem','النظرية الرئيسية','تعطي الرتبة من a وb وd مباشرة.'],['Decrease by half','إنقاص للنص','نداء واحد على نص المدخل.'],['Sorted array','مصفوفة مرتبة','شرط لـbinary search.']],
quiz:[
{q:'<code>T(n) = 4T(n/2) + n²</code>. الرتبة؟',o:['Θ(n² log n)','Θ(n²)','Θ(n³)','Θ(n log n)'],a:0,w:'<code>a = 4</code>، <code>bᵈ = 2² = 4</code>، متساويين → <code>Θ(n² log n)</code>.'},
{q:'<code>T(n) = 2T(n/2) + 1</code>. الرتبة؟',o:['Θ(n)','Θ(log n)','Θ(n log n)','Θ(1)'],a:0,w:'<code>a = 2 &gt; 2⁰ = 1</code> → <code>n^(log₂2) = n</code>.'},
{q:'Binary search على 1000 عنصر، أقصى مقارنات تقريبًا؟',o:['10','500','1000','100'],a:0,w:'<code>⌊log₂ 1000⌋ + 1 = 9 + 1 = 10</code>.'}],
v:[['Master Theorem & Change of Variables','ar','ZHk0Btp8SDA']]},

{id:15,tp:5,lec:'Lecture 15',t:'البرمجة الديناميكية والـMemoization',en:'Dynamic Programming',
one:'حل كل مسألة فرعية مرة وحدة واحفظ جوابها في جدول. يفيد لما فيه recurrence والمسائل الفرعية تتكرر.',
an:'زي جدول الضرب اللي حفظتيه بالابتدائي: ما تحسبين 7×8 كل مرة، ترجعين للجدول. الـDP يبني هذا الجدول ويرجع له.',
body:`<p><b>متى يفيد؟</b> لما يجتمع شرطين: فيه <code>recurrence</code>، و<b>نفس المسائل الفرعية ترجع</b> (overlapping). لو ما تتكرر (زي mergesort)، الـDP ما يضيف شي.</p>
<p><b>Top-down (Memoization)</b> <span class="tag">محذوف</span><b>:</b> نفس الـrecursive بس قبل ما تحسب تشيك الجدول. <code>MemoFib</code> يسوي <code>n − 1</code> جمعة و<code>2n − 1</code> نداء، بدال <code>F(n+1) − 1</code> جمعة.</p>
<p><b>Bottom-up:</b> تعبين نفس الجدول من أصغر مسألة، بدون نداءات.</p>
<p><b>مثال ثاني: Binomial coefficient</b> <code>C(n, k) = C(n−1, k−1) + C(n−1, k)</code>، مع <code>C(n, 0) = C(n, n) = 1</code>. تعبينه صف صف، جمعة لكل خانة → <code>Θ(nk)</code>.</p>`,
ex:`C(n,k) table (Pascal):
     k=0 1 2 3
n=0  1
n=1  1  1
n=2  1  2  1
n=3  1  3  3  1
n=4  1  4  6  4
C(4,2) = C(3,1) + C(3,2) = 3 + 3 = 6`,
keys:['الشرطين: recurrence + تكرار.','Memoization = recursive + جدول (محذوف من الفاينل حسب إعلان الدكتورة).','Bottom-up = نفس الجدول من تحت بدون نداءات.'],
terms:[['Dynamic programming','البرمجة الديناميكية','حل المسائل الفرعية مرة وحفظها.'],['Memoization','التذكّر','recursion مع جدول يحفظ النتائج.'],['Bottom-up','من الأسفل للأعلى','تعبئة الجدول من أصغر حالة.'],['Overlapping subproblems','مسائل فرعية متداخلة','نفس المسألة الفرعية تنطلب أكثر من مرة.']],
quiz:[
{q:'متى الـDP يفيد؟',o:['فيه recurrence والمسائل الفرعية تتكرر','المسألة ترتيب','المدخل صغير','المسألة NP-complete'],a:0,w:'لو ما فيه تكرار، الحفظ ما يوفر شي.'},
{q:'<code>C(5, 2)</code> = ؟',o:['10','5','20','15'],a:0,w:'<code>C(4,1) + C(4,2) = 4 + 6 = 10</code>.'},
{q:'وش الفرق بين top-down وbottom-up؟',o:['Top-down recursive مع جدول، bottom-up يعبي الجدول بالـloop','ما فيه فرق','Bottom-up ما يستخدم جدول','Top-down أسّي دائمًا'],a:0,w:'نفس الجدول، الفرق في طريقة التعبئة.'}],
v:[['Dynamic Programming - Introduction','ar','gNKB5bhMmwk']]},

{id:16,tp:5,lec:'Lecture 16',t:'مسألة الـKnapsack بالجدول',en:'0/1 Knapsack',
one:'اترك الغرض i، أو خذه لو يدخل، واختار الأكبر. V(n, W) هو الجواب، والتكلفة Θ(nW).',
an:'زي ما تجهزين شنطة سفر بوزن محدد: كل غرض تسألين «لو أخذته، وش أحسن شي أقدر أحطه بالمساحة الباقية؟ ولو تركته؟» وتختارين الأحسن.',
body:`<p><code>V(i, j)</code> = أعلى قيمة من الأغراض <code>1..i</code> لشنطة تتحمل <code>j</code>.</p>
<p><b>الـrecurrence:</b></p>
<ul><li>لو <code>j − wᵢ ≥ 0</code>: <code>V(i, j) = max{ V(i−1, j), vᵢ + V(i−1, j − wᵢ) }</code></li>
<li>لو <code>j − wᵢ &lt; 0</code>: <code>V(i, j) = V(i−1, j)</code></li>
<li><code>V(0, j) = 0</code> و<code>V(i, 0) = 0</code></li></ul>
<p><b>Principle of optimality:</b> بعد قرار واحد، باقي الاختيار الأفضل هو الأفضل للي باقي. هذا اللي يخلي الـrecurrence صح.</p>
<p><b>قراءة الأغراض:</b> من <code>V(n, W)</code>. لو <code>V(i, j) ≠ V(i−1, j)</code> فالغرض <code>i</code> مأخوذ وروحي لـ<code>V(i−1, j − wᵢ)</code>.</p>
<p><b>التكلفة:</b> <code>n × W</code> خانة، <code>Θ(nW)</code>. يكبر مع <code>W</code>: نفس الشنطة بالجرام تحتاج ألف ضعف الخانات (Quiz 2: الخانات تزيد ×1000 والـsubsets تتضاعف).</p>`,
ex:`W = 5   item: w  v
        1:    2  12
        2:    1  10
        3:    3  20
        4:    2  15
   j:  0  1  2  3  4  5
i=0:   0  0  0  0  0  0
i=1:   0  0 12 12 12 12
i=2:   0 10 12 22 22 22
i=3:   0 10 12 22 30 32
i=4:   0 10 15 25 30 37
V(4,5)=37 ≠ V(3,5) → item 4, go V(3,3)
V(3,3)=22 = V(2,3) → skip 3
V(2,3)=22 ≠ V(1,3) → item 2, go V(1,2)
V(1,2)=12 ≠ 0      → item 1
Items {1, 2, 4}, value 37`,
keys:['Take it or leave it، والأكبر يفوز.','Θ(nW) وقت ومساحة.','الأغراض تنقرأ من الجدول للخلف.'],
terms:[['0/1 Knapsack','حقيبة 0/1','كل غرض إما ينأخذ كامل أو لا.'],['Principle of optimality','مبدأ الأمثلية','جزء الحل الأمثل أمثل لمسألته الفرعية.'],['Capacity W','السعة','أقصى وزن تتحمله الشنطة.'],['Backtrace','التتبع للخلف','استرجاع الأغراض من الجدول.']],
quiz:[
{q:'في المثال، وش <code>V(3, 4)</code>؟',o:['30','22','32','20'],a:0,w:'<code>max(V(2,4)=22, 20 + V(2,1)=10) = 30</code>.'},
{q:'n = 10 أغراض و W = 50. كم خانة تقريبًا في الجدول؟',o:['(n+1)(W+1) = 561','2¹⁰','50','10'],a:0,w:'صف لكل <code>i</code> من 0 لـn وعمود لكل <code>j</code> من 0 لـW.'},
{q:'لو <code>V(i, j) = V(i−1, j)</code> وقت التتبع، وش يعني؟',o:['الغرض i مو مأخوذ','الغرض i مأخوذ','الجدول غلط','W خلص'],a:0,w:'القيمة ما تغيرت لما أضفنا الغرض، فما احتجناه.'}],
v:[['0/1 Knapsack Problem','ar','lTthp_z30tE'],['0/1 Knapsack - Two Methods','en','nLmhmB6NzcM'],['Longest Common Subsequence (جدول ثاني)','ar','x9IXjujHUvo']]},

{id:17,tp:5,lec:'Lecture 17',t:'Floyd: أقصر مسار لكل زوج',en:"Floyd's Algorithm",
one:'اسمح بـvertex واحد زيادة (k) وخذ الأصغر. D(0) = weight matrix و D(n) = distances. Θ(n³).',
an:'زي ما تخططين مشاوير بين كل الأحياء: أول تسمحين بالطرق المباشرة بس، بعدين تقولين «طيب لو مريت بحي 1؟»، بعدها «لو مريت بحي 2؟»… وكل مرة تحدثين لو لقيتي أقصر.',
body:`<p><b>المسألة:</b> <code>weighted directed graph</code>، نبي طول أقصر مسار بين <b>كل</b> زوج.</p>
<p><b>الـrecurrence:</b> <code>D(k)[i, j] = min( D(k−1)[i, j], D(k−1)[i, k] + D(k−1)[k, j] )</code></p>
<p>يعني: إما أقصر مسار ما يمر بـ<code>k</code>، أو يمر فيه، ووقتها هو مسارين أقصر (principle of optimality للمسارات).</p>
<p><code>D(0)</code> = الـweight matrix (<code>∞</code> لو ما فيه edge). <code>D(n)</code> = الـdistance matrix.</p>
<p><b>التكلفة:</b> <code>n³</code> خطوة، <code>Θ(n³)</code> وقت (Quiz 2: <code>n = 15</code> → 3,375). ومساحة مصفوفة وحدة <code>Θ(n²)</code>. يعطيك الأطوال بدون المسارات نفسها.</p>
<p>(ملاحظة: الكتاب يصنفه DP، وفيديو القائمة تحت Topic 7.)</p>`,
ex:`D(0):  a  b  c  d        D(4) final:
   a   0  ∞  3  ∞          a  0 10  3  4
   b   2  0  ∞  ∞          b  2  0  5  6
   c   ∞  7  0  1          c  7  7  0  1
   d   6  ∞  ∞  0          d  6 16  9  0

k=a: b→c via a: 2+3 = 5 < ∞ → D(1)[b,c]=5
                d→c via a: 6+3 = 9 → D(1)[d,c]=9`,
keys:['قرار واحد عن k: تمر فيه ولا لا.','Θ(n³) وقت، Θ(n²) مساحة.','الأطوال بس، بدون الطرق.'],
terms:[['All-pairs shortest paths','أقصر المسارات لكل زوج','مسافة بين كل vertexين.'],['Weight matrix','مصفوفة الأوزان','وزن كل edge، و∞ لو ما فيه.'],['Distance matrix','مصفوفة المسافات','أطوال أقصر المسارات.'],['Intermediate vertex','vertex وسيط','vertex مسموح المرور فيه.']],
quiz:[
{q:'Floyd على graph بـ15 vertex، كم مرة ينحسب min؟',o:['3,375','225','15','45'],a:0,w:'<code>n³ = 15³ = 3,375</code>، في مصفوفة وحدة (Quiz 2).'},
{q:'وش <code>D(0)</code>؟',o:['الـweight matrix','مصفوفة أصفار','الـdistance matrix','الـadjacency matrix'],a:0,w:'قبل ما نسمح بأي vertex وسيط، المسافة = الـedge المباشر.'},
{q:'في المثال، وش <code>D(1)[d, c]</code> (بعد السماح بـa)؟',o:['9','∞','7','1'],a:0,w:'<code>d→a = 6</code> و<code>a→c = 3</code>: <code>6 + 3 = 9 &lt; ∞</code>.'}],
v:[['All-Pairs Shortest Path (Floyd-Warshall)','ar','nRC9L14HkU0']]},

{id:18,tp:5,lec:'Lecture 18',t:'مسألة الـChange-Making',en:'Change-Making Problem',
one:'قرر آخر عملة وخذ الأقل: F(j) = min F(j − coin) + 1، و F(0) = 0. Θ(nm).',
an:'زي ما تسألين «عشان أدفع 8 بأقل عملات، وش آخر عملة؟ لو 4 فأحتاج أحسن طريقة لـ4، لو 6 أحتاج أحسن طريقة لـ2…». وتجربين كل عملة كآخر وحدة.',
body:`<p><b>المسألة:</b> مبلغ <code>n</code> وعملات <code>d₁ &lt; d₂ &lt; … &lt; dₘ</code> مع <code>d₁ = 1</code>. أقل عدد عملات؟</p>
<p><b>Recurrence:</b> <code>F(j) = min{ F(j − dᵢ) : dᵢ ≤ j } + 1</code> و<code>F(0) = 0</code>.</p>
<p>تعبين صف <code>F[0..n]</code> من اليسار. كل خانة تجرب كل عملة كآخر عملة.</p>
<p><b>ليش مو الأكبر أول؟</b> عملات 1، 4، 6 والمبلغ 8: الجشع يطلع <code>6 + 1 + 1</code> = 3 عملات. الصف يطلع <code>4 + 4</code> = 2.</p>
<p><b>التكلفة:</b> <code>n × m</code> خطوة، <code>Θ(nm)</code>. مساحة <code>n + 1</code> خانة = <code>Θ(n)</code>. والعملات تنقرأ من الصف.</p>`,
ex:`coins 1, 4, 6     n = 8
j:  0 1 2 3 4 5 6 7 8
F:  0 1 2 3 1 2 1 2 2
F(8) = min(F(7), F(4), F(2)) + 1
     = min(2, 1, 2) + 1 = 2  → last coin 4
F(4) = 1 → coin 4   → answer: 4 + 4`,
keys:['قرار عن آخر عملة.','الجشع (الأكبر أول) ممكن يغلط.','Θ(nm) وقت، Θ(n) مساحة.'],
terms:[['Change-making','صرف المبلغ','أقل عدد عملات لمبلغ معين.'],['Denomination','فئة العملة','قيمة كل نوع عملة.'],['Row table','جدول صف','F[0..n] بُعد واحد.'],['Optimal substructure','بنية مثلى','الحل الأمثل مبني من حلول مثلى أصغر.']],
quiz:[
{q:'عملات 1، 3، 4 والمبلغ 6. أقل عدد عملات؟',o:['2','3','4','1'],a:0,w:'<code>3 + 3</code>. الجشع: <code>4 + 1 + 1</code> = 3.'},
{q:'وش <code>F(0)</code>؟',o:['0','1','∞','n'],a:0,w:'المبلغ صفر ما يحتاج عملات.'},
{q:'مبلغ 200 و 5 عملات. كم خطوة؟',o:['حوالي 1000 (n × m)','200','5','40,000'],a:0,w:'كل خانة من 200 تجرب 5 عملات.'}],
v:[]},

{id:19,tp:6,lec:'Lecture 19',t:'الجشع وخوارزمية Prim',en:'Greedy · Prim',
one:'Greedy: مسموح، الأفضل الحين، وما يتراجع. Prim يكبّر شجرة وحدة بأخف edge يطلع منها.',
an:'زي لما تختارين أقرب محطة بنزين كل مرة بدون ما تفكرين بالمشوار كامل. أحيانًا يطلع أحسن شي، وأحيانًا لا. Prim من الحالات اللي مثبت إنها تنجح.',
body:`<p><b>Greedy</b> كل خطوة: <i>feasible</i> (مسموح)، <i>locally optimal</i> (الأفضل الحين)، <i>irrevocable</i> (ما يتراجع). سريع وبدون جدول، بس ما نثق إنه الأفضل إلا لما ينثبت.</p>
<p><b>العملات:</b> 1، 4، 6 والمبلغ 8: الجشع <code>6+1+1</code> (3) والصح <code>4+4</code> (2). اختبار: جربي المبالغ تحت مجموع أكبر عملتين.</p>
<p><b>Spanning tree:</b> شجرة متصلة بدون cycle تمر بكل الـvertices (<code>n − 1</code> edge). <b>MST:</b> أقلها مجموع أوزان.</p>
<p><b>Prim:</b> ابدأ من أي vertex. كل خطوة: أضف أخف edge يربط الشجرة بـvertex برا. كرر <code>n − 1</code> مرة. دايم يطلع MST.</p>
<p><b>التكلفة</b> مع weight matrix: <code>2n(n − 1)</code> فحص، <code>Θ(n²)</code>.</p>`,
ex:`Edges: A–C 1, B–C 2, D–E 2, A–B 4,
       B–D 5, C–D 8, C–E 10
Prim from A:
{A}        → A–C 1
{A,C}      → C–B 2
{A,B,C}    → B–D 5   (C–D 8 heavier)
{A,B,C,D}  → D–E 2
MST weight = 1 + 2 + 5 + 2 = 10`,
keys:['Feasible، locally optimal، irrevocable.','الجشع على العملات ممكن يفشل.','Prim: Θ(n²) بالـmatrix.'],
terms:[['Greedy','جشع','يختار الأفضل الحين ولا يتراجع.'],['Spanning tree','شجرة ممتدة','شجرة تغطي كل الـvertices.'],['MST','أصغر شجرة ممتدة','أقل مجموع أوزان.'],['Fringe vertex','vertex على الحافة','برا الشجرة بس مربوط فيها.']],
quiz:[
{q:'كم edge في spanning tree لـgraph فيه 8 vertices؟',o:['7','8','28','16'],a:0,w:'شجرة على <code>n</code> vertex فيها <code>n − 1</code> edge.'},
{q:'عملات 1، 5، 7 والمبلغ 10. الجشع كم عملة يطلع؟',o:['4','2','3','10'],a:0,w:'الجشع: <code>7 + 1 + 1 + 1</code> = 4. والصح <code>5 + 5</code> = 2.'},
{q:'Prim مع weight matrix، الرتبة؟',o:['Θ(n²)','Θ(n³)','Θ(n log n)','Θ(2ⁿ)'],a:0,w:'<code>2n(n − 1)</code> فحص.'}],
v:[['Prims and Kruskals Algorithms','en','4ZlRH0eK-qQ']]},

{id:20,tp:6,lec:'Lecture 20',t:'خوارزمية Kruskal',en:"Kruskal's Algorithm",
one:'رتّب الـedges، وخذ كل edge ما يقفل cycle، لين تاخذ n − 1. Θ(|E| log |E|).',
an:'زي ما تربطين جزر بجسور: تبدين بالأرخص، وكل جسر يربط جزيرتين مو مربوطة أصلًا تبنينه. لو الجزيرتين أصلًا يوصلون لبعض، تتركينه.',
body:`<p><b>Kruskal:</b> رتّب كل الـedges من الأخف. مر عليها: خذ الـedge إذا ما يقفل cycle. وقّف لما تاخذ <code>n − 1</code>.</p>
<p><b>فحص الـcycle بأسماء المجموعات:</b> كل vertex يبدأ مجموعة لحاله. لو طرفي الـedge بنفس المجموعة، يقفل cycle، اتركه. لو أخذته، المجموعة الصغيرة تاخذ اسم الثانية.</p>
<p><b>Prim ضد Kruskal:</b> نفس الشجرة لو كل الأوزان مختلفة. Kruskal يكلف <code>Θ(|E| log |E|)</code> (الترتيب)، وPrim بالـmatrix <code>Θ(n²)</code>. <b>edges قليلة → Kruskal.</b></p>
<p>Prim يكبّر شجرة وحدة، وKruskal يجمع غابة (forest) لين تصير شجرة.</p>`,
ex:`Same graph, sorted:
A–C 1  take  {A,C}
B–C 2  take  {A,B,C}
D–E 2  take  {A,B,C} {D,E}
A–B 4  skip (A,B same group → cycle)
B–D 5  take  {A,B,C,D,E}  → 4 edges = n−1, stop
Weight 10 (same as Prim)`,
keys:['Same group = cycle.','Kruskal = غابة تتجمع، Prim = شجرة تكبر.','Sparse → Kruskal.'],
terms:[['Kruskal','كروسكال','MST بترتيب الـedges.'],['Cycle','دورة','مسار يرجع لنفس الـvertex.'],['Forest','غابة','مجموعة أشجار منفصلة.'],['Union-find','الدمج والبحث','بنية لمعرفة مجموعة كل vertex.']],
quiz:[
{q:'graph فيه edges قليلة جدًا. أي خوارزمية أنسب؟',o:['Kruskal','Prim بالـmatrix','Floyd','Dijkstra'],a:0,w:'<code>|E| log |E|</code> صغير لما edges قليلة.'},
{q:'وقت Kruskal، طرفي الـedge بنفس المجموعة. وش تسوين؟',o:['تتركينه','تاخذينه','توقفين','تعيدين الترتيب'],a:0,w:'لو بنفس المجموعة فهم متصلين، والـedge بيقفل cycle.'},
{q:'متى Prim وKruskal يطلعون نفس الشجرة أكيد؟',o:['لما كل الأوزان مختلفة','دائمًا','أبد','لما الـgraph موجّه'],a:0,w:'MST وحيد لو الأوزان كلها مختلفة.'}],
v:[['Prims and Kruskals Algorithms','en','4ZlRH0eK-qQ']]},

{id:21,tp:6,lec:'Lecture 21',t:'Dijkstra وكود Huffman',en:'Dijkstra · Huffman',
one:'Dijkstra: ثبّت أقرب vertex للبداية، وحدّث d[v] = min(d[v], d[u] + W[u,v]). بدون أوزان سالبة.',
an:'Dijkstra زي موجة ماء تنتشر من نقطة: توصل الأقرب أول. Huffman زي اختصارات الكتابة: الكلمات الكثيرة تاخذ رموز قصيرة.',
body:`<p><b>Dijkstra</b> (single-source shortest paths): كل خطوة خذ الـvertex الغير نهائي الأقرب للبداية وثبّته. بعدين لكل جار <code>v</code>: <code>d[v] ← min(d[v], d[u] + W[u, v])</code>. و<code>d[u]</code> هو المسار كامل لـ<code>u</code>، مو الـedge بس.</p>
<p><b>شرط:</b> ما فيه وزن أقل من 0.</p>
<p><b>شجرة أقصر المسارات ≠ MST بالضرورة.</b> Dijkstra يقلل المسافة من البداية، وPrim يقلل مجموع الشجرة.</p>
<p><b>التكلفة</b> بالـmatrix: <code>2n²</code> فحص، <code>Θ(n²)</code>. وPrim <code>2n(n−1)</code>، كلهم <code>Θ(n²)</code>.</p>
<p><b>Huffman</b> <span class="tag">محذوف</span>: اجمع أصغر عددين، وكرر. ما فيه كود يبدأ بكود ثاني (prefix-free). البتات = مجموع (التكرار × طول الكود).</p>`,
ex:`Dijkstra from A (same graph):
fix A 0 → d: B 4, C 1
fix C 1 → B min(4, 1+2)=3, D 1+8=9, E 1+10=11
fix B 3 → D min(9, 3+5)=8
fix D 8 → E min(11, 8+2)=10
fix E 10
Tree: A–C, C–B, B–D, D–E  (here = MST, not always)`,
keys:['ثبّت الأقرب، ثم حدّث الجيران.','بدون أوزان سالبة.','Huffman: اجمع الأصغرين.'],
terms:[['Single-source shortest paths','أقصر المسارات من مصدر','من vertex واحد لكل الباقي.'],['Relaxation','التحديث','d[v] ← min(d[v], d[u]+w).'],['Prefix-free code','كود بدون بادئة','ما فيه كود بداية كود ثاني.'],['Huffman tree','شجرة هافمان','تبني الكود بدمج الأصغرين.']],
quiz:[
{q:'في المثال، وش <code>d[D]</code> النهائي من A؟',o:['8','9','5','10'],a:0,w:'<code>A→C→B→D = 1 + 2 + 5 = 8</code>.'},
{q:'ليش Dijkstra ما يشتغل مع أوزان سالبة؟',o:['vertex انثبت ممكن يطلع له مسار أقصر بعدين','لأنه بطيء','لأن الـmatrix ما يقبل سالب','يشتغل عادي'],a:0,w:'يفترض إن الأقرب الحين ما يتحسن، والسالب يكسر هذا.'},
{q:'Dijkstra بالـweight matrix، الرتبة؟',o:['Θ(n²)','Θ(n³)','Θ(n log n)','Θ(n)'],a:0,w:'<code>2n²</code> فحص.'}],
v:[['Dijkstra Algorithm','en','XB4MIexjvY0'],['Huffman Coding','en','co4_ahEDCho']]},

{id:22,tp:7,lec:'Lecture 22',t:'تخزين الـGraph والمشي فيه',en:'BFS · DFS',
one:'BFS: queue، مستوى مستوى. DFS: stack، لأبعد شي ثم يرجع. Θ(n + |E|) بالـlists و Θ(n²) بالـmatrix.',
an:'BFS زي حجر في بركة: دوائر تتسع، الأقرب أول. DFS زي متاهة: تمشين لين تسكر، ترجعين لآخر مفترق وتجربين غيره.',
body:`<p><b>BFS (breadth first):</b> <code>queue</code>. الـvertex ينعلّم لما ينضاف. الـlevel = أقل عدد edges من البداية. يمشي مستوى بمستوى.</p>
<p><b>DFS (depth first):</b> <code>stack</code>. يروح لأبعد ما يقدر، والـdead end ينشال (popped). ترتيب الـpush وترتيب الـpop مهمين (الـpop يحتاجه topological sort).</p>
<p><b>Back edge</b> في DFS: edge لـancestor موجود بالـstack، يعني فيه cycle.</p>
<p><b>التكلفة:</b> كل vertex مرة وكل entry مرة: <code>Θ(n + |E|)</code> بالـlists، <code>Θ(n²)</code> بالـmatrix.</p>
<p><b>تختار وش؟</b> edges قليلة → lists. سؤال «هل u–v edge؟» → matrix بنظرة وحدة.</p>`,
ex:`A: B, C   B: A, D   C: A, D   D: B, C, E   E: D
(neighbors in alphabetical order)

BFS from A:  queue A | B C | D | E
  levels: A0, B1, C1, D2, E3
DFS from A:  push A, B, D, C  (C–A back edge → cycle A-B-D-C)
             pop C, push E, pop E, pop D, B, A
  push order: A B D C E
  pop  order: C E D B A`,
keys:['BFS = queue، DFS = stack.','Back edge = cycle.','lists: Θ(n + |E|)، matrix: Θ(n²).'],
terms:[['BFS','البحث بالعرض','مستوى مستوى باستخدام queue.'],['DFS','البحث بالعمق','لأبعد ما يمكن باستخدام stack.'],['Back edge','حافة خلفية','في DFS لـancestor، تكشف cycle.'],['Traversal','اجتياز','زيارة كل الـvertices.']],
quiz:[
{q:'BFS يستخدم…',o:['Queue','Stack','Heap','Matrix بس'],a:0,w:'أول داخل أول طالع، فيطلع مستوى بمستوى.'},
{q:'DFS بالـadjacency lists، الرتبة؟',o:['Θ(n + |E|)','Θ(n²)','Θ(|E|²)','Θ(n log n)'],a:0,w:'كل vertex مرة وكل عنصر بالقوائم مرة.'},
{q:'وش يعني back edge في DFS لـgraph غير موجّه؟',o:['فيه cycle','الـgraph مو متصل','ما فيه cycle','الـgraph موجّه'],a:0,w:'يرجع لـancestor غير الأب المباشر، فيقفل دائرة.'}],
v:[['Graph Traversals - BFS & DFS','en','pcKY4hjDrxk']]},

{id:23,tp:7,lec:'Lecture 23',t:'الترتيب الطوبولوجي وأي shortest path',en:'Topological Sort',
one:'ترتيب طوبولوجي: كل edge u → v يكون u قبل v. موجود في الـdag بس، وتطلعه بحذف الـsources أو بعكس pop order الـDFS.',
an:'زي جدول مواد بالمتطلبات: ما تاخذين Algorithms قبل Data Structures. الترتيب الطوبولوجي أي جدول يحترم كل المتطلبات، وممكن فيه أكثر من جدول صح.',
body:`<p><b>Topological order:</b> لكل edge <code>u → v</code>، <code>u</code> قبل <code>v</code>. كل <code>dag</code> (directed acyclic graph) له واحد على الأقل، وممكن أكثر. وما فيه غير الـdag.</p>
<p><b>طريقتين:</b></p>
<ul><li><b>Source removal:</b> احذف vertex ما يدخله شي (source) مع edges حقه، وكرر.</li>
<li><b>DFS:</b> اعكس ترتيب الـpop.</li></ul>
<p>الاثنين <code>Θ(n + |E|)</code> بالـlists.</p>
<p><b>لو فيه cycle:</b> يبقى vertices وما فيه source، أو يطلع back edge في DFS.</p>
<p><b>أي أداة لأقصر مسار؟</b> أقل عدد edges → <b>BFS</b> (ما يقرأ أوزان). أقل وزن من مصدر → <b>Dijkstra</b>. كل الأزواج → <b>Floyd</b>. اقري السؤال أول.</p>`,
ex:`C1 → C3, C2 → C3, C3 → C4, C3 → C5, C4 → C5
Source removal:
sources {C1, C2} → remove C1 → remove C2
→ C3 → C4 → C5
order: C1 C2 C3 C4 C5`,
keys:['dag بس.','Sources أو reverse pop order.','BFS: edges، Dijkstra: وزن، Floyd: كل زوج.'],
terms:[['Topological sort','ترتيب طوبولوجي','ترتيب يحترم اتجاه كل edge.'],['DAG','graph موجّه بلا دورات','directed acyclic graph.'],['Source','مصدر','vertex ما يدخله ولا edge.'],['In-degree','درجة الدخول','عدد الـedges الداخلة.']],
quiz:[
{q:'graph موجّه فيه cycle. كم ترتيب طوبولوجي له؟',o:['0','1','2','n!'],a:0,w:'الـcycle يخلي كل vertex فيه لازم يكون قبل نفسه، مستحيل.'},
{q:'تبي أقل عدد edges بين مدينتين بدون أوزان. وش تستخدمين؟',o:['BFS','Floyd','Dijkstra','Prim'],a:0,w:'BFS يعطي الـlevel = أقل عدد edges.'},
{q:'DFS pop order: C5 C4 C3 C1 C2. وش ترتيب طوبولوجي صح؟',o:['C2 C1 C3 C4 C5','C5 C4 C3 C1 C2','C1 C2 C5 C4 C3','C3 C1 C2 C4 C5'],a:0,w:'اعكس الـpop order.'}],
v:[]},

{id:24,tp:8,lec:'Lecture 24',t:'P و NP و NP-complete',en:'P, NP, NP-Complete',
one:'P: نلقى الجواب في polynomial time. NP: نتحقق من جواب مقترح في polynomial time. كل P داخل NP.',
an:'سودوكو: حلها صعب، بس لو أحد عطاك حل، تتأكدين منه بسرعة. هذا NP. الـreduction زي لو تقدرين تحولين أي سودوكو لمسألة ثانية، فالثانية «صعبة على الأقل مثل» السودوكو.',
body:`<p><b>الحين نحكم على المسألة مو الخوارزمية.</b></p>
<p><b>P</b>: decision problems نقدر نحلها في polynomial time. <b>NP</b>: نقدر <i>نتحقق</i> من جواب مقترح في polynomial time. <code>P ⊆ NP</code>. وNP <b>ما يعني</b> «not polynomial»، يعني <i>nondeterministic polynomial</i>.</p>
<p><b>Reduction من D1 إلى D2:</b> يحول كل مدخل لـD1 إلى مدخل لـD2، (1) في polynomial time، و(2) يحافظ على yes/no. لإثبات إن مسألة جديدة صعبة: اختزل <b>من</b> المسألة الصعبة المعروفة <b>إلى</b> الجديدة.</p>
<p><b>NP-hard:</b> كل مسألة في NP تختزل له. <b>NP-complete:</b> NP-hard <b>و</b> داخل NP.</p>
<p><b>TSP بصيغتين:</b> decision («فيه جولة ≤ B؟») NP-complete. optimization («وش أقصر جولة؟») NP-hard.</p>
<p>أمثلة NP-complete: Hamiltonian circuit، TSP (decision)، knapsack (decision)، partition، graph coloring، CNF-satisfiability (أول وحدة، Cook).</p>`,
ex:`Hamiltonian circuit ≤p TSP(decision):
Given G with n vertices, build complete graph:
  weight 1 if edge in G, 2 otherwise
G has Hamiltonian circuit  ⇔  tour of length ≤ n exists
→ TSP(decision) is NP-hard; in NP → NP-complete`,
keys:['P = تلقى، NP = تتحقق.','الاختزال من المعروف الصعب للجديد.','NP-complete = NP-hard + في NP.'],
terms:[['Decision problem','مسألة قرار','جوابها yes أو no.'],['Polynomial reduction','اختزال متعدد الحدود','تحويل مدخلات مع حفظ yes/no.'],['NP-hard','صعبة NP','كل NP تختزل لها.'],['NP-complete','كاملة NP','NP-hard وداخل NP.']],
quiz:[
{q:'وش معنى NP؟',o:['نتحقق من جواب مقترح في polynomial time','مو polynomial','ما لها حل','لازم exhaustive search'],a:0,w:'NP عن التحقق، وكل P داخلها.'},
{q:'لإثبات إن D2 صعبة، الاختزال يكون…',o:['من مسألة معروفة صعبة إلى D2','من D2 إلى مسألة سهلة','من D2 إلى نفسها','من P إلى D2'],a:0,w:'لو حلّيتي D2 بسرعة، بتحلين الصعبة بسرعة. فـD2 على الأقل بصعوبتها.'},
{q:'TSP بصيغة optimization («أقصر جولة») هي…',o:['NP-hard','في P','NP-complete','ما تنتمي لأي شي'],a:0,w:'مو decision problem فما تكون في NP، بس صعبة على الأقل مثل الـdecision.'}],
v:[['NP-Completeness Intro (Part 1)','ar','8D5GP4lV7CY'],['NP-Completeness Intro (Part 2)','ar','Z3kKVo4W38c'],['NP-Complete Proof (TSP)','ar','t3JJV7zhZEw']]},

{id:25,tp:8,lec:'Lecture 25',t:'Backtracking',en:'Backtracking',
one:'ابنِ شجرة الحلول الجزئية، وأول ما يبان إن node ما يوصل لحل (dead)، ارجع وجرّب الخيار الثاني.',
an:'زي حل متاهة بقلم رصاص: تمشين، ولما تسكر الطريق تمسحين لآخر مفترق وتجربين طريق ثاني. ما تكملين بطريق عارفة إنه مسكر.',
body:`<p><b>State-space tree:</b> كل node = الخيارات لين الحين، والـroot = ولا خيار. الـexhaustive search يبني الشجرة كاملة. الـbacktracking يبني بس اللي يستاهل.</p>
<p>في شجرة الـbacktracking، الـleaf إما حل أو <b>dead node</b> (nonpromising).</p>
<p><b>Dead node:</b> اختبار يثبت إن ما تحته شي ينفع. ارجع (backtrack) للأب وجرب الخيار الجاي. لو ما فيه، اطلع لفوق.</p>
<p><b>لو ما فيه حل:</b> البحث ينتهي عند الـroot وما باقي خيارات، والجواب no.</p>
<p><b>4 queens:</b> ملكة بكل صف، ما يتهاجمون (عمود أو قطر). وصلنا أول حل بـ26 محاولة بدال كل الاحتمالات.</p>
<p><b>Subset sum</b> (مرتبة تصاعدي، مجموع d): node ميت إذا <code>s + aᵢ₊₁ &gt; d</code> (أصغر عنصر جاي يتعدى) أو <code>s + Σ(الباقي) &lt; d</code> (حتى لو أخذت الكل ما توصل).</p>`,
ex:`4 queens (row → column):
Q1 col1 → Q2 col3 → Q3: no safe col → back
         Q2 col4 → Q3 col2 → Q4: none → back
                  Q3 none → back … back
Q1 col2 → Q2 col4 → Q3 col1 → Q4 col3 ✓
Solution: (2, 4, 1, 3)`,
keys:['Node = خيارات لين الحين.','Dead = اختبار يقول ما تحته حل.','بدون حل: ينتهي عند الـroot بـno.'],
terms:[['Backtracking','التراجع','بحث يقطع الفروع الميتة.'],['State-space tree','شجرة فضاء الحالات','كل node حل جزئي.'],['Promising node','node واعد','ممكن يوصل لحل.'],['Subset-sum','مجموع جزئي','subset مجموعه d بالضبط.']],
quiz:[
{q:'Subset sum: A = {3, 5, 6, 7}، d = 15. وأنتِ عند s = 8 بعد أخذ 3 و5، والجاي 6. هل الـnode ميت؟',o:['لا، 8 + 6 = 14 ≤ 15 و 8 + 6 + 7 ≥ 15','إيه، تعدى','إيه، ما يوصل','ما نقدر نعرف'],a:0,w:'الاختبارين ما انكسروا. وفعلًا <code>3 + 5 + 7 = 15</code> حل.'},
{q:'وش الفرق بين backtracking وexhaustive search؟',o:['Backtracking يقطع الفروع الميتة','ما فيه فرق','Exhaustive أسرع','Backtracking ما يستخدم شجرة'],a:0,w:'الـexhaustive يبني الشجرة كاملة.'},
{q:'لو ما فيه حل أبد، وين ينتهي الـbacktracking؟',o:['عند الـroot بدون خيارات، والجواب no','عند أول leaf','ما ينتهي','عند آخر node'],a:0,w:'يرجع لين الـroot ويخلص كل خياراته.'}],
v:[['NP-Completeness Intro (Part 1)','ar','8D5GP4lV7CY']]},
{id:26,tp:8,lec:'Lecture 26',t:'Branch and Bound',en:'Branch and Bound',
one:'لكل node نحسب <code>bound</code> (أعلى قيمة ممكن توصلها تحته)، ومن كل الـnodes المنتظرة نتفرع أول من اللي عندها أكبر bound، مو بالعمق. وأي node الـbound حقه مو أكبر من <code>best so far</code> ينقطع.',
an:'زي تجهيز شنطة سفر بوزن محدد: قبل ما تكملين ترتيب أي احتمال تسألين «حتى لو عبيت الباقي بأحسن شي، هل بيطلع أحسن من اللي عندي؟». إذا لا، ما تضيعين وقتك فيه. ودايم تكملين الاحتمال اللي يبشّر أكثر.',
body:`<p>في الـknapsack <b>كل selection يدخل في الوزن هو جواب</b>، بس نبي الأفضل. فالـnode يموت لسبب جديد: <b>ما يقدر يتفوق على أحسن جواب لقيناه لين الحين</b>.</p>
<ul><li><b>Best so far:</b> أكبر قيمة لقيناها في node يدخل في الوزن.</li>
<li><b>Bound:</b> رقم للـnode، مضمون إن ما فيه selection تحته قيمته أكبر منه. في مسألة «أكبر قيمة» الـbound لازم <b>ما يكون أقل</b> من أحسن قيمة حقيقية تحته. لو كان عالي، يكلف وقت بس. لو كان أقل، الجواب يطلع غلط.</li>
<li><b>Cut:</b> لو الـbound حق node <b>مو أكبر</b> من best so far، ما نبني شي تحته.</li></ul>
<h3>الـbound في الـknapsack</h3>
<p>رتّبي الأغراض حسب <code>rate = value ÷ weight</code> من الأكبر. بعدين:</p>
<p><code>bound = v + (W − w) × next rate</code></p>
<p>يعني نعبي كل المساحة الباقية بسعر أول غرض ما انحسم، كأنه ما يخلص. لو ما بقى أغراض: <code>bound = v</code>. ولو الوزن تعدى W: ما له bound، والـnode ميت.</p>
<h3>مين نبني بعده؟</h3>
<p>من كل الـnodes <b>المنتظرة</b> (انبنت بس ما انبنى تحتها شي) ناخذ <b>اللي عندها أكبر bound</b> ونبني ولديها: take و leave. هذا الفرق عن الـbacktracking اللي يمشي بالعمق (depth first).</p>
<h3>3 أسباب ينتهي فيها المسار</h3>
<ol><li>الـbound مو أكبر من best so far.</li><li>يكسر شرط، زي إن الوزن تعدى W.</li><li>كامل، ما بقى قرار، فنقارنه مع best so far.</li></ol>
<p><b>ملاحظة مهمة:</b> الـnode المنتظر ينقطع لما يجي دوره، مو لحظة ما ينبنى. ولو لقينا جواب حلو بدري، ينقطع أكثر.</p>
<h3>ضد الـbacktracking</h3>
<p>الاثنين يبنون <code>state-space tree</code> ويقطعون اللي ما يفيد. الـbacktracking يسأل «هل يقدر يكمل؟» ويمشي بالعمق، بدون bound ولا best so far. الـbranch and bound يسأل «هل يقدر يتفوق على الأفضل؟» ويختار أكبر bound. <b>ولا واحد منهم يغيّر الـworst case:</b> في بعض المدخلات ما ينقطع شي، فيبقى exponential.</p>`,
ex:`W = 10   (sorted by rate)
item 3: w 4, v 40, rate 10
item 1: w 7, v 42, rate 6
item 4: w 5, v 25, rate 5
item 2: w 3, v 12, rate 4

root      w 0, v 0   bound 0 + 10×10 = 100
1 take 3  w 4, v 40  bound 40 + 6×6 = 76
2 leave 3 w 0, v 0   bound 0 + 10×6 = 60
  expand 1 (76):
3 take 1  w 11  too heavy
4 leave 1 w 4, v 40  bound 40 + 6×5 = 70
  expand 4 (70):
5 take 4  w 9, v 65  bound 65 + 1×4 = 69   best = 65
6 leave 4 w 4, v 40  bound 40 + 6×4 = 64
  expand 5 (69):
7 take 2  w 12  too heavy
8 leave 2 w 9, v 65  no item left: 65  (complete)
  6 (64) and 2 (60) not above 65 → cut
Answer: items 3 and 4, value 65 (9 of 31 nodes)`,
keys:['<code>bound = v + (W − w) × next rate</code>، والأغراض مرتبة حسب الـrate.','الجاي = الـnode المنتظر اللي عنده أكبر bound، مو بالعمق.','ينتهي المسار: bound مو أكبر من best، أو يكسر شرط، أو كامل.','الـworst case يبقى exponential.'],
terms:[['Bound','الحد','رقم يضمن إن ما فيه جواب تحت الـnode أحسن منه.'],['Best so far','الأفضل لين الحين','أكبر قيمة لقيناها في node يدخل في الوزن.'],['Best-first','الأفضل أولًا','نتفرع من الـnode المنتظر صاحب أكبر bound.'],['Cut','قطع','ما نبني تحت node الـbound حقه مو أكبر من best.']],
quiz:[
{q:'W = 5، والأغراض: A (w 2, v 24)، B (w 3, v 12)، C (w 4, v 12). وش الـbound عند الـroot؟',o:['60','48','36','24'],a:0,w:'الـrates: 12، 4، 3. <code>0 + 5 × 12 = 60</code>.'},
{q:'نفس الشنطة: وش bound «take A»؟',o:['36','60','48','24'],a:0,w:'A انحسم، فالـnext rate حق B: <code>24 + (5 − 2) × 4 = 36</code>. الغلط الشائع إنك تحطين 12 بدال 4.'},
{q:'Best so far = 65، وعندنا nodes منتظرة bounds حقها 64 و 65 و 66. أي واحد نبني تحته؟',o:['66 بس','65 و 66','كلهم','ولا واحد'],a:0,w:'نقطع أي node الـbound حقه <b>مو أكبر</b> من 65. و65 مو أكبر من 65.'},
{q:'وش الفرق الأساسي في اختيار الـnode الجاي بين branch and bound والـbacktracking؟',o:['B&B ياخذ المنتظر صاحب أكبر bound، والـbacktracking يمشي بالعمق','B&B يمشي بالعمق، والـbacktracking بالعرض','ما فيه فرق','الـbacktracking ياخذ أكبر bound'],a:0,w:'هذا اللي نبهت عليه الدكتورة: من كل الـnodes المنتظرة نتفرع من أكبر bound.'}],
v:[]}
];

const EXTRA=[
{s:2,q:'أصح جواب لـ: <code>for i←1 to n: for j←1 to n: for k←1 to n: x←x+1</code>',o:['Θ(n³)','Θ(n²)','Θ(3n)','Θ(n log n)'],a:0,w:'ثلاث loops متداخلة: <code>n × n × n</code>.'},
{s:3,q:'<code>A(n) = A(n/5) + 4</code>، <code>A(1) = 0</code>، <code>n = 5ᵏ</code>. الجواب؟',o:['4 log₅ n','4n','n/5','5 log₄ n'],a:0,w:'<code>A(5ᵏ) = A(5ᵏ⁻ⁱ) + 4i</code>. عند <code>i = k</code>: <code>4k = 4 log₅ n</code>.'},
{s:3,q:'<code>M(n) = 2M(n−1) + 1</code>، <code>M(1) = 1</code>. وش <code>M(5)</code>؟',o:['31','32','16','25'],a:0,w:'<code>2⁵ − 1 = 31</code>.'},
{s:4,q:'Knapsack: <code>V(i−1, j) = 20</code>، <code>vᵢ = 15</code>، <code>wᵢ = 3</code>، <code>V(i−1, j−3) = 10</code>. وش <code>V(i, j)</code>؟',o:['25','20','35','15'],a:0,w:'<code>max(20, 15 + 10) = 25</code>.'},
{s:4,q:'Change-making عملات 1، 5، 6، 9 والمبلغ 11. أقل عدد؟',o:['2','3','4','1'],a:0,w:'<code>5 + 6</code>. الجشع: <code>9 + 1 + 1</code> = 3.'},
{s:5,q:'Dijkstra يطلع دايمًا نفس الـMST؟',o:['لا، يقلل المسافة من البداية مو مجموع الشجرة','إيه دايمًا','إيه لو الأوزان مختلفة','إيه لو الـgraph صغير'],a:0,w:'هدفين مختلفين. في المحاضرة من D: 14 ضد 11.'},
{s:5,q:'تبين المسافات بين كل الأزواج في graph بـ6 vertices. أي خوارزمية؟',o:['Floyd','BFS','Kruskal','Topological sort'],a:0,w:'All-pairs = Floyd، <code>Θ(n³)</code>.'},
{s:6,q:'مسألة A في NP وكل مسائل NP تختزل لها. A…',o:['NP-complete','في P أكيد','NP-hard بس مو في NP','ما لها حل'],a:0,w:'NP-hard + في NP = NP-complete.'},
{s:6,q:'Backtracking على n queens: node فيه ملكتين على نفس القطر. وش تسوين؟',o:['تعتبرينه dead وترجعين','تكملين','تشيلين كل الملكات','توقفين البحث'],a:0,w:'ما تحته حل، فـbacktrack.'}];
