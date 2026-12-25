const YT=id=>'https://youtu.be/'+id;
const TOPICS=[
{n:6,t:'الاستنتاج',en:'Inference'},
{n:7,t:'الـResolution والمنطق',en:'Resolution & First-Order Logic'},
{n:8,t:'التخطيط والتعلّم',en:'Planning & Learning'},
{n:9,t:'الروبوتات',en:'Robotics'},
{n:10,t:'عدم اليقين',en:'Uncertainty'},
{n:11,t:'الـOptimization',en:'Optimization'},
{n:12,t:'التعلّم الآلي',en:'Machine Learning'},
{n:13,t:'SVM والجيران',en:'SVM, KNN & Perceptron'},
{n:14,t:'KNN Regression والـK-means',en:'KNN & K-means'},
{n:15,lab:'NN',t:'الشبكات العصبية · المقالي',en:'Neural Networks'}];

const LESSONS=[
{id:1,tp:6,lec:'Lec 6',t:'قواعد الاستنتاج وتمثيل الجمل',en:'Inference Rules',v:[],
one:'<code>Inference Rules</code> = قواعد نطلع فيها معرفة جديدة من معرفة موجودة عندنا.',
an:'زي المحققة: عندها أدلة (اللي تعرفه)، وتطلع منها استنتاج جديد بدون ما تشوف الشي بعينها. القاعدة هي «الطريقة» اللي تطلع فيها الاستنتاج.',
body:`<p><b>المطلوب في الاختبار من هذا الشابتر:</b> سلايد 6 (التعريف)، وإنك تعرفين تمثلين جملة إنجليزي بالرموز، وقانون التوزيع (سلايد 14). باقي القوانين قالت ما راح تنسأل.</p>
<p>تعريف سلايد 6: <code>Derive new knowledge from existing knowledge based on some rules.</code><br>يعني: نشتق (نطلع) معرفة جديدة من معرفة موجودة، باستخدام قواعد.</p>
<h3>الرموز اللي لازم تعرفينها</h3>
<ul><li><code>∧</code> = <b>and</b> (و)</li><li><code>∨</code> = <b>or</b> (أو)</li><li><code>¬</code> = <b>not</b> (مو / عكس)</li><li><code>→</code> = <b>if … then</b> (إذا … فـ)</li><li><code>↔</code> = <b>if and only if</b> (إذا وفقط إذا)</li></ul>
<h3>كيف تمثلين جملة؟</h3>
<p>حطي حرف لكل جملة بسيطة، وبعدين بدّلي الكلمات بالرموز. مثال الدكتورة نفسها (سلايد 9): <code>Harry passed the test or Harry didn't pass the test, and it is not true that Harry didn't pass the test</code>.<br>لو <code>H</code> = Harry passed the test:<br><code>(H ∨ ¬H) ∧ ¬(¬H)</code><br>الدكتورة قالت: تجيب جملة مثل هذي وتسألك أي خيار يمثلها، وتحلينها لو تعرفين علامة and و or والنفي.</p>
<h3>★ قانون التوزيع (سلايد 14): معك</h3><p>الدكتورة قالت: القانون الوحيد اللي معك هو <b>Distributive</b>:</p><p><code>α ∧ (β ∨ γ)</code> ← <code>(α ∧ β) ∨ (α ∧ γ)</code><br><code>α ∨ (β ∧ γ)</code> ← <code>(α ∨ β) ∧ (α ∨ γ)</code></p><h3>باقي القواعد في السلايدات 7 إلى 13 (للفهم، ما تنسأل)</h3>
<ul><li><b>Modus Ponens</b>: <code>α → β</code> و <code>α</code> ← <code>β</code></li><li><b>And Elimination</b>: <code>α ∧ β</code> ← <code>α</code></li><li><b>Double Negation Elimination</b>: <code>¬(¬α)</code> ← <code>α</code></li><li><b>Implication Elimination</b>: <code>α → β</code> ← <code>¬α ∨ β</code></li><li><b>Biconditional Elimination</b>: <code>α ↔ β</code> ← <code>(α → β) ∧ (β → α)</code></li><li><b>De Morgan</b>: <code>¬(α ∧ β)</code> ← <code>¬α ∨ ¬β</code>، و <code>¬(α ∨ β)</code> ← <code>¬α ∧ ¬β</code></li></ul>`,
ex:`الجملة: Harry passed the test or Ron passed the test,
and it is not true that Harry passed the test.

H = Harry passed the test
R = Ron passed the test

(H ∨ R) ∧ ¬H`,
keys:['تعريف سلايد 6: <code>Derive new knowledge from existing knowledge based on some rules</code>.','<code>∧</code> and، <code>∨</code> or، <code>¬</code> not. و«It is not true that X» = <code>¬X</code>.','قانون التوزيع (سلايد 14) معك، وباقي القوانين ما تنسأل.'],
terms:[['Inference','استنتاج','نطلع معلومة جديدة من معلومات نعرفها.'],['Inference Rules','قواعد الاستنتاج','قواعد نشتق فيها معرفة جديدة من معرفة موجودة.'],['Knowledge Base (KB)','قاعدة المعرفة','كل الجمل اللي الوكيل يعرف إنها صحيحة.'],['Conjunction ∧','و (and)','الجملة صحيحة لو الطرفين صح.'],['Disjunction ∨','أو (or)','الجملة صحيحة لو واحد على الأقل صح.'],['Negation ¬','النفي (not)','يعكس قيمة الجملة.']],
quiz:[
{q:'وش تعريف <code>Inference Rules</code> في سلايد 6؟',o:['اشتقاق معرفة جديدة من معرفة موجودة باستخدام قواعد','جدول فيه كل القيم الممكنة','طريقة نحذف فيها الجمل الغلط','تخزين المعرفة في قاعدة بيانات'],a:0,w:'بالحرف: <code>Derive new knowledge from existing knowledge based on some rules</code>.'},
{q:'A = «It is raining». وش يمثل «It is not raining»؟',o:['<code>¬A</code>','<code>A ∧ ¬A</code>','<code>A ∨ ¬A</code>','<code>A → A</code>'],a:0,w:'النفي رمزه <code>¬</code>.'},
{q:'وش يساوي <code>α ∧ (β ∨ γ)</code> حسب قانون التوزيع؟',o:['<code>(α ∧ β) ∨ (α ∧ γ)</code>','<code>(α ∨ β) ∧ (α ∨ γ)</code>','<code>¬α ∨ (β ∧ γ)</code>','<code>(α ∧ β) ∧ γ</code>'],a:0,w:'سلايد 14: الـ∧ تتوزع على الـ∨. وهذا القانون الوحيد اللي معك.'}]},

{id:2,tp:7,lec:'Lec 7',t:'الـResolution والـCNF',en:'Resolution & CNF',v:[],
one:'<code>Resolution</code> = لو عندك <code>P ∨ Q</code> و <code>¬P</code>، يطيح الـP ويبقى <code>Q</code>.',
an:'صديقتك قالت: «يا رون في القاعة، يا هيرمايني في المكتبة». بعدين عرفتي إن رون مو في القاعة. أكيد هيرمايني في المكتبة. شطبتي الاحتمال الغلط وبقى الثاني.',
body:`<p><b>ملاحظة الدكتورة:</b> شابتر 7 «نفس تحديد المحاضرة»، وفيه أشياء كثيرة محذوفة والتركيز على سلايدات قليلة. ارجعي لتحديد المحاضرة عند البنات.</p>
<h3>إثبات النظريات كمسألة بحث (سلايد 4)</h3>
<ul><li><b>Initial state</b>: قاعدة المعرفة اللي نبدأ فيها</li><li><b>Actions</b>: قواعد الاستنتاج</li><li><b>Transition model</b>: قاعدة المعرفة الجديدة بعد الاستنتاج</li><li><b>Goal test</b>: نتأكد من الجملة اللي نبي نثبتها</li><li><b>Path cost</b>: عدد الخطوات في الإثبات</li></ul>
<h3>Resolution</h3>
<p><code>P ∨ Q</code> و <code>¬P ∨ R</code> ← <code>Q ∨ R</code>. الحرف اللي جاء موجب في جملة وسالب في الثانية يطيح، والباقي ينضم.</p>
<h3>Clause و CNF</h3>
<ul><li><b>Clause</b>: <code>a disjunction of literals</code>، يعني حروف بينها «أو». مثل <code>P ∨ Q ∨ R</code>.</li><li><b>CNF</b> (<code>Conjunctive Normal Form</code>): <code>a conjunction of clauses</code>، يعني clauses بينها «و». مثل <code>(A ∨ B ∨ C) ∧ (D ∨ ¬E)</code>.</li></ul>
<h3>التحويل لـ CNF بالترتيب</h3>
<ol><li>شيلي الـ<code>↔</code>: <code>α ↔ β</code> ← <code>(α → β) ∧ (β → α)</code></li><li>شيلي الـ<code>→</code>: <code>α → β</code> ← <code>¬α ∨ β</code></li><li>دخّلي النفي للداخل بـ De Morgan</li><li>وزّعي الـ<code>∨</code> بالـ Distributive law</li></ol>
<h3>Inference by Resolution</h3>
<p>عشان نعرف هل <code>KB ⊨ α</code>: نضيف <code>¬α</code> لقاعدة المعرفة ونحولها CNF، ونطبق Resolution. لو طلع لنا <b>empty clause</b> <code>()</code> (يعني تناقض = False)، يبقى <code>KB ⊨ α</code>. لو ما قدرنا نضيف clauses جديدة، ما فيه استلزام. هذا إثبات بالتناقض.</p>`,
ex:`حوّلي (P ∨ Q) → R إلى CNF:
1. (P ∨ Q) → R
2. ¬(P ∨ Q) ∨ R          eliminate implication
3. (¬P ∧ ¬Q) ∨ R         De Morgan's Law
4. (¬P ∨ R) ∧ (¬Q ∨ R)   distributive law

هل (A ∨ B) ∧ (¬B ∨ C) ∧ (¬C) تستلزم A؟
نضيف ¬A:  (A∨B) (¬B∨C) (¬C) (¬A)
(¬B∨C) مع (¬C)  → ¬B
(A∨B)  مع (¬B)  → A
(A)    مع (¬A)  → ()  تناقض ← KB ⊨ A`,
keys:['Clause = literals بينها <code>∨</code>. CNF = clauses بينها <code>∧</code>.','ترتيب CNF: ↔ ثم → ثم De Morgan ثم التوزيع.','لو طلع <code>()</code> = تناقض = <code>KB ⊨ α</code>.'],
terms:[['Resolution','الحل / الدمج','قاعدة تشطب حرف موجود موجب في جملة وسالب في جملة ثانية.'],['Clause','عبارة','literals بينها «أو».'],['Literal','حرف منطقي','رمز أو نفيه، مثل P أو ¬P.'],['CNF','الصيغة العادية الوصلية','clauses بينها «و».'],['Empty clause','العبارة الفاضية','نتيجة تناقض، تساوي False.']],
quiz:[
{q:'<code>P ∨ Q</code> و <code>¬P ∨ R</code>. وش يطلع بالـResolution؟',o:['<code>Q ∨ R</code>','<code>P ∨ R</code>','<code>Q ∧ R</code>','<code>¬Q ∨ ¬R</code>'],a:0,w:'الـP موجب في وحدة وسالب في الثانية فيطيح، والباقي ينضم بـ«أو».'},
{q:'أي وحدة من هذي <b>CNF</b>؟',o:['<code>(A ∨ B) ∧ (¬C ∨ D)</code>','<code>(A ∧ B) ∨ C</code>','<code>A → B</code>','<code>¬(A ∨ B)</code>'],a:0,w:'CNF = clauses (فيها ∨ بس) مربوطة بـ ∧.'},
{s:2,q:'صح ولا خطأ: لو وصلنا للـempty clause معناها <code>KB</code> ما تستلزم <code>α</code>.',o:['خطأ','صح'],a:0,w:'العكس: الـempty clause تناقض، يعني <code>KB ⊨ α</code>.'}]},

{id:3,tp:7,lec:'Lec 7',t:'المنطق من الدرجة الأولى',en:'First-Order Logic',v:[],
one:'<code>First-Order Logic</code> يخلينا نتكلم عن <b>أشياء</b> وعلاقاتها، مو بس جمل كاملة.',
an:'في المنطق العادي كل جملة حرف: «حمد في البيت» = R. بس لو عندك 100 شخص و100 بيت، بتحتاجين 10,000 حرف! FOL يقول: خلينا نسمّي الأشخاص والبيوت، ونكتب العلاقة مرة وحدة: <code>BelongsTo(x, y)</code>.',
body:`<h3>نوعين رموز</h3>
<ul><li><b>Constant Symbol</b>: أسماء الأشياء: <code>Hamad</code>، <code>Villa</code>، <code>Palace</code>، <code>Salem</code>، <code>Nasser</code></li><li><b>Predicate Symbol</b>: صفة أو علاقة: <code>House</code>، <code>Person</code>، <code>BelongsTo</code></li></ul>
<h3>أمثلة السلايد</h3>
<ul><li><code>Person(Hamad)</code>: حمد شخص</li><li><code>House(Villa)</code>: الفيلا بيت</li><li><code>¬House(Salem)</code>: سالم مو بيت</li><li><code>BelongsTo(Nasser, Palace)</code>: ناصر ينتمي للقصر</li></ul>
<h3>المكمّمات (Quantifiers)</h3>
<ul><li><b>Universal</b> <code>∀</code> = «لكل»: <code>∀x. BelongsTo(x, Villa) → ¬BelongsTo(x, Palace)</code> = أي أحد في الفيلا مو في القصر.</li><li><b>Existential</b> <code>∃</code> = «يوجد»: <code>∃x. House(x) ∧ BelongsTo(Salem, x)</code> = سالم ينتمي لبيت ما.</li><li>مع بعض: <code>∀x. Person(x) → (∃y. House(y) ∧ BelongsTo(x, y))</code> = كل شخص ينتمي لبيت.</li></ul>`,
ex:`«كل شخص ينتمي لبيت»
∀x. Person(x) → (∃y. House(y) ∧ BelongsTo(x, y))

اقرئيها: لكل x، إذا x شخص،
فيوجد y بحيث y بيت و x ينتمي لـ y.`,
keys:['<code>∀</code> = لكل (Universal)، <code>∃</code> = يوجد (Existential).','Constant = اسم شي، Predicate = صفة أو علاقة.','مع <code>∀</code> غالبًا <code>→</code>، ومع <code>∃</code> غالبًا <code>∧</code>.'],
terms:[['First-Order Logic','منطق الدرجة الأولى','منطق فيه أشياء وعلاقات ومكمّمات.'],['Constant Symbol','رمز ثابت','اسم شي محدد مثل Hamad.'],['Predicate Symbol','رمز علاقة','صفة أو علاقة ترجع صح أو خطأ.'],['Universal Quantification ∀','التكميم الكلي','الجملة صحيحة لكل الأشياء.'],['Existential Quantification ∃','التكميم الوجودي','يوجد شي واحد على الأقل يحقق الجملة.']],
quiz:[
{q:'«Salem belongs to a house». أي تمثيل صح؟',o:['<code>∃x. House(x) ∧ BelongsTo(Salem, x)</code>','<code>∀x. House(x) ∧ BelongsTo(Salem, x)</code>','<code>House(Salem)</code>','<code>∀x. BelongsTo(x, Salem)</code>'],a:0,w:'«بيت ما» = يوجد، يعني <code>∃</code>.'},
{q:'في <code>BelongsTo(Nasser, Palace)</code>، وش هو <code>BelongsTo</code>؟',o:['Predicate symbol','Constant symbol','Quantifier','Clause'],a:0,w:'علاقة بين شيئين = Predicate.'},
{s:2,q:'صح ولا خطأ: الرمز <code>∀</code> معناه «يوجد».',o:['خطأ','صح'],a:0,w:'<code>∀</code> = لكل. «يوجد» = <code>∃</code>.'}]},

{id:4,tp:8,lec:'Lec 8',t:'التخطيط ولغته',en:'Planning',v:[],
one:'<code>Planning</code> = سلسلة أفعال توصلك للهدف.',
an:'تبين تسافرين جدة: تحجزين، تجهزين الشنطة، تروحين المطار. كل خطوة لها شرط قبلها (لازم تحجزين قبل ما تركبين) ونتيجة بعدها. هذا بالضبط التخطيط.',
body:`<p><b>ملاحظة الدكتورة:</b> شابتر 8 تقريبًا كامل معك: كل خاصية وتعريفها تحتها. <b>الأمثلة محذوفة</b>. وممكن تعطيك التعريف وتسألك وش المصطلح.</p>
<p><b>Planning</b>: <code>A sequence of actions that will achieve a goal</code>. الوكلاء اللي يخططون: <code>search-based problem-solving agent</code> و <code>logical planning agent</code>.</p>
<p><b>Classical planning environments</b>: بيئات <code>fully observable</code> و <code>deterministic</code> و <code>finite</code> و <code>static</code> و <code>discrete</code>.</p>
<h3>لغة مسائل التخطيط: 3 تمثيلات</h3>
<ul><li><b>Representation of States</b>: نقسم العالم لشروط منطقية، والحالة = <code>a conjunction of positive literals</code>.</li><li><b>Representation of Goals</b>: الهدف = <code>a partially specified state</code>، يتمثل كـ <code>conjunction of positive ground literals</code>.</li><li><b>Representation of Actions</b>: الفعل يتحدد بـ <code>preconditions</code> (لازم تتحقق قبل) و <code>effects</code> (اللي يصير بعد).</li></ul>
<h3>STRIPS و PDDL</h3>
<ul><li><b>STRIPS</b> = <code>Stanford Research Institute Problem Solver</code>: مخطط آلي سوّاه Richard Fikes و Nils Nilsson سنة 1971.</li><li><b>PDDL</b> = <code>Planning Domain Definition Language</code>: صيغة موحدة جمعت طرق التخطيط.</li></ul>
<h3>Planning Graph</h3>
<p>سلسلة مستويات <code>levels</code> كل واحد يقابل خطوة زمنية، والمستوى 0 هو الحالة الابتدائية. يشتغل بس مع <code>propositional planning problems</code> (بدون متغيرات).</p>
<h3>طرق التخطيط</h3>
<ul><li><b>Sensorless (Conformant) Planning</b>: الخطة لازم توصل للهدف في كل الظروف، مهما كانت الحالة الابتدائية أو نتايج الأفعال.</li><li><b>Conditional (Contingency) Planning</b>: يخطط أول وبعدين ينفّذ، ويحط <code>sensing actions</code> يعرف منها أي جزء ينفّذ.</li><li><b>Execution monitoring and Replanning</b>: يراقب التنفيذ، وإذا صار شي غلط يعيد التخطيط.</li><li><b>Continuous planning</b>: مخطط يستمر طول العمر، ويتعامل مع المفاجآت حتى وهو في نص بناء الخطة.</li></ul>`,
ex:`تعرفين المصطلح من التعريف؟
«الخطة لازم تنجح في كل الظروف»        → Sensorless (Conformant)
«يحط أفعال فحص عشان يختار وش ينفذ»   → Conditional (Contingency)
«يراقب، ولو صار غلط يعيد التخطيط»     → Execution monitoring & Replanning
«يستمر طول العمر ويتحمل المفاجآت»     → Continuous planning`,
keys:['Action = <code>preconditions</code> + <code>effects</code>.','Goal = <code>partially specified state</code>.','Planning graph: مستوى 0 = الحالة الابتدائية، وبدون متغيرات.'],
terms:[['Planning','التخطيط','سلسلة أفعال توصل للهدف.'],['Precondition','شرط مسبق','لازم يتحقق قبل تنفيذ الفعل.'],['Effect','أثر','اللي يصير بعد الفعل.'],['STRIPS','مخطط ستانفورد','مخطط آلي 1971 (Fikes و Nilsson).'],['PDDL','لغة تعريف مجال التخطيط','صيغة موحدة لكتابة مسائل التخطيط.'],['Conformant planning','تخطيط بدون حساسات','خطة تنجح في كل الظروف.'],['Contingency planning','تخطيط شرطي','خطة فيها أفعال فحص.'],['Replanning','إعادة التخطيط','لما يصير شي غلط أثناء التنفيذ.']],
quiz:[
{s:3,q:'«الوكيل يراقب تنفيذ الخطة، ولو صار شي غلط يعيد التخطيط». وش المصطلح؟',o:['Execution monitoring and Replanning','Sensorless planning','Continuous planning','STRIPS'],a:0,w:'المراقبة + إعادة التخطيط لما يصير غلط.'},
{q:'الفعل في التخطيط يتحدد بـ…',o:['Preconditions و Effects','States و Goals','Levels و Time steps','Sensors و Actuators'],a:0,w:'شرط قبل التنفيذ، وأثر بعده.'},
{s:2,q:'صح ولا خطأ: الـPlanning graph يشتغل مع مسائل فيها متغيرات.',o:['خطأ','صح'],a:0,w:'يشتغل بس مع <code>propositional</code> (بدون متغيرات).'}]},

{id:5,tp:8,lec:'Lec 8',t:'الوكيل اللي يتعلّم',en:'Learning Agents',v:[],
one:'الوكيل يتعلّم لما يستخدم اللي يحسّه <b>مو بس عشان يتصرف، بل عشان يتحسن في المستقبل</b>.',
an:'طالبة تحل اختبارات تجريبية: «المصحّحة» (Critic) تقول لها وين غلطت، و«عقلها» (Learning element) يعدّل طريقتها، و«يدها» (Performance element) تحل، و«المعلمة» (Problem generator) تعطيها أسئلة جديدة تكتشف فيها أشياء.',
body:`<p><b>Learning</b>: <code>Agent can improve their behavior through diligent study of their own experiences.</code></p>
<ul><li>التعلّم ضروري للبيئات المجهولة، لما المصمم ما يعرف كل شي (<code>omniscience</code> = معرفة كل شي).</li><li>ومفيد كطريقة بناء: نعرّض الوكيل للواقع بدل ما نكتب كل شي له.</li></ul>
<h3>المكونات الأربعة للوكيل المتعلّم</h3>
<ul><li><b>Learning Element</b>: مسؤول عن <b>التحسين</b>.</li><li><b>Performance Element</b>: يختار الفعل الخارجي (وش يسوي).</li><li><b>Critic</b>: يقول للـLearning element كيف أداء الوكيل، بمعيار ثابت (<code>Performance Standard</code> برا الوكيل).</li><li><b>Problem Generator</b>: يقترح أفعال توصل لتجارب <b>جديدة ومفيدة</b>.</li></ul>
<h3>أنواع التعلّم</h3>
<ul><li><b>Supervised</b>: يتعلّم أثر أفعاله من توجيه. مثال: سائق تاكسي والمدرب يصرخ «Brake».</li><li><b>Unsupervised</b>: يتعلّم أنماط من المدخلات بدون مخرجات محددة. ما يقدر يعرف وش يسوي لأنه ما عنده معلومة عن الفعل الصح.</li><li><b>Reinforcement</b>: يتعلّم من مكافأة أو عقاب. مثال: الشطرنج، الـreinforcement توصل بس في نهاية اللعبة.</li><li><b>Inductive learning</b>: يستخدم حقائق محددة عشان يطلع مبدأ عام.</li></ul>`,
ex:`طابقي المكوّن بوظيفته:
Learning Element   → يحسّن
Performance Element → يختار الفعل
Critic             → يقيّم الأداء بمعيار ثابت
Problem Generator  → يقترح تجارب جديدة`,
keys:['4 مكونات: Learning، Performance، Critic، Problem Generator.','Critic يستخدم <code>performance standard</code> ثابت برا الوكيل.','Reinforcement: الشطرنج، المكافأة في آخر اللعبة.'],
terms:[['Learning Element','عنصر التعلّم','مسؤول عن التحسينات.'],['Performance Element','عنصر الأداء','يختار الأفعال الخارجية.'],['Critic','الناقد','يقول كيف أداء الوكيل بمعيار ثابت.'],['Problem Generator','مولّد المسائل','يقترح أفعال لتجارب جديدة ومفيدة.'],['Reinforcement Learning','التعلّم بالتعزيز','يتعلّم من المكافأة والعقاب.'],['Inductive Learning','التعلّم الاستقرائي','من حقائق محددة لمبدأ عام.']],
quiz:[
{s:3,q:'أي مكوّن يقترح أفعال توصل لتجارب جديدة ومفيدة؟',o:['Problem Generator','Critic','Performance Element','Learning Element'],a:0,w:'<code>responsible for suggesting actions that will lead to new and informative experiences</code>.'},
{q:'لاعب شطرنج ما يعرف إذا لعبه زين إلا لما تخلص اللعبة. أي نوع تعلّم؟',o:['Reinforcement','Supervised','Unsupervised','Inductive'],a:0,w:'مثال السلايد: المكافأة توصل بس في النهاية.'},
{s:2,q:'صح ولا خطأ: الـCritic يحدد الفعل اللي الوكيل يسويه.',o:['خطأ','صح'],a:0,w:'اللي يختار الفعل هو Performance Element. الـCritic يقيّم.'}]},

{id:6,tp:9,lec:'Lec 9',t:'وش هو الروبوت؟',en:'What Is a Robot',v:[],
one:'الروبوت = وكيل <b>مادي</b> يحسّ (<code>senses</code>)، ويفكر (<code>thinks</code>)، ويتصرف (<code>acts</code>).',
an:'تخيلي مكنسة روبوت: حساساتها تشوف الجدار (تحس)، معالجها يقرر يلف (يفكر)، وعجلاتها تتحرك (تتصرف). العجلات هي الـEffectors.',
body:`<p><b>ملاحظة الدكتورة:</b> شابتر 9 كامل معك (ما عدا سلايد 17)، ويجي تعريفات وتعدادات وصح وخطأ.</p>
<h3>تعريفات الروبوت</h3>
<ul><li>وكلاء ماديين يسوون مهام بالتعامل مع العالم الفيزيائي.</li><li>عندهم <b>Effectors</b> (أرجل، عجلات، مفاصل، ماسكات) وظيفتها وحدة: <code>to assert physical forces on the environment</code>.</li><li>وعندهم <b>Sensors</b> يحسون فيها البيئة (كاميرات، ليزر، <code>gyroscopes</code> و <code>accelerometers</code> لقياس حركة الروبوت نفسه).</li><li><code>A reprogrammable, multifunctional manipulator designed to move material, parts, tools or specialized devices through variable programmed motions</code>.</li><li><code>A computer controlled device that combines the technology of digital computers with the technology of servo control of articulated chains</code>.</li></ul>
<h3>الخصائص الأساسية (Essential Characteristics)</h3>
<ul><li><b>Mobility</b>: عنده نوع من الحركة.</li><li><b>Programmability</b>: يتبرمج لمهام كثيرة، وبعدها يشتغل تلقائي.</li><li><b>Sensors</b>: تحس البيئة وتعطي feedback.</li><li><b>Mechanical capability</b>: يأثر على البيئة، مو بس جهاز حسابات.</li><li><b>Flexibility</b>: يشتغل ببرامج كثيرة وبطرق مختلفة.</li></ul>
<p><b>اللي يسويه الروبوت:</b> <code>Sensing</code> و <code>Acting</code> و <code>Thinking</code>.</p>
<h3>أنواع الروبوت</h3>
<ul><li><b>Industrial Robot</b>: يتحكم فيه تلقائي، قابل لإعادة البرمجة، متعدد الأغراض، يتبرمج في 3 محاور أو أكثر. مثل التصنيع. غالبًا ثابت: ذراع وماسكة على سطح ثابت.</li><li><b>Mobile Robot</b>: يقدر يتحرك في بيئته. في الصناعة والعسكرية والأمن، ومنتجات استهلاكية مثل المكنسة.</li><li><b>Hybrid Robot</b>: كائن <code>cybernetic</code> فيه عناصر إلكترونية وبيولوجية (خلايا عصبية فئران موصولة بشريحة).</li></ul>`,
ex:`عدّدي الخصائص الأساسية (5):
1. Mobility
2. Programmability
3. Sensors
4. Mechanical capability
5. Flexibility

أنواع الروبوت (3): Industrial، Mobile، Hybrid`,
keys:['Effectors وظيفتها: <code>assert physical forces on the environment</code>.','5 خصائص: Mobility، Programmability، Sensors، Mechanical capability، Flexibility.','3 أنواع: Industrial (ثابت غالبًا)، Mobile (يتحرك)، Hybrid (إلكتروني + بيولوجي).'],
terms:[['Robot','روبوت','وكيل مادي يحس ويفكر ويتصرف.'],['Effectors','المؤثرات','أرجل وعجلات ومفاصل تطبق قوة على البيئة.'],['Sensors','الحساسات','يحس فيها الروبوت بيئته.'],['Mobility','الحركة','عنده نوع من القدرة على الحركة.'],['Programmability','قابلية البرمجة','يتبرمج لمهام كثيرة ويشتغل تلقائي.'],['Hybrid Robot','روبوت هجين','فيه عناصر إلكترونية وبيولوجية.']],
quiz:[
{q:'وش وظيفة الـEffectors؟',o:['تطبق قوة فيزيائية على البيئة','تحس البيئة','تخزن البرنامج','ترسل أوامر للحساسات'],a:0,w:'<code>Effectors have a single purpose: to assert physical forces on the environment</code>.'},
{s:3,q:'روبوت فيه خلايا عصبية فئران موصولة بشريحة كمبيوتر. وش نوعه؟',o:['Hybrid Robot','Industrial Robot','Mobile Robot','Custodian Robot'],a:0,w:'إلكتروني + بيولوجي = Hybrid.'},
{s:2,q:'صح ولا خطأ: الروبوت الصناعي غالبًا ثابت (ذراع وماسكة على سطح ثابت).',o:['صح','خطأ'],a:0,w:'<code>Industrial robots are usually more-or-less stationary</code>.'}]},

{id:7,tp:9,lec:'Lec 9',t:'الحساسات والحركة والمعمارية',en:'Sensors, Motion & Architecture',v:[],
one:'<b>Active sensor</b> يرسل طاقة ويستقبل ارتدادها، و<b>Passive sensor</b> يلتقط إشارات موجودة أصلًا.',
an:'الكاميرا مثل عيونك: تشوف الضوء اللي موجود (Passive). الـSonar مثل الخفاش: يصرخ ويسمع الصدى (Active).',
body:`<ul><li><b>Actuator</b>: <code>a control line that communicates a command to effectors</code> (خط تحكم يوصل الأمر للـEffectors).</li><li><b>Sensors</b>: <code>the perceptual interface between robots and their environment</code>.</li><li><b>Passive Sensors</b>: تلتقط إشارات من مصادر ثانية. مثل الكاميرات.</li><li><b>Active Sensors</b>: تعطي معلومات أكثر. ترسل طاقة وترجع لها. مثل Sonar.</li></ul>
<p><b>أنواع الحساسات (6):</b> Sonar، Tactile، Imaging، Proprioceptive، Force، Torque.</p>
<p><b>Effectors</b>: الوسيلة اللي الروبوت يتحرك فيها ويغير شكل جسمه.</p>
<p><b>Robotic Perception</b>: العملية اللي الروبوت يحوّل فيها قراءات الحساسات لتمثيل داخلي للبيئة. صعبة لأن الحساسات فيها تشويش (<code>noisy</code>) والبيئة <code>partially observable</code> وما تتوقع وغالبًا متغيرة.</p>
<p><b>خصائص التمثيل الجيد (Robotic Properties):</b> فيه معلومات كافية للقرار الصح، مرتب بحيث يتحدث بكفاءة، وطبيعي (متغيراته تقابل متغيرات حقيقية في العالم).</p>
<h3>أنواع الحركة (Types of Motion)</h3>
<ul><li><b>Point to Point</b>: يوصّل الروبوت أو طرفه لمكان محدد.</li><li><b>Compliant motion</b>: يتحرك وهو ملامس لعائق.</li><li><b>Configuration Space</b>: طريقة تمثيل مسألة الحركة.</li><li><b>Path Planning</b>: يلقى مسار من configuration لثانية.</li></ul>
<h3>المعمارية</h3>
<p><b>سلايد 17 (Robotic Software Architecture) محذوف.</b></p>
<ul><li><b>Hybrid architectures</b>: تجمع بين reactive و deliberate.</li><li><b>Subsumption architecture</b>: إطار لبناء reactive controllers من <code>finite state machines</code>.</li><li><b>Three-layer architecture</b>: Reactive (تحكم منخفض، قراراته بالـmilliseconds)، Executive، Deliberate (حلول عامة بالتخطيط، قراراته بالدقايق، يستخدم models).</li></ul>
<h3>لغات برمجة الروبوت (تعداد بس)</h3>
<p>Lisp، Prolog، GRL، C، RAPS، GOLOG، CES، ALISP، Python. الدكتورة قالت ما تحتاجين تحفظين معنى الاختصارات، بس تعرفين إنها لغات روبوت.</p>`,
ex:`Three-layer architecture:
Deliberate  ← تخطيط، دقايق، models
Executive   ← الوسط
Reactive    ← تحكم منخفض، milliseconds`,
keys:['Passive = كاميرا، Active = Sonar.','Reactive = milliseconds، Deliberate = دقايق + تخطيط.','Subsumption = من <code>finite state machines</code>.'],
terms:[['Actuator','المشغّل','خط تحكم يوصل الأمر للـEffectors.'],['Passive Sensor','حساس سلبي','يلتقط إشارات موجودة مثل الكاميرا.'],['Active Sensor','حساس نشط','يرسل طاقة ويستقبل ارتدادها مثل Sonar.'],['Robotic Perception','الإدراك','تحويل قراءات الحساسات لتمثيل داخلي.'],['Compliant motion','حركة ملامسة','حركة وهو ملامس لعائق.'],['Subsumption architecture','معمارية الاحتواء','reactive controllers من finite state machines.']],
quiz:[
{q:'أي حساس يرسل طاقة للبيئة ويستقبل انعكاسها؟',o:['Active (مثل Sonar)','Passive (مثل الكاميرا)','Proprioceptive','Actuator'],a:0,w:'Active sensors ترسل طاقة وترجع لها.'},
{q:'أي طبقة قراراتها بالدقايق وتستخدم التخطيط؟',o:['Deliberate layer','Reactive layer','Executive layer','Subsumption'],a:0,w:'Deliberate: <code>order of minutes</code> و planning.'},
{s:2,q:'صح ولا خطأ: الإدراك صعب لأن الحساسات فيها تشويش والبيئة partially observable.',o:['صح','خطأ'],a:0,w:'هذا نص السلايد.'}]},

{id:8,tp:9,lec:'Lec 9',t:'تطبيقات الروبوت',en:'Application Domains',v:[],
one:'الروبوتات تشتغل وين الشغل صعب أو خطير أو يحتاج دقة عالية.',
an:'فكري: وين الإنسان يتعب أو يتعرض للخطر أو يغلط؟ هناك تلقين روبوت: المصانع، الفضاء، المواد المشعة، العمليات الجراحية.',
body:`<ul><li><b>Industry and Agriculture</b>: خطوط التجميع: تجميع، تركيب قطع، نقل مواد، لحام، دهان. صار أرخص من العامل البشري.</li><li><b>Transportation</b>: هليكوبتر ذاتية توصل لأماكن صعبة، كراسي متحركة ذاتية، ناقلات حاويات.</li><li><b>Robotic cars</b>: مثل BOSS و STANLEY: قيادة أأمن وتريحنا من الانتباه للطريق.</li><li><b>Healthcare</b>: مساعدة الجراحين (دماغ، عيون، قلب)، تبديل الورك، مساعدين لكبار السن.</li><li><b>Space Robotics</b>: الاستكشاف يحتاج ذكاء بشري بس مو جسم بشري.</li><li><b>Hazardous Environments</b>: تصنيع مكونات متفجرة وتفكيك أسلحة مشعة أو سامة.</li><li><b>Virtual reality</b>: محاكيات للتدريب، وفيها <code>haptic interface</code> تخليك تحسين البيئة الافتراضية.</li><li><b>Highways</b> و <b>Medical Robots</b> (جراحة دقيقة، <code>Laparoscopic surgery</code> بروبوت صغير من فتحة صغيرة).</li><li><b>Personal care</b> للأشخاص ذوي الإعاقة، <b>Entertainment</b>، <b>Custodian robot</b> (تنظيف الحمامات العامة)، <b>Robot attendant at gas station</b>.</li></ul>
<p><b>القائمة المختصرة في آخر سلايد:</b> Industry and agriculture، Transportation، Hazardous environments، Exploration، Health care، Personal services، Entertainment، Human augmentation.</p>`,
ex:`طابقي:
تعبئة البنزين بدون نزول          → Robot attendant at gas station
تنظيف الحمامات العامة            → Custodian robot
تحس البيئة الافتراضية             → Haptic interface (Virtual reality)
تفكيك أسلحة مشعة                 → Hazardous environments`,
keys:['BOSS و STANLEY = Robotic cars.','Haptic interface = تحسين البيئة الافتراضية وتأثرين عليها.','Custodian = تنظيف، Gas station attendant = تعبئة بنزين.'],
terms:[['Haptic interface','واجهة لمسية','تخلي المستخدم يحس البيئة الافتراضية ويأثر عليها.'],['Custodian robot','روبوت تنظيف','ينظف الأماكن العامة.'],['Laparoscopic surgery','جراحة بالمنظار','روبوت صغير يدخل من فتحة صغيرة.'],['Hazardous environments','بيئات خطرة','مثل المواد المشعة والمتفجرات.']],
quiz:[
{q:'BOSS و STANLEY أمثلة على…',o:['Robotic cars','Space robotics','Custodian robots','Medical robots'],a:0,w:'سلايد Robotic cars.'},
{s:3,q:'الجزء في الواقع الافتراضي اللي يخليك تحسين البيئة وتأثرين عليها؟',o:['Haptic interface','Actuator','Sonar','Effector'],a:0,w:'<code>haptic interface</code>.'},
{s:2,q:'صح ولا خطأ: استكشاف الفضاء يحتاج ذكاء بشري بس ما يحتاج وجود جسم بشري.',o:['صح','خطأ'],a:0,w:'نص سلايد Space Robotics.'}]},

{id:9,tp:10,lec:'Lec 10',t:'الاحتمالات',en:'Probability',v:[],
one:'الاحتمال رقم بين 0 و 1، ومجموع احتمالات كل العوالم الممكنة = 1.',
an:'نرد عادي: كل وجه احتماله <code>1/6</code>، ومجموعهم 1. لو رميتي نردين، فيه 36 نتيجة، و6 منها مجموعها 7.',
body:`<p>المعرفة اللي تطلع بالاستنتاج مو دايمًا مؤكدة، فنحتاج نتعامل مع <b>Uncertainty</b>.</p>
<ul><li><code>0 ≤ P(ω) ≤ 1</code></li><li><code>∑ P(ω) = 1</code> لكل <code>ω ∈ Ω</code></li><li>نردين: <code>P(sum to 12) = 1/36</code>، <code>P(sum to 7) = 6/36 = 1/6</code></li></ul>
<h3>أنواع الاحتمال</h3>
<ul><li><b>Unconditional probability</b>: <code>Degree of belief in a proposition in the absence of any other evidence</code> (بدون أي دليل).</li><li><b>Conditional probability</b>: <code>Degree of belief in a proposition given some evidence that has already been revealed</code>. نكتبها <code>P(a | b)</code> = احتمال a بشرط b. القانون: <code>P(a | b) = P(a ∧ b) / P(b)</code>.</li></ul>
<h3>Random variable و Distribution</h3>
<ul><li><b>Random variable</b>: متغير له مجموعة قيم ممكنة. مثل Weather {sun, cloud, rain, wind, snow}.</li><li><b>Probability distribution</b>: احتمال كل قيمة: <code>P(Flight) = ⟨0.6, 0.3, 0.1⟩</code>.</li><li><b>Independence</b>: وقوع حدث ما يأثر على احتمال الثاني: <code>P(a ∧ b) = P(a) P(b)</code>.</li></ul>
<h3>قواعد</h3>
<ul><li><b>Negation</b>: <code>P(¬a) = 1 − P(a)</code></li><li><b>Inclusion-Exclusion</b>: <code>P(a ∨ b) = P(a) + P(b) − P(a ∧ b)</code></li></ul>`,
ex:`P(a ∧ b) = 0.2 ،  P(b) = 0.5
P(a | b) = 0.2 / 0.5 = 0.4

P(a) = 0.3
P(¬a) = 1 − 0.3 = 0.7

P(a)=0.5 ، P(b)=0.4 ، P(a ∧ b)=0.2
P(a ∨ b) = 0.5 + 0.4 − 0.2 = 0.7`,
keys:['<code>P(a | b) = P(a ∧ b) / P(b)</code>.','Independence: <code>P(a ∧ b) = P(a)P(b)</code>.','Unconditional = بدون دليل، Conditional = مع دليل.'],
terms:[['Unconditional probability','احتمال غير مشروط','درجة الاعتقاد بدون أي دليل.'],['Conditional probability','احتمال مشروط','درجة الاعتقاد بعد ما ظهر دليل.'],['Random variable','متغير عشوائي','متغير له مجموعة قيم ممكنة.'],['Probability distribution','توزيع احتمالي','احتمال كل قيمة للمتغير.'],['Independence','استقلال','حدث ما يأثر على احتمال الثاني.']],
quiz:[
{q:'<code>P(a ∧ b) = 0.3</code> و <code>P(b) = 0.6</code>. كم <code>P(a | b)</code>؟',o:['0.5','0.18','0.9','0.3'],a:0,w:'<code>0.3 / 0.6 = 0.5</code>.'},
{s:3,q:'«درجة الاعتقاد في جملة بدون أي دليل ثاني». وش المصطلح؟',o:['Unconditional probability','Conditional probability','Independence','Distribution'],a:0,w:'<code>in the absence of any other evidence</code>.'},
{s:2,q:'صح ولا خطأ: احتمال مجموع نردين = 7 هو <code>1/6</code>.',o:['صح','خطأ'],a:0,w:'6 من 36 = <code>1/6</code>.'}]},

{id:10,tp:10,lec:'Lec 10',t:'قاعدة Bayes وسلاسل Markov',en:'Bayes\' Rule & Markov',v:[],
one:'<code>Bayes</code> يقلب الاحتمال: من «السبب ← الأثر» نحسب «الأثر ← السبب».',
an:'تعرفين إن أغلب الأيام الممطرة تبدأ غائمة. Bayes يخليك تجاوبين العكس: لو الصبح غائم، كم احتمال تمطر العصر؟',
body:`<h3>Bayes' Rule</h3>
<p><code>P(b | a) = P(b) P(a | b) / P(a)</code></p>
<p>جا من: <code>P(a ∧ b) = P(b) P(a|b) = P(a) P(b|a)</code>.</p>
<p><b>الفكرة:</b> نعرف <code>P(visible effect | unknown cause)</code>، فنحسب <code>P(unknown cause | visible effect)</code>.</p>
<h3>Uncertainty over Time</h3>
<ul><li><code>Xt</code>: الطقس في الوقت t.</li><li><b>Markov assumption</b>: الحالة الحالية تعتمد بس على عدد محدد ثابت من الحالات السابقة.</li><li><b>Markov chain</b>: سلسلة متغيرات عشوائية كل واحد يتبع Markov assumption.</li><li><b>Hidden Markov Model</b>: نموذج فيه حالات مخفية (<code>hidden state</code>) تطلع منها مشاهدات (<code>observation</code>). مثال: مكان الروبوت مخفي، وبيانات حساسه هي المشاهدة.</li><li><b>Sensor Markov assumption</b>: المشاهدة تعتمد بس على الحالة اللي تقابلها.</li></ul>`,
ex:`مثال السلايد:
80% من العصاري الممطرة تبدأ بصبح غائم  → P(clouds | rain) = 0.8
40% من الأيام صبحها غائم              → P(clouds) = 0.4
10% من الأيام عصرها ممطر              → P(rain) = 0.1

P(rain | clouds) = P(rain) P(clouds | rain) / P(clouds)
                 = 0.1 × 0.8 / 0.4
                 = 0.2`,
keys:['<code>P(b|a) = P(b) P(a|b) / P(a)</code>.','Markov: الحاضر يعتمد على عدد محدد من الماضي.','HMM: حالة مخفية + مشاهدة.'],
terms:[["Bayes' Rule",'قاعدة بايز','تقلب الاحتمال المشروط.'],['Markov assumption','افتراض ماركوف','الحالة الحالية تعتمد على عدد محدد من الحالات السابقة.'],['Markov chain','سلسلة ماركوف','سلسلة متغيرات تتبع افتراض ماركوف.'],['Hidden Markov Model','نموذج ماركوف المخفي','حالات مخفية تطلع منها مشاهدات.'],['Sensor Markov assumption','افتراض ماركوف للحساس','المشاهدة تعتمد بس على حالتها.']],
quiz:[
{q:'<code>P(clouds|rain)=0.8</code>، <code>P(rain)=0.1</code>، <code>P(clouds)=0.4</code>. كم <code>P(rain|clouds)</code>؟',o:['0.2','0.32','0.08','0.5'],a:0,w:'<code>0.1 × 0.8 / 0.4 = 0.2</code>.'},
{s:3,q:'«نموذج ماركوف لنظام فيه حالات مخفية تطلع منها أحداث مشاهدة». وش هو؟',o:['Hidden Markov Model','Markov chain','Bayes rule','Random variable'],a:0,w:'Hidden states + observed events.'},
{s:2,q:'صح ولا خطأ: في Markov assumption الحالة الحالية تعتمد على كل الحالات السابقة.',o:['خطأ','صح'],a:0,w:'تعتمد على <b>عدد محدد ثابت</b> من الحالات السابقة.'}]},

{id:11,tp:11,lec:'Lec 11',t:'Local Search و Hill Climbing',en:'Local Search & Hill Climbing',v:[],
one:'<code>Local Search</code> يمسك حالة وحدة ويتنقل لجيرانها، بدون ما يحفظ المسار.',
an:'تمشين في الضباب على جبل وتبين القمة: ما تشوفين إلا الخطوة اللي جنبك. كل مرة تطلعين للأعلى. المشكلة: ممكن توصلين تلّة صغيرة وتحسبينها القمة.',
body:`<p><b>محذوف حسب الدكتورة:</b> سلايدات 5، 8، 9، 11، 14، 15، 21، 22. والرسمات ما راح تنطلب.</p>
<ul><li><b>Optimization</b> (سلايد 3): <code>The process of choosing the best option from a set of options</code>.</li><li><b>Local Search</b> (سلايد 4): <code>Search algorithms that maintain a single node and searches by moving to a neighboring node</code>.</li></ul>
<p><b>سلايد 7 (تعداد بس):</b> أنواع النقاط: <code>Global minimum</code>، <code>Global maximum</code>، <code>Local minimum</code>، <code>Local maximum</code>.</p>
<p><b>سلايد 10:</b> يبحث من حالة لجارتها بدون ما يحفظ المسار ولا الحالات اللي زارها، فيستهلك ذاكرة قليلة مقارنة بـ A* و DFS و BFS و greedy.</p>
<h3>State-space landscape (سلايد 12 و 13)</h3>
<ul><li>كل نقطة لها ارتفاع حسب <code>objective function</code>.</li><li>لو الارتفاع = objective function: نبي <b>global maximum</b>، والعملية اسمها <b>hill climbing</b>.</li><li>لو الارتفاع = cost: نبي أوطى وادي <b>global minimum</b>، والعملية اسمها <b>gradient descent</b>.</li></ul>
<h3>Hill climbing (سلايد 16 و 17)</h3>
<ul><li>اسمه أحيانًا <b>greedy local search</b> لأنه ما يفكر أبعد من الجيران.</li><li>يعلق بسبب: <b>local maxima</b> (قمة أعلى من الجيران بس أوطى من الـglobal) و <b>plateaus</b> (منطقة مسطحة، مثل <code>shoulder</code>).</li><li>لأنه ما ينزل أبدًا، يعلق في local maxima. حل: <b>random walk</b> (مثلًا 100 خطوة)، بس مو فعّال.</li></ul>`,
ex:`القيم:  3  5  8  6  4  9  12  10
             ↑           ↑
     local maximum   global maximum

لو بدأتي عند 5 → تطلعين لـ 8 → جيرانه أقل → تعلقين!
8 = local maximum ، 12 = global maximum`,
keys:['Optimization = اختيار الأفضل من مجموعة خيارات.','Maximum = hill climbing، Minimum = gradient descent.','Hill climbing يعلق في local maxima و plateaus.'],
terms:[['Optimization','الأمثلية','اختيار أفضل خيار من مجموعة خيارات.'],['Local Search','البحث المحلي','يمسك node وحدة ويتنقل لجيرانها.'],['Objective function','دالة الهدف','تحدد ارتفاع كل حالة.'],['Local maximum','قمة محلية','أعلى من الجيران بس أوطى من الـglobal.'],['Plateau','هضبة','منطقة مسطحة في الـlandscape.'],['Gradient descent','الانحدار','البحث عن الـglobal minimum.']],
quiz:[
{q:'لو الارتفاع يمثل <b>cost</b>، وش نبي نلقى؟',o:['Global minimum (gradient descent)','Global maximum (hill climbing)','Local maximum','Plateau'],a:0,w:'التكلفة نبيها أقل شي = أوطى وادي.'},
{q:'ليش Hill climbing اسمه greedy local search؟',o:['لأنه ما يفكر أبعد من الجيران','لأنه يحفظ كل المسار','لأنه ينزل للأوطى دايمًا','لأنه يجرب كل الحالات'],a:0,w:'نص سلايد 16.'},
{s:2,q:'صح ولا خطأ: Local search يستهلك ذاكرة أكثر من BFS لأنه يحفظ المسار.',o:['خطأ','صح'],a:0,w:'ما يحفظ المسار، فذاكرته قليلة.'}]},

{id:12,tp:11,lec:'Lec 11',t:'Simulated Annealing والخوارزميات الجينية',en:'Simulated Annealing & Genetic Algorithms',v:[],
one:'<code>Simulated Annealing</code> يختار حركة <b>عشوائية</b>، ويقبل حتى الحركة الأسوأ أحيانًا عشان ما يعلق.',
an:'الحدّاد يسخّن الحديد حيل وبعدين يبرده شوي شوي. كذا الخوارزمية: في البداية «حارة» وتقبل حركات سيئة كثير، ومع الوقت «تبرد» وتصير أدق.',
body:`<p><b>سلايد 21 و 22 محذوفة.</b></p>
<h3>Simulated Annealing (سلايد 18 و 19)</h3>
<ul><li><b>Annealing</b>: تسخين المعدن والزجاج لحرارة عالية وبعدين تبريدها بالتدريج.</li><li>الفكرة مثل hill climbing، بس بدل ما يختار <b>أفضل</b> حركة، يختار حركة <b>عشوائية</b>.</li><li>لو الحركة تحسّن: تنقبل.</li><li>لو ما تحسّن: تنقبل باحتمال أقل.</li><li><code>ΔE</code> = الفرق بين الجار والحالة الحالية (سالب أو موجب).</li></ul>
<h3>Genetic algorithms (سلايد 20)</h3>
<ul><li>طريقة مستوحاة من الأحياء (<code>Biological inspired approach</code>).</li><li>كل حالة تتشفّر في <b>chromosome</b> (سلسلة أرقام حقيقية).</li></ul>`,
ex:`Hill climbing:        يختار أفضل جار ← يعلق في local max
Simulated annealing:  يختار جار عشوائي
   أحسن؟  ← يقبله
   أسوأ؟  ← يقبله باحتمال أقل (عشان يطلع من الـlocal max)`,
keys:['Annealing = تسخين ثم تبريد تدريجي.','يختار حركة عشوائية، والأسوأ تنقبل باحتمال أقل.','Genetic: كل حالة = chromosome.'],
terms:[['Simulated Annealing','التلدين المحاكى','يختار حركة عشوائية ويقبل الأسوأ أحيانًا.'],['ΔE','فرق الطاقة','الفرق بين الجار والحالة الحالية.'],['Genetic algorithm','خوارزمية جينية','طريقة مستوحاة من الأحياء.'],['Chromosome','كروموسوم','تشفير الحالة كسلسلة أرقام.']],
quiz:[
{q:'وش الفرق بين Simulated annealing و Hill climbing؟',o:['يختار حركة عشوائية بدل أفضل حركة','يحفظ كل المسار','ما يقبل أي حركة أسوأ أبدًا','يستخدم chromosomes'],a:0,w:'<code>instead of picking the best move, it picks a random move</code>.'},
{s:2,q:'صح ولا خطأ: في Simulated annealing الحركة اللي ما تحسّن ممكن تنقبل باحتمال أقل.',o:['صح','خطأ'],a:0,w:'هذا اللي يخليه يطلع من الـlocal maxima.'},
{s:3,q:'في الخوارزميات الجينية، كل حالة تتشفّر في…',o:['Chromosome','Neuron','Clause','Plateau'],a:0,w:'<code>Each state is encoded into a chromosome</code>.'}]},

{id:13,tp:12,lec:'Lec 12',t:'التعلّم الآلي وأنواعه',en:'Machine Learning',v:[],
one:'الوكيل يتعلّم لو <b>تحسّن أداؤه</b> بعد ما يشاهد العالم، ولو كان كمبيوتر نسميه <code>Machine Learning</code>.',
an:'مثل ما تتعلمين تعرفين خط صديقاتك: ما أحد كتب لك «قاعدة» لكل خط، بس من كثر ما شفتي أوراقهم صرتي تعرفينها.',
body:`<p><b>ملاحظة الدكتورة:</b> شابتر 12 أغلبه محذوف (الرسمات والمكرر، مثل سلايد 8 و 9 و 10). المطلوب السلايدات اللي حددتها في محاضرة 12، ارجعي لتحديدها.</p>
<ul><li><b>Learning</b>: <code>An agent is learning if it improves its performance after making observations about the world.</code></li><li><b>Machine learning</b>: الكمبيوتر يشاهد بيانات، يبني <code>model</code>، ويستخدمه كـ <code>hypothesis</code> عن العالم.</li><li><b>Arthur Samuel 1959</b>: <code>Field of study that gives computer the ability to learn without being explicitly programmed</code>.</li><li><b>Tom Mitchell 1998</b>: البرنامج يتعلّم من تجربة <b>E</b> بالنسبة لمهمة <b>T</b> ومقياس أداء <b>P</b>، لو أداؤه في T (مقاس بـ P) يتحسن مع E.</li></ul>
<h3>أنواع التعلّم</h3>
<ul><li><b>Supervised</b>: يشوف أزواج input-output ويتعلّم دالة توصل من المدخل للمخرج. نعطيه <code>training set</code>: <code>(x1,y1),…,(xn,yn)</code> حيث <code>y = f(x)</code>، والهدف يلقى دالة <code>h</code> اسمها <b>hypothesis</b>.</li><li><b>Unsupervised</b>: يتعلّم أنماط بدون feedback، مثل <b>clustering</b>.</li><li><b>Reinforcement</b>: يتعلّم من مكافآت وعقوبات.</li></ul>
<h3>Classification ولا Regression؟</h3>
<ul><li><b>Classification</b>: المخرج فئة (spam ولا لا؟ ورم خبيث ولا لا؟). أمثلة: التعرف على الوجه، الحروف، الكلام، Biometrics.</li><li><b>Regression</b>: المخرج رقم مستمر (سعر بيت، كم قطعة بتنباع).</li></ul>
<p>استخدامات Supervised: التنبؤ، استخراج المعرفة، الضغط، <code>Outlier detection</code> (مثل الاحتيال).</p>
<p><b>Unsupervised</b>: بدون labels، يتعلّم «وش يصير عادةً». Clustering = تجميع المتشابه. أمثلة: Google News، الشبكات الاجتماعية، <code>Customer segmentation</code>، ضغط الصور، Bioinformatics.</p>`,
ex:`سلايد 14:
تبين تتنبأين كم قطعة بتنباع في 6 شهور → Regression (رقم)
تبين تعرفين الإيميل spam ولا لا         → Classification (فئة)`,
keys:['Samuel 1959: يتعلّم بدون برمجة صريحة.','Mitchell 1998: E و T و P.','Classification = فئة، Regression = رقم.'],
terms:[['Machine Learning','التعلّم الآلي','الكمبيوتر يبني model من البيانات.'],['Hypothesis','فرضية','الدالة h اللي نبي نتعلمها.'],['Training set','مجموعة التدريب','أزواج input-output.'],['Classification','تصنيف','المخرج فئة.'],['Regression','انحدار','المخرج رقم مستمر.'],['Clustering','تجميع','تجميع العناصر المتشابهة بدون labels.']],
quiz:[
{q:'تبين تتنبأين بسعر بيت من مساحته. وش نوع المسألة؟',o:['Regression','Classification','Clustering','Reinforcement'],a:0,w:'المخرج رقم مستمر.'},
{q:'في تعريف Tom Mitchell، وش يرمز له <b>P</b>؟',o:['Performance measure','Program','Probability','Prediction'],a:0,w:'Experience E، Task T، Performance measure P.'},
{s:2,q:'صح ولا خطأ: Unsupervised learning يحتاج labels لكل البيانات.',o:['خطأ','صح'],a:0,w:'<code>No labels is given</code>.'}]},

{id:14,tp:12,lec:'Lec 12',t:'Decision Trees',en:'Decision Trees',v:[],
one:'<code>Decision Tree</code> يمثّل دالة تاخذ قيم attributes وتطلع قرار واحد.',
an:'لعبة «20 سؤال»: كل سؤال يقسم الاحتمالات. اللعيبة الشاطرة تبدأ بالسؤال اللي يقسم أكثر شي. نفس الشي الشجرة: تبدأ بأهم attribute.',
body:`<p><b>انتبهي:</b> الدكتورة قالت شابتر 12 أغلبه محذوف. ارجعي لتحديد محاضرة 12 تعرفين أي سلايدات الـDecision Tree داخلة.</p>
<ul><li><b>Decision Tree</b>: <code>a representation of a function that maps a vector of attribute values to a single output value</code>.</li><li><b>Boolean Classification</b>: المخرج positive أو negative.</li><li>يتبع <b>divide and conquer</b>: يختبر أهم attribute أول، وبعدين يحل المسائل الأصغر.</li><li><b>أهم attribute</b>: اللي يفرق أكثر شي في تصنيف الأمثلة.</li></ul>
<h3>بعد ما نختبر attribute</h3>
<ul><li>الباقي كله positive أو كله negative: خلصنا.</li><li>خليط: نختار الـattribute المهم اللي بعده.</li><li>ما بقى أمثلة: الحالة ما انشافت.</li><li>ما بقى attributes بس فيه positive و negative: فيه <b>noise</b> في البيانات.</li></ul>
<h3>Information Gain و Overfitting</h3>
<ul><li>نختار الـattribute بالـ<b>information gain</b> المعرّف بـ <b>Shannon entropy</b>.</li><li>كل ما زادت البيانات كان النموذج أفضل.</li><li><b>Overfitting</b> يزيد مع كثرة الـattributes، ويقل مع كثرة أمثلة التدريب.</li><li><b>Pruning</b>: نشيل العقد اللي الـinformation gain حقها قليل، من الأوراق للأعلى.</li></ul>`,
ex:`Dataset المطعم: 12 مثال فقط
لكن الاحتمالات الممكنة: 2^6 × 3^2 × 4^2 = 9216
(6 attributes نعم/لا، 2 بثلاث قيم، 2 بأربع قيم)`,
keys:['أهم attribute أول (divide and conquer).','ما بقى attributes وفيه خليط = noise.','Pruning يشيل العقد قليلة الـinformation gain.'],
terms:[['Decision Tree','شجرة القرار','دالة من قيم attributes لقرار واحد.'],['Attribute','خاصية','عمود في البيانات مثل Patrons.'],['Information Gain','كسب المعلومات','مقياس أهمية الـattribute.'],['Entropy','الإنتروبيا','مقياس عدم اليقين في البيانات.'],['Overfitting','الإفراط في التعلّم','النموذج يحفظ التدريب وما يعمّم.'],['Pruning','التقليم','شيل العقد قليلة الفائدة.']],
quiz:[
{q:'خلصت الـattributes وباقي أمثلة positive و negative مع بعض. وش معناها؟',o:['فيه noise في البيانات','الحالة ما انشافت','خلصنا التصنيف','لازم نضيف attribute جديد'],a:0,w:'نص سلايد 28.'},
{q:'Overfitting يصير أكثر احتمالًا لما…',o:['تزيد الـattributes','تزيد أمثلة التدريب','نسوي pruning','نقلل العقد'],a:0,w:'يزيد مع الـattributes ويقل مع البيانات.'},
{s:3,q:'شيل العقد اللي information gain حقها قليل اسمه…',o:['Pruning','Clustering','Entropy','Regression'],a:0,w:'Pruning.'}]},

{id:15,tp:13,lec:'Lec 13',t:'SVM والـNearest Neighbor',en:'SVM & K-Nearest Neighbor',v:[],
one:'<code>SVM</code> يفصل الفئات بخط يخلي <b>أكبر هامش (margin)</b> ممكن.',
an:'شارع بين حيّين: تبين ترسمين الشارع أعرض ما يمكن عشان ما يختلط بيت من الحي الأول مع الثاني. البيوت اللي على حافة الشارع هي الـsupport vectors.',
body:`<p><b>من تسجيل الدكتورة (2/12):</b> خططت على سلايد 6 (عدة خطوط ممكنة، والخط الأفضل مع الهامش)، وحطت ✓ على سلايد 8 (تعريف Margin).</p>
<ul><li><b>Support Vector Machine</b>: <code>a machine learning algorithm that uses kernel to separate two or more classes with the maximum margin</code>.</li><li>يُستخدم في <code>classification</code> و <code>regression</code> و <code>outliers detection</code>.</li><li><b>Margin</b>: <code>the width of the area from the line to all support vectors of each class</code>. <b>الهدف: نكبّر الـmargin</b>.</li><li>لو البيانات ما تنفصل بخط مستقيم (دائرة داخل دائرة)، الـ<b>kernel</b> ينقلها لبُعد أعلى وتنفصل بمستوى.</li></ul>
<p><b>مميزات SVM (سلايد 9):</b> فعّال مع <code>high dimensional data</code>، يستخدم جزء من التدريب (الـsupport vectors)، و <code>memory efficient</code>.</p>
<h3>Nearest-neighbor</h3>
<ul><li><b>Nearest-neighbor classification</b>: يصنّف النقطة حسب <b>أقرب نقطة</b> لها.</li><li><b>K-Nearest-neighbor</b>: يصنّف حسب <b>الفئة الأكثر</b> بين أقرب <code>k</code> نقاط.</li><li>هل K = 2؟ ممكن يصير تعادل، فغالبًا نختار k فردي.</li><li>العيب: ياخذ وقت لما K كبير.</li></ul>`,
ex:`النقطة السوداء، أقرب 5 نقاط:
أحمر، أحمر، أزرق، أحمر، أزرق
k = 1 → أقرب وحدة أحمر → أحمر
k = 5 → 3 أحمر و 2 أزرق → أحمر`,
keys:['SVM = kernel + أكبر margin.','Margin = العرض من الخط لكل الـsupport vectors.','KNN = الفئة الأكثر بين أقرب k.'],
terms:[['Support Vector Machine','آلة المتجهات الداعمة','تفصل الفئات بأكبر هامش.'],['Margin','الهامش','العرض من الخط للـsupport vectors.'],['Support vectors','المتجهات الداعمة','النقاط الأقرب للخط من كل فئة.'],['Kernel','النواة','تنقل البيانات لبُعد أعلى.'],['K-Nearest Neighbor','أقرب k جيران','الفئة الأكثر بين أقرب k نقاط.']],
quiz:[
{q:'وش هدف SVM؟',o:['تكبير الـmargin','تصغير الـmargin','تجميع النقاط بدون labels','حساب المتوسط'],a:0,w:'<code>The goal is to maximize the margin</code>.'},
{q:'k = 3، وأقرب 3 نقاط: أزرق، أحمر، أزرق. وش الفئة؟',o:['أزرق','أحمر','تعادل','ما نقدر نحدد'],a:0,w:'الأكثر بين الـ3 = أزرق.'},
{s:2,q:'صح ولا خطأ: SVM يستخدم كل بيانات التدريب في الـdecision function.',o:['خطأ','صح'],a:0,w:'يستخدم subset: الـsupport vectors بس.'}]},

{id:16,tp:13,lec:'Lec 13',t:'تعلّم الـPerceptron',en:'Perceptron Learning',v:[],
one:'الـPerceptron يقرر بـ <code>w0 + w1x1 + w2x2 ≥ 0</code>، ويعدّل أوزانه لما يغلط.',
an:'ميزان فيه أوزان: كل مدخل له وزن. لو الكفة طلعت فوق الصفر = Sunny. لو غلط، تحركين الأوزان شوي باتجاه الجواب الصح.',
body:`<ul><li><b>Perceptron Learning</b>: <code>Sunny if w0+w1x1+w2x2 >= 0</code>، و <code>No Sunny otherwise</code>. نحسبها بالـ<code>dot product w · x</code>.</li><li><b>Perceptron Learning rule</b>: لكل نقطة <code>(x, y)</code> نحدّث كل وزن: <code>wi = wi + α(y − hw(x)) × xi</code> حيث <code>hw(x) = w · x</code>.</li><li><code>α</code> = سرعة التعلّم. لو الجواب صح <code>y − hw(x) = 0</code> فما يتغير شي.</li></ul>
<h3>Activation function</h3>
<ul><li><b>Hard threshold</b>: يا 0 يا 1 (قفزة).</li><li><b>Soft threshold</b> (Logistic function): منحنى ناعم <code>f(x) = L / (1 + e^(−k(x−x0)))</code>، يعطي درجة ثقة بدل قرار حاد.</li></ul>`,
ex:`w = (w0, w1, w2) = (−1, 1, 1)، النقطة x1=0.3 ، x2=0.4
w0 + w1x1 + w2x2 = −1 + 0.3 + 0.4 = −0.3 < 0 → No Sunny

لو الصح Sunny (y=1) و hw(x)=0 و α=0.5:
w1 = 1 + 0.5 × (1 − 0) × 0.3 = 1.15`,
keys:['القرار: <code>w · x ≥ 0</code>.','التحديث: <code>wi = wi + α(y − hw(x)) × xi</code>.','Hard = قفزة 0/1، Soft = Logistic.'],
terms:[['Perceptron','بيرسبترون','وحدة تقرر بمجموع موزون.'],['Weight','وزن','قوة تأثير كل مدخل.'],['Learning rate α','معدل التعلّم','حجم التعديل كل مرة.'],['Hard threshold','عتبة حادة','المخرج 0 أو 1.'],['Logistic function','الدالة اللوجستية','عتبة ناعمة.']],
quiz:[
{q:'لو الـPerceptron جاوب صح (<code>y = hw(x)</code>)، وش يصير للأوزان؟',o:['ما تتغير','تزيد دايمًا','تصير صفر','تنقلب إشارتها'],a:0,w:'<code>y − hw(x) = 0</code> فالتعديل صفر.'},
{q:'الـLogistic function نوع…',o:['Soft threshold','Hard threshold','Kernel','Margin'],a:0,w:'سلايد 24.'},
{s:2,q:'صح ولا خطأ: الـPerceptron يقرر Sunny لو <code>w0+w1x1+w2x2 ≥ 0</code>.',o:['صح','خطأ'],a:0,w:'نص سلايد 19.'}]},

{id:17,tp:14,lec:'Lec 14',t:'KNN Regression والـK-means',en:'KNN Regression & K-means',v:[],
one:'<code>KNN regression</code> يتنبأ برقم من <b>متوسط</b> أقرب k نقاط، و<code>K-means</code> يجمّع البيانات في k مجموعات.',
an:'KNN regression: تبين تقدّرين سعر شقة؟ شوفي أقرب 3 شقق لها وخذي متوسط أسعارها. K-means: توزعين طالبات على k طاولات، وكل مرة تنقلين الطاولة لوسط بناتها.',
body:`<h3>K-Nearest-neighbor regression</h3>
<p><code>Algorithm that predict continuous value for a new data point based on the closest data points</code>.</p>
<ol><li>احسبي المسافة بين النقطة الجديدة وكل نقاط التدريب (<code>Euclidean</code> أو <code>Manhattan</code>).</li><li>اختاري أقرب K.</li><li>احسبي متوسط قيمهم وعطيه للنقطة الجديدة.</li></ol>
<h3>Unsupervised و Clustering</h3>
<ul><li><b>Unsupervised Learning</b>: بيانات بدون feedback، نتعلّم أنماط.</li><li><b>Clustering</b>: <code>Organizing a set of objects into groups in such a way that similar objects tend to be in the same group</code>.</li><li><b>تطبيقات:</b> Genetic research، Image segmentation، Market research، Medical imaging، Social network analysis.</li></ul>
<h3>خطوات K-means</h3>
<ol><li>حطي k مراكز عشوائي.</li><li>كل نقطة تروح لأقرب مركز.</li><li>حركي كل مركز لمتوسط نقاطه.</li><li>كرري 2 و 3.</li><li>لما ما يتغير شي، خلص.</li></ol>`,
ex:`KNN regression، k = 3، نبي وزن شخص عمره 30:
أقرب 3: أوزانهم 60، 70، 80
التنبؤ = (60 + 70 + 80) / 3 = 70`,
keys:['KNN regression = <b>متوسط</b> أقرب k (رقم).','KNN classification = <b>الأكثر</b> بين أقرب k (فئة).','K-means: مراكز عشوائية ← توزيع ← تحريك ← تكرار.'],
terms:[['KNN regression','انحدار أقرب الجيران','يتنبأ برقم من متوسط أقرب k.'],['Euclidean distance','المسافة الإقليدية','المسافة بخط مستقيم.'],['Manhattan distance','مسافة مانهاتن','مجموع الفروق الأفقية والعمودية.'],['Clustering','التجميع','تنظيم العناصر في مجموعات متشابهة.'],['K-means','كي-مينز','تجميع بتكرار التوزيع وتحريك المراكز.']],
quiz:[
{q:'وش الفرق بين KNN regression و KNN classification؟',o:['Regression يحسب المتوسط، Classification ياخذ الأكثر','ما فيه فرق','Regression بدون مسافة','Classification يحسب المتوسط'],a:0,w:'رقم = متوسط، فئة = أغلبية.'},
{q:'في K-means، متى نوقف؟',o:['لما ما يصير أي تغيير','بعد خطوة وحدة','لما k = 1','لما كل النقاط في مجموعة وحدة'],a:0,w:'<code>Once no more changes are done</code>.'},
{s:2,q:'صح ولا خطأ: Image segmentation من تطبيقات الـClustering.',o:['صح','خطأ'],a:0,w:'سلايد 7.'}]},

{id:18,tp:15,lec:'NN · 1–8',t:'العصبون الحقيقي',en:'Neural Physiology',v:[],
one:'العصبون: <code>Dendrites</code> تستقبل، <code>Soma</code> تقرر، <code>Axon</code> يرسل.',
an:'مشرفة قروب واتساب: توصلها رسائل كثيرة (Dendrites)، تقرأها وتقرر (Soma)، ولو الموضوع يستاهل تحوّل رسالة لقروب ثاني (Axon). ونقطة التحويل بين القروبين هي الـSynapse.',
body:`<p><b>حسب الدكتورة:</b> سلايد 3 و 4 و 5 محذوفة. الباقي يجي اختيارات (مو مقالي). بس هذا الدرس أساس فهم الشبكة كلها.</p>
<ul><li>الدماغ: <code>interconnected reticulum of neurons and synapses</code>. فيه 100 مليار عصبون و أكثر من 100 تريليون synapse.</li><li>العصبون له 3 مكونات: <code>Soma</code>، <code>Dendrites</code>، <code>Axon</code>.</li></ul>
<h3>Soma (سلايد 6)</h3>
<ul><li><code>Contains the cell nucleus</code>: فيه النواة.</li><li><code>Source of RNA, manages growth</code>.</li><li><code>Intermediary between dendrites and axon</code>: الوسيط بين اللي يستقبل واللي يرسل.</li></ul>
<h3>Dendrites (سلايد 7)</h3>
<ul><li><code>Receptors of signals from activated neurons</code>: تستقبل الإشارات من العصبونات المتفعّلة.</li><li>كل فرع فيه synapses كثيرة، والعصبون عنده آلاف الـdendrites.</li><li>نموها سبب رئيسي في <b>Neural Plasticity</b> = تغيّر في تركيب الشبكة ينتج عنه <b>تعلّم أو ذاكرة</b>.</li></ul>
<h3>Axon (سلايد 8)</h3>
<ul><li><code>Neuron's signal transmitter</code>: جهاز الإرسال.</li><li>يرسل إشارة <b>فقط لما العصبون يتفعّل</b>.</li><li>طوله يوصل متر.</li><li>كل عصبون عنده axon <b>واحد كحد أقصى</b>، وبعضها ما عندها وترسل عن طريق الـdendrites.</li></ul>`,
ex:`إشارات من عصبونات ثانية
        ↓
  [ Dendrites ]  تستقبل   (آلاف)
        ↓
  [   Soma    ]  تقرر     (فيها النواة)
        ↓
  [   Axon    ]  ترسل     (واحد كحد أقصى، لو تفعّل)
        ↓
  [  Synapse  ]  نقطة الاتصال`,
keys:['Dendrites = تستقبل، Soma = الوسيط، Axon = يرسل.','Axon يرسل بس لو العصبون تفعّل.','Neural Plasticity = تغيّر في التركيب ← تعلّم أو ذاكرة.'],
terms:[['Neuron','عصبون','خلية عصبية.'],['Dendrites','الزوائد الشجرية','تستقبل الإشارات (dendron = شجرة).'],['Soma','جسم الخلية','فيه النواة، والوسيط بين الاستقبال والإرسال.'],['Axon','المحور','يرسل الإشارة لما العصبون يتفعّل.'],['Synapse','المشبك','نقطة الاتصال بين عصبونين.'],['Neural Plasticity','المرونة العصبية','تغيّر في التركيب ينتج تعلّم أو ذاكرة.']],
quiz:[
{q:'عصبون وصلته إشارات بس المجموع ما فعّله. وش اللي ما راح يصير؟',o:['الـAxon ما راح يرسل إشارة','الـDendrites ما راح تستقبل','الـSoma ما راح يستلم شي','الـSynapses بتختفي'],a:0,w:'الـAxon يرسل <code>when the neuron is activated</code> بس.'},
{q:'كم Axon عند العصبون؟',o:['واحد كحد أقصى، وبعضها صفر','آلاف','ثلاثة','اثنين دايمًا'],a:0,w:'<code>at most one axon; however, some have none</code>.'},
{s:3,q:'«تغيّر في تركيب الشبكة العصبية ينتج عنه تعلّم أو ذاكرة». وش المصطلح؟',o:['Neural Plasticity','Synapse','Activation','Soma'],a:0,w:'سلايد 7.'}]},

{id:19,tp:15,lec:'NN · 10–20',t:'الشبكة العصبية الاصطناعية ومكوناتها',en:'Artificial Neural Network',v:[],
one:'الشبكة العصبية = <b>نموذج كمبيوتر يحاكي الشبكات العصبية الحيوية</b>، ولها 3 مكونات: أوزان، دالة جمع، دالة تفعيل.',
an:'نفس قروب الواتساب بس في الكمبيوتر: الرسائل = inputs، أهمية كل مرسل = weight، المشرفة تجمع (summation) وتقرر لو المجموع يكفي (activation).',
body:`<p><b>★ مقالي:</b> سلايد 12 (التعريف)، 13 و 14 (تعداد: <b>العناوين البرتقالية بس</b>)، 18 (تعريف Activation Rules: <b>البرتقالي بس</b>، النقطتين تحته محذوفة).</p>
<h3>سلايد 10: الرواد (للفهم)</h3>
<ul><li>1943: McCulloch و Pitts: أول نموذج مفاهيمي.</li><li>1949: Donald Hebb: المسارات العصبية تقوى كل ما استخدمناها.</li><li>1958: Frank Rosenblatt: الـPerceptron، أول نموذج حسابي.</li><li>1969: أول <b>AI Winter</b>.</li></ul>
<h3>★ سلايد 12: التعريف</h3>
<p><code>a computer model designed to simulate the behavior of biological neural networks, as in pattern recognition, language processing, and problem solving, with the goal of self-directed information processing.</code></p>
<p>نموذج كمبيوتر مصمم يحاكي سلوك الشبكات العصبية الحيوية (مثل التعرف على الأنماط ومعالجة اللغة وحل المسائل)، وهدفه معالجة معلومات ذاتية التوجيه.</p>
<h3>★ سلايد 13 و 14: في حياتنا (العناوين بس)</h3>
<ol><li><b>Health expert system</b> (لعلاج السرطان)</li><li><b>Pattern Recognition</b></li><li><b>Playing complicated turn-based games against humans</b></li></ol>
<h3>سلايد 15: المكونات الثلاث</h3>
<ul><li><b>Weighted interconnections</b> <code>w</code> تربط وحدات المعالجة.</li><li><b>Summation function</b>: <code>x1*w1 + x2*w2 + … + xN*wN</code></li><li><b>Activation function</b>: تحوّل المجموع لقيمة معينة.</li></ul>
<h3>سلايد 16 و 17</h3>
<ul><li><b>Processing Units</b> = «soma» العصبون: فيها منطق التفعيل. بعضها طبقة أولى (inputs) وبعضها أخيرة (outputs).</li><li><b>Weighted Interconnections</b> تحاكي الـsynapses: الوزن = «neural conductivity» أو قوة الاتصال. كل عصبون يقدر ياخذ أي عدد مدخلات.</li></ul>
<h3>★ سلايد 18: Activation Rules</h3>
<p><code>Represent the biological behavior of synapses</code><br>تمثّل السلوك الحيوي للـsynapses.</p>
<p>(النقطتين تحته محذوفة حسب الدكتورة.)</p>
<p><b>سلايد 19 و 20:</b> مثال <code>ex1-1.js</code> يحسب bitwise AND، والتحدي: هل نقدر نعدّله يحسب OR و XOR؟ (للفهم: OR ينفع بنفس التركيب، XOR ما ينفع بـ perceptron واحد لأنه ما ينفصل بخط واحد.)</p>`,
ex:`x1 = 1 ، x2 = 1 ، w1 = 0.6 ، w2 = 0.6 ، threshold = 1
Summation  = 1×0.6 + 1×0.6 = 1.2
Activation = 1.2 ≥ 1 → 1   (AND = 1)

x1 = 1 ، x2 = 0:
Summation  = 0.6 < 1 → 0   (AND = 0)`,
keys:['التعريف: <code>a computer model designed to simulate the behavior of biological neural networks…</code>','3 مكونات: Weighted interconnections، Summation، Activation.','Activation Rules: <code>Represent the biological behavior of synapses</code>.'],
terms:[['Artificial Neural Network','شبكة عصبية اصطناعية','نموذج كمبيوتر يحاكي الشبكات العصبية الحيوية.'],['Weighted interconnections','اتصالات موزونة','تربط الوحدات، وتحاكي الـsynapses.'],['Summation function','دالة الجمع','مجموع المدخلات × أوزانها.'],['Activation function','دالة التفعيل','تحوّل المجموع لقيمة معينة.'],['Processing Unit','وحدة معالجة','تقابل الـsoma، فيها منطق التفعيل.'],['Activation Rules','قواعد التفعيل','تمثّل السلوك الحيوي للـsynapses.'],['AI Winter','شتاء الذكاء الاصطناعي','فترة تراجع الاهتمام والتمويل (1969).']],
quiz:[
{q:'أي وحدة من هذي <b>مو</b> من المكونات الثلاث للشبكة العصبية؟',o:['Kernel','Weighted interconnections','Summation function','Activation function'],a:0,w:'المكونات: أوزان، جمع، تفعيل.'},
{s:3,q:'«Represent the biological behavior of synapses». وش المصطلح؟',o:['Activation Rules','Processing Units','Summation function','Dendrites'],a:0,w:'سلايد 18، المربع البرتقالي.'},
{q:'وش يقابل الـsoma في الشبكة الاصطناعية؟',o:['Processing Unit','Weighted interconnection','Axon','Activation rule'],a:0,w:'<code>Can be considered the neuron’s "soma"</code>.'}]},

{id:20,tp:15,lec:'NN · 21–24',t:'التعلّم في الشبكة العصبية',en:'Neural Learning',v:[],
one:'الشبكة تتعلّم غالبًا بـ<b>تحديث الأوزان تدريجيًا</b>، ونوعين: <code>Supervised</code> و <code>Unsupervised</code>.',
an:'Supervised = تذاكرين بنموذج إجابة: تعرفين الصح وتصححين نفسك. Unsupervised = يعطونك صور بدون أسماء وتجمعين المتشابه بنفسك.',
body:`<p><b>★ مقالي:</b> سلايد 22 و 23 و 24.</p>
<h3>★ سلايد 22: Neural Learning</h3>
<p><code>Learning can be accomplished by:</code></p>
<ol><li><code>Gradual updates to weighted interconnections (most common)</code>: تحديث تدريجي للأوزان (الأشهر).</li><li><code>Changes to the network structure</code>: تغيير تركيب الشبكة.</li><li><code>Changes to activation rules</code>: تغيير قواعد التفعيل.</li></ol>
<p><code>Two types of learning:</code> <b>Supervised</b> و <b>Unsupervised</b>.</p>
<h3>★ سلايد 23: Supervised Learning</h3>
<ul><li><b>Defined as:</b> <code>The process of updating neural connections given a set of inputs and expected output</code> (نحدّث الاتصالات وعندنا المدخلات والمخرج المتوقع).</li><li><b>Strengths:</b> <code>Most common form of learning; suitable for image and pattern recognition</code>، و <code>Provides a means of evaluating performance</code>.</li><li><b>Weaknesses:</b> <code>Requires a lot of training data</code>.</li></ul>
<h3>★ سلايد 24: Unsupervised Learning</h3>
<ul><li><b>Defined as:</b> <code>The process of updating neural connections without prior knowledge of expected outcomes</code> (بدون معرفة مسبقة بالنتيجة المتوقعة).</li><li><b>Strengths:</b> <code>Doesn’t require lots of data</code>، و <code>Common learning approach for clustering algorithms</code>.</li><li><b>Weaknesses:</b> <code>Difficult to create direct causal correlations</code>.</li></ul>`,
ex:`               Supervised                  Unsupervised
التعريف    مع expected output          بدون expected outcomes
القوة      الأشهر + للصور + يقيس الأداء   بيانات قليلة + للـclustering
الضعف      يحتاج بيانات كثيرة            صعب يربط السبب بالنتيجة`,
keys:['3 طرق تعلّم: تحديث الأوزان (الأشهر)، تغيير التركيب، تغيير قواعد التفعيل.','Supervised: مع expected output، ضعفه يحتاج بيانات كثيرة.','Unsupervised: بدون expected outcomes، ضعفه صعب الـcausal correlations.'],
terms:[['Neural Learning','التعلّم العصبي','تعديل الشبكة عشان تتحسن.'],['Supervised Learning','تعلّم موجّه','تحديث الاتصالات مع المدخلات والمخرج المتوقع.'],['Unsupervised Learning','تعلّم غير موجّه','تحديث الاتصالات بدون معرفة النتيجة المتوقعة.'],['Training data','بيانات التدريب','الأمثلة اللي تتعلّم منها الشبكة.'],['Causal correlation','ارتباط سببي','علاقة سبب ونتيجة مباشرة.']],
quiz:[
{q:'وش أشهر طريقة تتعلّم فيها الشبكة العصبية؟',o:['Gradual updates to weighted interconnections','Changes to the network structure','Changes to activation rules','Adding more neurons'],a:0,w:'<code>(most common)</code> في سلايد 22.'},
{q:'وش نقطة ضعف الـSupervised learning؟',o:['Requires a lot of training data','Difficult to create direct causal correlations','Doesn’t require lots of data','Not suitable for images'],a:0,w:'سلايد 23.'},
{s:3,q:'«The process of updating neural connections without prior knowledge of expected outcomes». وش هو؟',o:['Unsupervised Learning','Supervised Learning','Reinforcement Learning','Feed-Forward'],a:0,w:'سلايد 24.'}]},

{id:21,tp:15,lec:'NN · 25–26',t:'تركيب الشبكة: Feed-Forward و Recurrent',en:'Neural Network Structure',v:[],
one:'أغلب الشبكات <b>directed acyclic graphs</b>. <code>Feed-Forward</code> الإشارة تمشي لقدام بس، و<code>Recurrent</code> فيها حلقات تعطيها ذاكرة.',
an:'Feed-Forward = طابور شباك: كل وحدة تخلص وتعطي اللي بعدها، وما أحد يرجع للخلف. Recurrent = قروب نقاش: الرد يرجع للي قبله، فالقروب «يتذكر» وش انقال.',
body:`<p><b>★ مقالي:</b> سلايد 26. الدكتورة قالت ناخذ منه <b>عنوانين من الثلاثة</b>: Feed-Forward Networks و Recurrent Networks.</p>
<h3>سلايد 26: Neural Network Structure</h3>
<p><code>Most networks are directed, acyclic graphs</code></p>
<ul><li><b>Directed graph</b>: <code>each vertex is connected by a unidirectional edge</code> (كل اتصال باتجاه واحد).</li><li><b>Acyclic graph</b>: <code>no cycles or loops within the reticulum</code> (ما فيه حلقات).</li></ul>
<h3>★ Feed-Forward Networks</h3>
<ul><li><code>Feed-Forward means input signals propagate from input layer, through output layer, to successive layers.</code><br>الإشارة تنتقل من طبقة المدخلات، للطبقات اللي بعدها، لين المخرجات.</li><li><code>Feed-Forward does not allow backwards propagation</code><br>ما تسمح للإشارة ترجع للخلف.</li><li><code>Most common mechanism for neural signal transmission</code><br>أشهر طريقة لنقل الإشارة.</li></ul>
<h3>★ Recurrent Networks</h3>
<ul><li><code>Some neural structures, called Recurrent Networks, employ loops to create a temporal memory</code><br>تستخدم حلقات عشان تسوي ذاكرة زمنية.</li><li><code>These structures are direct, cyclic graphs</code><br>graphs موجهة وفيها حلقات.</li></ul>
<p><b>الفرق في سطر:</b> Feed-Forward = <b>acyclic</b> وبدون رجوع. Recurrent = <b>cyclic</b> وفيه ذاكرة.</p>`,
ex:`Feed-Forward:   Input → Hidden → Output       (ما فيه رجوع)

Recurrent:      Input → Hidden → Output
                          ↑   ↓
                          └───┘                (حلقة = ذاكرة زمنية)`,
keys:['أغلب الشبكات: <code>directed, acyclic graphs</code>.','Feed-Forward: لقدام بس، ما فيه backwards propagation، الأشهر.','Recurrent: loops ← temporal memory، و directed cyclic graphs.'],
terms:[['Directed graph','رسم بياني موجّه','كل اتصال باتجاه واحد.'],['Acyclic graph','رسم بدون حلقات','ما فيه cycles أو loops.'],['Feed-Forward Network','شبكة أمامية','الإشارة تمشي من المدخلات للمخرجات بدون رجوع.'],['Recurrent Network','شبكة متكررة','فيها حلقات تسوي ذاكرة زمنية.'],['Temporal memory','ذاكرة زمنية','الشبكة تتذكر اللي صار قبل.']],
quiz:[
{q:'أي نوع شبكة يستخدم loops عشان يسوي temporal memory؟',o:['Recurrent Network','Feed-Forward Network','Acyclic graph','Perceptron'],a:0,w:'سلايد 26.'},
{s:2,q:'صح ولا خطأ: Feed-Forward تسمح بالـbackwards propagation.',o:['خطأ','صح'],a:0,w:'<code>Feed-Forward does not allow backwards propagation</code>.'},
{q:'الـRecurrent networks تعتبر…',o:['Directed cyclic graphs','Directed acyclic graphs','Undirected graphs','Trees'],a:0,w:'<code>These structures are direct, cyclic graphs</code>.'}]}
];

