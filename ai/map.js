const MAP={
1:{c:'Inference',s:'نطلع معرفة جديدة من معرفة موجودة',b:[
 {t:'Inference Rules',e:1,d:'سلايد 6: Derive new knowledge from existing knowledge based on some rules.',k:['التعريف مطلوب']},
 {t:'الرموز',e:1,d:'تمثيل الجمل: حرف لكل جملة بسيطة، والكلمات تصير رموز.',k:['∧ and','∨ or','¬ not','→ if…then','↔ iff']},
 {t:'القواعد',d:'للفهم بس، نصها ما ينسأل.',k:['Modus Ponens','And Elimination','Double Negation','Implication Elim.','De Morgan','Distributive']},
 {t:'Model Checking',x:1,d:'سلايد 3 إلى 5: نفحص كل الصفوف اللي KB فيها true.',k:['KB ⊨ α']}]},
2:{c:'Resolution',s:'نشطب حرف موجب في جملة وسالب في ثانية',b:[
 {t:'القاعدة',d:'P ∨ Q و ¬P ∨ R ← Q ∨ R',k:['P يطيح','الباقي ينضم بـ ∨']},
 {t:'Clause و CNF',d:'Clause = literals بينها ∨. و CNF = clauses بينها ∧.',k:['(A∨B) ∧ (¬C∨D)']},
 {t:'التحويل لـ CNF',d:'بالترتيب.',k:['1 شيلي ↔','2 شيلي →','3 De Morgan','4 التوزيع']},
 {t:'Inference by Resolution',d:'نضيف ¬α ونطبق Resolution. لو طلع () = تناقض = KB ⊨ α.',k:['Empty clause ()','إثبات بالتناقض']}]},
3:{c:'First-Order Logic',s:'أشياء وعلاقات بدل حرف لكل جملة',b:[
 {t:'Constant',d:'اسم شي محدد.',k:['Hamad','Villa','Palace']},
 {t:'Predicate',d:'صفة أو علاقة ترجع صح أو خطأ.',k:['Person(x)','House(x)','BelongsTo(x,y)']},
 {t:'∀ Universal',d:'«لكل». غالبًا معه →',k:['∀x. Person(x) → …']},
 {t:'∃ Existential',d:'«يوجد». غالبًا معه ∧',k:['∃x. House(x) ∧ …']}]},
4:{c:'Planning',s:'سلسلة أفعال توصل للهدف',b:[
 {t:'التمثيل',d:'لغة مسائل التخطيط تمثل 3 أشياء.',k:['States: positive literals','Goals: partially specified state','Actions: preconditions + effects']},
 {t:'STRIPS و PDDL',d:'STRIPS مخطط آلي 1971 (Fikes و Nilsson). PDDL صيغة موحدة.',k:['STRIPS','PDDL']},
 {t:'Planning Graph',d:'مستويات = خطوات زمنية، المستوى 0 = البداية. بدون متغيرات.',k:['levels','propositional']},
 {t:'طرق التخطيط',d:'ممكن تجيك التعريف وتسألك المصطلح.',k:['Sensorless','Conditional','Execution monitoring & Replanning','Continuous']},
 {t:'الأمثلة',x:1,d:'محذوفة حسب الدكتورة.',k:[]}]},
5:{c:'Learning Agent',s:'يستخدم اللي يحسه عشان يتحسن مستقبلًا',b:[
 {t:'4 مكونات',d:'كل واحد له وظيفة.',k:['Learning: يحسّن','Performance: يختار الفعل','Critic: يقيّم بمعيار ثابت','Problem Generator: تجارب جديدة']},
 {t:'أنواع التعلّم',d:'',k:['Supervised: مدرب التاكسي','Unsupervised: أنماط بدون مخرجات','Reinforcement: الشطرنج']},
 {t:'Inductive',d:'من حقائق محددة لمبدأ عام.',k:[]},
 {t:'ليش نتعلم؟',d:'للبيئات المجهولة لما المصمم ما يعرف كل شي (omniscience).',k:[]}]},
6:{c:'Robot',s:'يحس، يفكر، يتصرف',b:[
 {t:'الأجزاء',d:'Effectors تطبق قوة على البيئة، و Sensors تحسها.',k:['Effectors','Sensors']},
 {t:'5 خصائص',d:'Essential Characteristics.',k:['Mobility','Programmability','Sensors','Mechanical capability','Flexibility']},
 {t:'3 أنواع',d:'',k:['Industrial: ثابت غالبًا','Mobile: يتحرك','Hybrid: إلكتروني + بيولوجي']},
 {t:'وش يسوي',d:'',k:['Sensing','Acting','Thinking']}]},
7:{c:'Sensors & Architecture',s:'كيف الروبوت يحس ويتحرك وينظم قراراته',b:[
 {t:'الحساسات',d:'Passive تلتقط الموجود، Active ترسل طاقة وترجع لها.',k:['Passive: كاميرا','Active: Sonar','Actuator: يوصل الأمر']},
 {t:'6 أنواع حساسات',d:'',k:['Sonar','Tactile','Imaging','Proprioceptive','Force','Torque']},
 {t:'الحركة',d:'Types of Motion.',k:['Point to Point','Compliant','Configuration Space','Path Planning']},
 {t:'المعمارية',d:'Three-layer architecture.',k:['Reactive: ms','Executive','Deliberate: دقايق + تخطيط','Subsumption: FSMs']},
 {t:'سلايد 17',x:1,d:'Robotic Software Architecture محذوف.',k:[]},
 {t:'اللغات',d:'تعداد بس، بدون معاني الاختصارات.',k:['Lisp','Prolog','GRL','C','RAPS','GOLOG','CES','ALISP','Python']}]},
8:{c:'Applications',s:'وين الشغل صعب أو خطير أو يحتاج دقة',b:[
 {t:'الصناعة والنقل',d:'',k:['Industry & Agriculture','Transportation','Robotic cars: BOSS و STANLEY']},
 {t:'الصحة',d:'',k:['Healthcare','Medical robots','Laparoscopic surgery','Personal care']},
 {t:'الخطر والاستكشاف',d:'',k:['Space','Hazardous environments']},
 {t:'أخرى',d:'',k:['Virtual reality: haptic interface','Entertainment','Custodian: تنظيف','Gas station attendant']}]},
9:{c:'Probability',s:'رقم بين 0 و 1، والمجموع = 1',b:[
 {t:'نوعين',d:'',k:['Unconditional: بدون دليل','Conditional: P(a|b)']},
 {t:'القانون',d:'P(a | b) = P(a ∧ b) / P(b)',k:[]},
 {t:'Random variable',d:'متغير له قيم ممكنة، وتوزيعها Probability distribution.',k:['Weather','P(Flight)=⟨0.6,0.3,0.1⟩']},
 {t:'قواعد',d:'',k:['Independence: P(a)P(b)','Negation: 1 − P(a)','Inclusion-Exclusion']}]},
10:{c:"Bayes' Rule",s:'نقلب الاحتمال المشروط',b:[
 {t:'القانون',d:'P(b|a) = P(b) P(a|b) / P(a)',k:['من الأثر للسبب']},
 {t:'مثال الغيم',d:'0.1 × 0.8 / 0.4 = 0.2',k:['P(rain|clouds)']},
 {t:'Markov',d:'الحاضر يعتمد على عدد محدد من الماضي.',k:['Markov assumption','Markov chain']},
 {t:'Hidden Markov',d:'حالة مخفية تطلع منها مشاهدة.',k:['hidden state','observation','Sensor Markov assumption']}]},
11:{c:'Local Search',s:'حالة وحدة تتنقل لجيرانها',b:[
 {t:'Optimization',d:'اختيار الأفضل من مجموعة خيارات.',k:[]},
 {t:'سلايد 7: تعداد',d:'أنواع النقاط.',k:['Global min','Global max','Local min','Local max']},
 {t:'Landscape',d:'',k:['objective ← max ← hill climbing','cost ← min ← gradient descent']},
 {t:'Hill climbing',d:'greedy local search، يعلق.',k:['local maxima','plateaus / shoulder','random walk']},
 {t:'محذوف',x:1,d:'سلايدات 5، 8، 9، 11، 14، 15.',k:[]}]},
12:{c:'Simulated Annealing',s:'حركة عشوائية، ويقبل الأسوأ أحيانًا',b:[
 {t:'Annealing',d:'تسخين المعدن ثم تبريد تدريجي.',k:[]},
 {t:'القبول',d:'',k:['أحسن ← يقبل','أسوأ ← باحتمال أقل','ΔE']},
 {t:'Genetic',d:'مستوحاة من الأحياء.',k:['chromosome']},
 {t:'سلايد 21 و 22',x:1,d:'محذوفة.',k:[]}]},
13:{c:'Machine Learning',s:'يتحسن أداؤه بعد ما يشاهد العالم',b:[
 {t:'تعريفات',d:'',k:['Samuel 1959: بدون برمجة صريحة','Mitchell 1998: E، T، P']},
 {t:'Supervised',d:'أزواج input-output، والهدف hypothesis h.',k:['Classification: فئة','Regression: رقم']},
 {t:'Unsupervised',d:'بدون labels.',k:['Clustering','Customer segmentation']},
 {t:'Reinforcement',d:'مكافآت وعقوبات.',k:[]},
 {t:'الرسمات',x:1,d:'سلايد 8 و 9 و 10 وأغلب الشابتر محذوف.',k:[]}]},
14:{c:'Decision Tree',s:'قيم attributes ← قرار واحد',b:[
 {t:'الطريقة',d:'divide and conquer: أهم attribute أول.',k:[]},
 {t:'بعد الاختبار',d:'',k:['كله موجب/سالب: خلصنا','خليط: attribute ثاني','ما بقى أمثلة: ما انشاف','ما بقى attributes: noise']},
 {t:'الاختيار',d:'Information gain من Shannon entropy.',k:[]},
 {t:'Overfitting',d:'يزيد مع الـattributes، ويقل مع البيانات.',k:['Pruning']}]},
15:{c:'SVM',s:'فصل الفئات بأكبر margin',b:[
 {t:'التعريف',d:'يستخدم kernel يفصل فئتين أو أكثر بأكبر margin.',k:['classification','regression','outliers']},
 {t:'Margin ✓',d:'العرض من الخط لكل الـsupport vectors. الهدف تكبيره.',k:['support vectors']},
 {t:'مميزات',d:'',k:['high dimensional','subset من التدريب','memory efficient']},
 {t:'KNN',d:'الفئة الأكثر بين أقرب k.',k:['Nearest neighbor: أقرب وحدة','k كبير = بطيء']}]},
16:{c:'Perceptron Learning',s:'يقرر بمجموع موزون ويعدل لما يغلط',b:[
 {t:'القرار',d:'Sunny if w0+w1x1+w2x2 ≥ 0',k:['w · x']},
 {t:'التحديث',d:'wi = wi + α(y − hw(x)) × xi',k:['صح ← ما يتغير']},
 {t:'Threshold',d:'',k:['Hard: 0 أو 1','Soft: Logistic']}]},
17:{c:'KNN & K-means',s:'رقم من المتوسط، ومجموعات من المراكز',b:[
 {t:'KNN regression',d:'متوسط أقرب k.',k:['المسافة','أقرب K','المتوسط','Euclidean / Manhattan']},
 {t:'Clustering',d:'تنظيم العناصر في مجموعات متشابهة.',k:['Image segmentation','Market research','Medical imaging']},
 {t:'K-means',d:'',k:['مراكز عشوائية','لأقرب مركز','حرّكي للمتوسط','كرري لين ما يتغير']}]},
18:{c:'Neuron',s:'يستقبل، يقرر، يرسل',b:[
 {t:'Dendrites',d:'تستقبل من العصبونات المتفعّلة. آلاف لكل عصبون.',k:['Neural Plasticity']},
 {t:'Soma',d:'فيه النواة، الوسيط بين الاستقبال والإرسال.',k:[]},
 {t:'Axon',d:'يرسل بس لو تفعّل. واحد كحد أقصى، يوصل متر.',k:[]},
 {t:'سلايد 3 و 4 و 5',x:1,d:'محذوفة.',k:[]}]},
19:{c:'Artificial Neural Network',s:'نموذج كمبيوتر يحاكي الشبكات الحيوية',b:[
 {t:'التعريف',e:1,d:'سلايد 12: a computer model designed to simulate the behavior of biological neural networks…',k:['pattern recognition','language processing','problem solving']},
 {t:'في حياتنا',e:1,d:'سلايد 13 و 14: العناوين البرتقالية بس.',k:['Health expert system','Pattern Recognition','Turn-based games']},
 {t:'3 مكونات',d:'سلايد 15.',k:['Weighted interconnections','Summation','Activation function']},
 {t:'Activation Rules',e:1,d:'سلايد 18: Represent the biological behavior of synapses. (النقطتين تحته محذوفة)',k:[]},
 {t:'الأجزاء',d:'',k:['Processing Unit = soma','Weights = synapses']}]},
20:{c:'Neural Learning',s:'غالبًا بتحديث الأوزان',b:[
 {t:'3 طرق',e:1,d:'سلايد 22.',k:['تحديث الأوزان (الأشهر)','تغيير التركيب','تغيير قواعد التفعيل']},
 {t:'Supervised',e:1,d:'سلايد 23: given inputs and expected output.',k:['قوة: الأشهر + للصور','قوة: يقيس الأداء','ضعف: بيانات كثيرة']},
 {t:'Unsupervised',e:1,d:'سلايد 24: without prior knowledge of expected outcomes.',k:['قوة: بيانات قليلة','قوة: للـclustering','ضعف: causal correlations']}]},
21:{c:'Network Structure',s:'أغلبها directed acyclic graphs',b:[
 {t:'Directed / Acyclic',d:'اتجاه واحد، وبدون حلقات.',k:[]},
 {t:'Feed-Forward',e:1,d:'سلايد 26.',k:['input ← output','ما فيه رجوع','الأشهر']},
 {t:'Recurrent',e:1,d:'سلايد 26.',k:['loops','temporal memory','directed cyclic']}]}
};