const EXTRA=[
{s:2,q:'صح ولا خطأ: <code>∃</code> يعني «لكل».',o:['خطأ','صح'],a:0,w:'<code>∃</code> = يوجد. «لكل» = <code>∀</code>.'},
{s:2,q:'صح ولا خطأ: STRIPS مخطط آلي سوّاه Fikes و Nilsson سنة 1971.',o:['صح','خطأ'],a:0,w:'سلايد 7 في شابتر 8.'},
{s:2,q:'صح ولا خطأ: الـReactive layer قراراته بالـmilliseconds.',o:['صح','خطأ'],a:0,w:'<code>order of milliseconds</code>.'},
{s:2,q:'صح ولا خطأ: <code>P(¬a) = 1 − P(a)</code>.',o:['صح','خطأ'],a:0,w:'قاعدة Negation.'},
{s:2,q:'صح ولا خطأ: Unsupervised learning في الشبكة العصبية يحتاج بيانات كثيرة.',o:['خطأ','صح'],a:0,w:'من قوته: <code>Doesn’t require lots of data</code>.'},
{s:2,q:'صح ولا خطأ: أغلب الشبكات العصبية directed acyclic graphs.',o:['صح','خطأ'],a:0,w:'سلايد 26.'},
{s:3,q:'«Search algorithms that maintain a single node and searches by moving to a neighboring node». وش هو؟',o:['Local Search','Hill climbing variant','BFS','Genetic algorithm'],a:0,w:'تعريف Local Search.'},
{s:3,q:'«Organizing a set of objects into groups so similar objects tend to be in the same group». وش هو؟',o:['Clustering','Classification','Regression','Pruning'],a:0,w:'تعريف Clustering.'},
{s:3,q:'«A control line that communicates a command to effectors». وش هو؟',o:['Actuator','Sensor','Effector','Controller'],a:0,w:'تعريف Actuator.'},
{s:3,q:'«Degree of belief in a proposition given some evidence that has already been revealed». وش هو؟',o:['Conditional probability','Unconditional probability','Independence','Markov assumption'],a:0,w:'تعريف Conditional probability.'}
];

const ESSAY=[
{q:'Define the Artificial Neural Network.',src:'NN سلايد 12',a:`An Artificial Neural Network is defined as "a computer model designed to simulate the behavior of biological neural networks, as in pattern recognition, language processing, and problem solving, with the goal of self-directed information processing."`},
{q:'List the uses of Artificial Neural Networks in our life.',src:'NN سلايد 13 و 14 (العناوين البرتقالية بس)',a:`1. Health expert systems are being used to aid cancer treatments.
2. Pattern Recognition.
3. Playing complicated turn-based games against humans.`},
{q:'Define Activation Rules.',src:'NN سلايد 18 (البرتقالي بس)',a:`Activation Rules represent the biological behavior of synapses.`},
{q:'How can learning be accomplished in a neural network? What are the two types of learning?',src:'NN سلايد 22',a:`Learning can be accomplished by:
1. Gradual updates to weighted interconnections (most common).
2. Changes to the network structure.
3. Changes to activation rules.
Two types of learning: Supervised learning and Unsupervised learning.`},
{q:'Define Supervised Learning and give its strengths and weaknesses.',src:'NN سلايد 23',a:`Definition: The process of updating neural connections given a set of inputs and expected output.
Strengths:
- Most common form of learning; suitable for image and pattern recognition.
- Provides a means of evaluating performance.
Weaknesses:
- Requires a lot of training data.`},
{q:'Define Unsupervised Learning and give its strengths and weaknesses.',src:'NN سلايد 24',a:`Definition: The process of updating neural connections without prior knowledge of expected outcomes.
Strengths:
- Doesn't require lots of data.
- Common learning approach for clustering algorithms.
Weaknesses:
- Difficult to create direct causal correlations.`},
{q:'Explain Feed-Forward Networks.',src:'NN سلايد 26',a:`- Feed-Forward means input signals propagate from input layer, through output layer, to successive layers.
- Feed-Forward does not allow backwards propagation.
- Most common mechanism for neural signal transmission.`},
{q:'Explain Recurrent Networks.',src:'NN سلايد 26',a:`- Some neural structures, called Recurrent Networks, employ loops to create a temporal memory.
- These structures are direct, cyclic graphs.`},
{q:'Compare Feed-Forward and Recurrent networks.',src:'NN سلايد 26',a:`Feed-Forward: signals move from the input layer to the output layer only; no backwards propagation; acyclic; the most common mechanism.
Recurrent: uses loops to create a temporal memory; directed cyclic graphs.`}
];
