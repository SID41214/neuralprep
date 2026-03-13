/* ═══════════════════════════════════════════════════
   TRACK CONFIGURATIONS
═══════════════════════════════════════════════════ */
const TRACKS = {
  ds: {
    id:'ds', name:'AI & Data Science',
    acc:'#00D4FF', acc2:'#0099BB', glow:'rgba(0,212,255,.14)',
    badge:'🧠 AI & Data Science',
    badgeBg:'rgba(0,212,255,.1)', badgeColor:'#00D4FF',
    heroTag:'AI & Data Science Track',
    heroH1:'Master Every Round.<br>From <span class="acc">Algorithms</span> to <em>Acing the Interview.</em>',
    heroSub:'Comprehensive placement prep — ML, deep learning, statistics, SQL, Python and system design.',
    modMeta:'6 domains · 560+ questions',
    stats:[
      {v:'847', l:'Questions Attempted', fill:68, c:''},
      {v:'73%', l:'Overall Accuracy',    fill:73, c:'g'},
      {v:'12',  l:'Mock Tests Taken',    fill:40, c:'p'},
      {v:'#28', l:'Leaderboard Rank',    fill:82, c:'o'},
    ],
    modules:[
      {id:'ml',     icon:'🧠', title:'Machine Learning',         desc:'Supervised/unsupervised learning, bias-variance tradeoff, model evaluation and feature engineering.',       cnt:'120 Qs', pct:'78%'},
      {id:'dl',     icon:'⚡', title:'Deep Learning & NLP',      desc:'Neural networks, CNNs, RNNs, Transformers, BERT, GPT, attention mechanisms and embeddings.',               cnt:'95 Qs',  pct:'55%'},
      {id:'stats',  icon:'📊', title:'Statistics & Probability', desc:'Distributions, hypothesis testing, Bayesian inference, A/B testing and regression analysis.',               cnt:'80 Qs',  pct:'91%'},
      {id:'sql',    icon:'🗄️', title:'SQL & Data Engineering',   desc:'Complex queries, window functions, CTEs, ETL pipelines, data warehousing and indexing.',                   cnt:'90 Qs',  pct:'62%'},
      {id:'python', icon:'🐍', title:'Python & Algorithms',      desc:'Pandas, NumPy, Scikit-learn, data structures, algorithms and time/space complexity analysis.',             cnt:'110 Qs', pct:'44%'},
      {id:'case',   icon:'💼', title:'Case Studies & System Design', desc:'ML system design, recommendation systems, fraud detection and real-world problem solving.',            cnt:'65 Qs',  pct:'30%'},
    ],
    topicFilters:['All','ML Core','Deep Learning','Statistics','SQL','Python','Design'],
    topics:[
      {id:'ml',     cat:'ML Core',      title:'Supervised Learning',        icon:'🤖', diff:'Medium', cnt:50},
      {id:'dl',     cat:'Deep Learning',title:'Neural Networks & CNNs',     icon:'⚡', diff:'Hard',   cnt:40},
      {id:'stats',  cat:'Statistics',   title:'Hypothesis Testing',         icon:'📊', diff:'Medium', cnt:30},
      {id:'sql',    cat:'SQL',          title:'Window Functions & Joins',   icon:'🗄️', diff:'Medium', cnt:35},
      {id:'python', cat:'Python',       title:'Pandas & NumPy',             icon:'🐍', diff:'Easy',   cnt:45},
      {id:'dl',     cat:'Deep Learning',title:'Transformers & BERT',        icon:'🔮', diff:'Hard',   cnt:25},
      {id:'ml',     cat:'ML Core',      title:'Ensemble Methods',           icon:'🌲', diff:'Medium', cnt:30},
      {id:'stats',  cat:'Statistics',   title:'Bayesian Statistics',        icon:'🎲', diff:'Hard',   cnt:20},
      {id:'case',   cat:'Design',       title:'ML System Design',           icon:'🏗️', diff:'Hard',   cnt:20},
      {id:'python', cat:'Python',       title:'Algorithms & DSA',           icon:'⚙️', diff:'Hard',   cnt:40},
    ],
    aptTitle:'🎯 Aptitude & Reasoning Tests',
    aptDesc:'Quantitative, logical and data interpretation — commonly tested in MAANG first rounds.',
    aptSecs:[
      {id:'quant',   icon:'🔢', name:'Quantitative',      desc:'Arithmetic · Algebra · Percentages'},
      {id:'logical', icon:'🧩', name:'Logical Reasoning', desc:'Sequences · Syllogisms · Puzzles'},
      {id:'di',      icon:'📈', name:'Data Interpretation',desc:'Charts · Tables · DI Sets'},
    ],
    mockFilters:['All Rounds','Technical','Behavioral','Case Study','HR'],
    mockKeys:   ['ds_all','ds_tech','ds_beh','ds_case','ds_hr'],
    skills:[
      {name:'Machine Learning', pct:78, color:'#00D4FF'},
      {name:'Deep Learning',    pct:55, color:'#A78BFA'},
      {name:'Statistics',       pct:91, color:'#10F57A'},
      {name:'SQL',              pct:62, color:'#F59E0B'},
      {name:'Python/DSA',       pct:44, color:'#FB7185'},
      {name:'System Design',    pct:30, color:'#2DD4BF'},
    ],
    weaknesses:[
      {t:'Backpropagation & Gradient Flow', n:'Only 40% accuracy on last 10 Qs — review chain rule derivations.'},
      {t:'Window Functions in SQL',         n:'RANK() vs DENSE_RANK() and PARTITION BY clauses need practice.'},
      {t:'Attention Mechanisms',            n:'Transformer internals — self-attention, positional encoding need review.'},
      {t:'Dynamic Programming',             n:'Time complexity analysis and memoization patterns to reinforce.'},
    ],
    xp:1240,
    lb:[
      {name:'Arjun Kumar',  score:4850, acc:92, badge:'🏆 Expert',      color:'#FFD700'},
      {name:'Priya Sharma', score:4200, acc:88, badge:'⚡ Fast Learner', color:'#FF6B9D'},
      {name:'Rohit Menon',  score:3950, acc:85, badge:'🎯 Sharp',        color:'#00D4FF'},
      {name:'Sneha Patel',  score:3700, acc:83, badge:'📊 Analyst',      color:'#A78BFA'},
      {name:'You (Demo)',   score:3420, acc:73, badge:'🚀 Rising',        color:'#10B981', isYou:true},
      {name:'Karthik R.',   score:3100, acc:79, badge:'⭐ Steady',        color:'#F59E0B'},
      {name:'Ananya Nair',  score:2900, acc:71, badge:'💡 Curious',      color:'#FB7185'},
      {name:'Vivek Singh',  score:2650, acc:68, badge:'📚 Learner',      color:'#2DD4BF'},
    ],
  },

  da: {
    id:'da', name:'AI & Data Analytics',
    acc:'#FF6B35', acc2:'#CC4400', glow:'rgba(255,107,53,.14)',
    badge:'📊 AI & Data Analytics',
    badgeBg:'rgba(255,107,53,.1)', badgeColor:'#FF6B35',
    heroTag:'AI & Data Analytics Track',
    heroH1:'Turn <span class="acc">Data</span> Into<br><em>Decisions That Matter.</em>',
    heroSub:'Master BI tools, visualisation, KPI frameworks, ETL, advanced Excel, DAX and analytical storytelling.',
    modMeta:'6 domains · 480+ questions',
    stats:[
      {v:'620', l:'Questions Attempted', fill:52, c:''},
      {v:'68%', l:'Overall Accuracy',    fill:68, c:'g'},
      {v:'8',   l:'Mock Tests Taken',    fill:27, c:'p'},
      {v:'#41', l:'Leaderboard Rank',    fill:60, c:'o'},
    ],
    modules:[
      {id:'viz',     icon:'📊', title:'BI & Visualisation',     desc:'Charts, dashboards, data storytelling, choosing the right chart type and colour best practices.',           cnt:'90 Qs', pct:'72%'},
      {id:'powerbi', icon:'⚡', title:'Power BI & Tableau',     desc:'DAX formulas, calculated columns, measures, Tableau LOD expressions and calculated fields.',               cnt:'80 Qs', pct:'58%'},
      {id:'excel',   icon:'📋', title:'Advanced Excel',         desc:'XLOOKUP, pivot tables, Power Query, INDEX-MATCH, dynamic arrays and conditional formatting.',               cnt:'75 Qs', pct:'85%'},
      {id:'sqla',    icon:'🗄️', title:'SQL for Analytics',      desc:'Analytical queries, CTEs, cohort analysis, funnel analysis, time-series and window functions.',             cnt:'85 Qs', pct:'60%'},
      {id:'stata',   icon:'📈', title:'Statistical Analysis',   desc:'Descriptive stats, correlation, regression, segmentation, outlier detection and forecasting.',              cnt:'75 Qs', pct:'44%'},
      {id:'biz',     icon:'💡', title:'Business Case Analysis', desc:'KPI design, funnel analysis, churn prediction, A/B testing and metric decomposition frameworks.',           cnt:'75 Qs', pct:'35%'},
    ],
    topicFilters:['All','BI Tools','Excel','SQL','Statistics','Business'],
    topics:[
      {id:'viz',     cat:'BI Tools',  title:'Power BI Dashboards',      icon:'📊', diff:'Medium', cnt:40},
      {id:'powerbi', cat:'BI Tools',  title:'DAX & Measures',           icon:'⚡', diff:'Hard',   cnt:35},
      {id:'excel',   cat:'Excel',     title:'Pivot Tables & Power Query',icon:'📋', diff:'Easy',   cnt:40},
      {id:'sqla',    cat:'SQL',       title:'Cohort & Funnel Analysis', icon:'🗄️', diff:'Medium', cnt:35},
      {id:'stata',   cat:'Statistics',title:'Regression & Forecasting', icon:'📈', diff:'Hard',   cnt:30},
      {id:'biz',     cat:'Business',  title:'KPI Design & Metrics',     icon:'🎯', diff:'Medium', cnt:30},
      {id:'viz',     cat:'BI Tools',  title:'Tableau Calculated Fields',icon:'🖼️', diff:'Medium', cnt:25},
      {id:'excel',   cat:'Excel',     title:'XLOOKUP & Dynamic Arrays', icon:'🔎', diff:'Easy',   cnt:30},
      {id:'biz',     cat:'Business',  title:'A/B Testing for Analytics',icon:'🧪', diff:'Hard',   cnt:25},
      {id:'stata',   cat:'Statistics',title:'Outlier Detection',        icon:'🔍', diff:'Medium', cnt:25},
    ],
    aptTitle:'🎯 Analytical Aptitude Tests',
    aptDesc:'Quantitative reasoning, data interpretation and business math tested in analytics roles.',
    aptSecs:[
      {id:'quant',   icon:'🔢', name:'Quantitative',      desc:'Percentages · Ratios · Business Math'},
      {id:'di',      icon:'📊', name:'Data Interpretation',desc:'Bar Charts · Pie Charts · Tables'},
      {id:'logical', icon:'🧩', name:'Logical Reasoning', desc:'Analytical · Deductive · Verbal'},
    ],
    mockFilters:['All Rounds','Technical','Case Study','Behavioral','HR'],
    mockKeys:   ['da_all','da_tech','da_case','da_beh','da_hr'],
    skills:[
      {name:'Power BI',          pct:72, color:'#FF6B35'},
      {name:'Tableau',           pct:58, color:'#F59E0B'},
      {name:'Advanced Excel',    pct:85, color:'#10F57A'},
      {name:'SQL Analytics',     pct:60, color:'#00D4FF'},
      {name:'Statistical Analysis',pct:44,color:'#A78BFA'},
      {name:'Business Acumen',   pct:35, color:'#FB7185'},
    ],
    weaknesses:[
      {t:'DAX Time Intelligence',    n:'DATEADD, TOTALYTD, SAMEPERIODLASTYEAR patterns need practice.'},
      {t:'LOD Expressions (Tableau)',n:'FIXED vs INCLUDE vs EXCLUDE often confused under pressure.'},
      {t:'Cohort Analysis SQL',      n:'Self-joins and date-based segmentation queries need work.'},
      {t:'Statistical Forecasting',  n:'ARIMA, exponential smoothing and trend decomposition concepts.'},
    ],
    xp:980,
    lb:[
      {name:'Meera Krishnan', score:5100, acc:94, badge:'🏆 Analytics Pro', color:'#FF6B35'},
      {name:'Dhruv Agarwal',  score:4600, acc:89, badge:'📊 BI Expert',     color:'#F59E0B'},
      {name:'Lakshmi S.',     score:4100, acc:84, badge:'⚡ Viz Wizard',    color:'#FF6B35'},
      {name:'Rahul Verma',    score:3750, acc:80, badge:'🎯 Sharp',         color:'#A78BFA'},
      {name:'You (Demo)',     score:3280, acc:68, badge:'🌱 Growing',        color:'#10F57A', isYou:true},
      {name:'Nisha Patel',    score:2950, acc:75, badge:'💡 Rising',        color:'#FB7185'},
      {name:'Arun Kumar',     score:2700, acc:70, badge:'📚 Learner',       color:'#2DD4BF'},
    ],
  },

  rb: {
    id:'rb', name:'AI & Robotics',
    acc:'#10F5A0', acc2:'#00B870', glow:'rgba(16,245,160,.14)',
    badge:'🤖 AI & Robotics',
    badgeBg:'rgba(16,245,160,.1)', badgeColor:'#10F5A0',
    heroTag:'AI & Robotics Track',
    heroH1:'Build Machines That <em>Think,</em><br>Move &amp; <span class="acc">Perceive.</span>',
    heroSub:'Deep-dive into ROS2, computer vision, path planning, control systems, sensor fusion and edge AI.',
    modMeta:'6 domains · 520+ questions',
    stats:[
      {v:'530', l:'Questions Attempted', fill:44, c:''},
      {v:'65%', l:'Overall Accuracy',    fill:65, c:'g'},
      {v:'9',   l:'Mock Tests Taken',    fill:30, c:'p'},
      {v:'#35', l:'Leaderboard Rank',    fill:70, c:'o'},
    ],
    modules:[
      {id:'ros',    icon:'🤖', title:'ROS & ROS2',          desc:'Nodes, topics, services, actions, TF transforms, launch files, URDF, Nav2 navigation stack.',          cnt:'90 Qs', pct:'65%'},
      {id:'cv',     icon:'👁️', title:'Computer Vision',     desc:'OpenCV, feature detection, YOLO, Faster R-CNN, depth estimation, segmentation and tracking.',           cnt:'95 Qs', pct:'72%'},
      {id:'ctrl',   icon:'⚙️', title:'Control Systems',     desc:'PID controllers, state-space, feedback loops, LQR, Kalman filters, stability analysis.',               cnt:'80 Qs', pct:'50%'},
      {id:'path',   icon:'🗺️', title:'Path Planning',       desc:'A*, Dijkstra, RRT, potential fields, SLAM, occupancy grids and motion planning.',                       cnt:'85 Qs', pct:'40%'},
      {id:'edge',   icon:'🔧', title:'Embedded AI & Edge',  desc:'TensorFlow Lite, ONNX, TensorRT, Jetson Nano/Orin, hardware accelerators, latency optimisation.',       cnt:'80 Qs', pct:'35%'},
      {id:'sensor', icon:'📡', title:'Sensor Fusion',        desc:'LIDAR, IMU, camera fusion, EKF/UKF, point cloud processing and 3D reconstruction.',                    cnt:'90 Qs', pct:'45%'},
    ],
    topicFilters:['All','ROS','Vision','Control','Planning','Embedded'],
    topics:[
      {id:'ros',    cat:'ROS',      title:'ROS2 Nodes & Topics',          icon:'🤖', diff:'Medium', cnt:40},
      {id:'cv',     cat:'Vision',   title:'Object Detection (YOLO)',      icon:'👁️', diff:'Hard',   cnt:35},
      {id:'ctrl',   cat:'Control',  title:'PID & Kalman Filter',          icon:'⚙️', diff:'Hard',   cnt:30},
      {id:'path',   cat:'Planning', title:'A* & RRT Algorithms',          icon:'🗺️', diff:'Medium', cnt:35},
      {id:'edge',   cat:'Embedded', title:'TensorFlow Lite Deployment',   icon:'🔧', diff:'Hard',   cnt:30},
      {id:'sensor', cat:'Planning', title:'SLAM & Occupancy Grids',       icon:'📡', diff:'Hard',   cnt:25},
      {id:'ros',    cat:'ROS',      title:'TF Transforms & URDF',         icon:'🦾', diff:'Medium', cnt:30},
      {id:'cv',     cat:'Vision',   title:'Depth Estimation & 3D',        icon:'🔍', diff:'Hard',   cnt:25},
      {id:'edge',   cat:'Embedded', title:'Jetson Nano & TensorRT',       icon:'💡', diff:'Medium', cnt:25},
      {id:'ctrl',   cat:'Control',  title:'State-Space & LQR',            icon:'📐', diff:'Hard',   cnt:25},
    ],
    aptTitle:'🎯 Engineering Aptitude Tests',
    aptDesc:'Mathematics, physics-based reasoning and algorithmic problem solving for robotics roles.',
    aptSecs:[
      {id:'quant',   icon:'📐', name:'Engineering Math',   desc:'Matrices · Calculus · Vectors'},
      {id:'logical', icon:'🧩', name:'Algorithmic Logic',  desc:'Pseudocode · Complexity · Logic'},
      {id:'di',      icon:'📊', name:'Signal Interpretation',desc:'Graphs · Sensor Plots · Data'},
    ],
    mockFilters:['All Rounds','Technical','System Design','Behavioral','HR'],
    mockKeys:   ['rb_all','rb_tech','rb_sys','rb_beh','rb_hr'],
    skills:[
      {name:'ROS / ROS2',     pct:65, color:'#10F5A0'},
      {name:'Computer Vision',pct:72, color:'#00D4FF'},
      {name:'Control Systems',pct:50, color:'#F59E0B'},
      {name:'Path Planning',  pct:40, color:'#A78BFA'},
      {name:'Embedded AI',    pct:35, color:'#FB7185'},
      {name:'Sensor Fusion',  pct:45, color:'#FFD700'},
    ],
    weaknesses:[
      {t:'Kalman Filter Derivation',n:'EKF linearisation and covariance update steps — work through examples.'},
      {t:'RRT* vs RRT',            n:'Asymptotic optimality, rewiring step, when to use each in real scenarios.'},
      {t:'TensorRT Optimisation',  n:'Layer fusion, INT8 quantisation, batch size trade-offs need practice.'},
      {t:'SLAM Loop Closure',      n:'Graph-based SLAM, pose-graph optimisation — conceptual reinforcement needed.'},
    ],
    xp:860,
    lb:[
      {name:'Vikram Nair',     score:4700, acc:91, badge:'🤖 Bot Master',    color:'#10F5A0'},
      {name:'Aishwarya R.',    score:4200, acc:87, badge:'👁️ Vision Pro',    color:'#00D4FF'},
      {name:'Siddharth K.',    score:3800, acc:82, badge:'⚙️ Control Ace',   color:'#F59E0B'},
      {name:'Pooja Menon',     score:3400, acc:78, badge:'🗺️ Navigator',     color:'#A78BFA'},
      {name:'You (Demo)',      score:3050, acc:65, badge:'🚀 Rising',         color:'#10F5A0', isYou:true},
      {name:'Tejas Shah',      score:2800, acc:72, badge:'💡 Builder',       color:'#FB7185'},
      {name:'Divya Iyer',      score:2500, acc:68, badge:'📚 Learner',       color:'#2DD4BF'},
    ],
  },
};

/* ═══════════════════════════════════════════════════
   QUESTION BANKS
═══════════════════════════════════════════════════ */
const QB = {
  /* ── AI & DATA SCIENCE ─────────────────────── */
  ml:[
    {q:"What is the <code>bias-variance tradeoff</code>?", opts:["High bias=overfitting, high variance=underfitting","High bias=underfitting, high variance=overfitting","Both mean the same","Neither affects performance"], ans:1, exp:"High bias → too simple → underfitting. High variance → too sensitive → overfitting. Optimal model complexity balances both.", topic:"Fundamentals"},
    {q:"Which criterion splits a <code>Decision Tree</code> node?", opts:["Gradient Descent","Gini Impurity / Information Gain","Backpropagation","K-Means"], ans:1, exp:"Decision trees use Gini Impurity or Information Gain (entropy) to find the best split maximising class purity in child nodes.", topic:"Algorithms"},
    {q:"<code>L2 regularisation</code> (Ridge) does what to weights?", opts:["Sets some to zero","Shrinks all weights proportionally","Has no effect","Doubles weights"], ans:1, exp:"L2 adds λΣw² to the loss — shrinks weights toward zero proportionally. Unlike L1, it rarely zeroes them out.", topic:"Regularisation"},
    {q:"Purpose of <code>k-fold cross-validation</code>?", opts:["Increase training data","Estimate generalisation on unseen data","Reduce computation","Normalise features"], ans:1, exp:"K-fold rotates which fold is held out for validation, giving a robust estimate of generalisation ability.", topic:"Evaluation"},
    {q:"<code>Precision</code> is calculated as?", opts:["TP/(TP+FN)","TP/(TP+FP)","TN/(TN+FP)","(TP+TN)/Total"], ans:1, exp:"Precision = TP/(TP+FP). Of all positive predictions, how many are correct? Recall = TP/(TP+FN) measures completeness.", topic:"Metrics"},
    {q:"Which ensemble trains models <code>sequentially</code>?", opts:["Random Forest","Bagging","Boosting","Stacking"], ans:2, exp:"Boosting (AdaBoost, XGBoost) trains sequentially — each model corrects the previous model's errors.", topic:"Ensemble"},
    {q:"What does <code>PCA</code> achieve?", opts:["Increases dimensions","Reduces dimensions maximising variance","Clusters data","Classifies samples"], ans:1, exp:"PCA projects data onto orthogonal principal components ordered by explained variance, reducing dimensions.", topic:"Dimensionality"},
    {q:"<code>SMOTE</code> addresses which problem?", opts:["Overfitting","Class imbalance","Feature scaling","Dimensionality"], ans:1, exp:"SMOTE synthesises minority-class samples by interpolating between existing ones, tackling class imbalance.", topic:"Imbalanced Data"},
    {q:"<code>F1 Score</code> is the harmonic mean of?", opts:["Accuracy and Recall","Precision and Recall","Precision and Specificity","Recall and Specificity"], ans:1, exp:"F1 = 2·P·R/(P+R). Harmonic mean of Precision and Recall — useful when classes are imbalanced.", topic:"Metrics"},
    {q:"Random Forest feature importance is based on?", opts:["Correlation","Mean decrease in impurity across trees","Linear coefficients","Support vector weights"], ans:1, exp:"RF feature importance measures how much each feature decreases Gini impurity when used for splits, averaged across all trees.", topic:"Random Forest"},
  ],
  dl:[
    {q:"<code>Softmax</code> output in multi-class classification?", opts:["Raw logits","Probability distribution summing to 1","Binary 0/1","Values in [-1,1]"], ans:1, exp:"Softmax: σ(z)ᵢ = eᶻⁱ/Σeᶻʲ. Outputs a probability distribution — all values positive, sum to 1.", topic:"Activations"},
    {q:"CNN <code>pooling layer</code> purpose?", opts:["Adds parameters","Downsamples spatially","Performs convolution","Normalises activations"], ans:1, exp:"Pooling (max/avg) reduces spatial dimensions, providing translation invariance and reducing computation.", topic:"CNNs"},
    {q:"<code>Vanishing gradient</code> problem means?", opts:["Gradients grow exponentially","Gradients become near-zero in early layers","Loss becomes NaN","Weights go negative"], ans:1, exp:"In deep networks, gradients shrink exponentially through layers. Solved by ReLU, batch norm, residual connections.", topic:"Training"},
    {q:"<code>Self-attention</code> in Transformers does?", opts:["Encoder-decoder attention","Each position attends all positions in same sequence","Input-only attention","Recurrent attention"], ans:1, exp:"Self-attention computes weighted sums of values based on Query-Key dot products across all positions.", topic:"Transformers"},
    {q:"<code>Batch Normalisation</code> normalises?", opts:["Input data","Layer activations per mini-batch","Model weights","Only the output layer"], ans:1, exp:"BatchNorm normalises to zero-mean, unit-variance per mini-batch, then applies learnable γ and β.", topic:"Normalisation"},
    {q:"<code>Transfer learning</code> involves?", opts:["Training from scratch","Using pre-trained weights as starting point","Copying data between models","Multi-model inference"], ans:1, exp:"Transfer learning reuses features from large pre-trained models (ImageNet, BERT) for new tasks with limited data.", topic:"Transfer Learning"},
    {q:"<code>Dropout</code> regularisation works by?", opts:["Removing outliers","Randomly zeroing neurons during training","Clipping gradients","Reducing learning rate"], ans:1, exp:"Dropout randomly deactivates neurons during training, forcing the network to learn redundant representations.", topic:"Regularisation"},
    {q:"<code>Positional encoding</code> in Transformers?", opts:["Sorts tokens alphabetically","Injects sequence order information","Encodes semantic meaning","Controls attention heads"], ans:1, exp:"Sine/cosine positional encodings are added to embeddings to inject order information, since Transformers have no recurrence.", topic:"Transformers"},
  ],
  stats:[
    {q:"<code>Central Limit Theorem</code> states?", opts:["All distributions are normal","Sample means → normal as n→∞ regardless of population","Variance always equals mean","Median equals mean"], ans:1, exp:"CLT: the sampling distribution of sample means approaches normal as n increases, regardless of population shape.", topic:"Probability"},
    {q:"<code>p-value < 0.05</code> means?", opts:["H₁ is definitely true","Result < 5% probable under H₀","95% chance H₀ is false","Large effect size"], ans:1, exp:"p-value is the probability of results at least as extreme under H₀. p<0.05 → reject H₀ at 5% significance level.", topic:"Hypothesis Testing"},
    {q:"<code>Statistical power</code> in A/B testing?", opts:["P(Type I error)","P(correctly rejecting false H₀) = 1-β","Sample ÷ effect","Confidence level"], ans:1, exp:"Power = 1-P(Type II error) = probability of detecting a real effect when one exists. Target ≥80%.", topic:"A/B Testing"},
    {q:"<code>R²</code> measures?", opts:["Correlation","Proportion of variance explained by model","Model accuracy","MSE"], ans:1, exp:"R² = proportion of variance in y explained by the model. R²=1: perfect fit. R²=0: no better than predicting the mean.", topic:"Regression"},
    {q:"<code>Type I vs Type II error</code>?", opts:["Same thing","Type I=False Positive; Type II=False Negative","Type I=FN; Type II=FP","Neither"], ans:1, exp:"Type I (α): False Positive — reject true H₀. Type II (β): False Negative — fail to reject false H₀.", topic:"Errors"},
  ],
  sql:[
    {q:"<code>RANK()</code> vs <code>DENSE_RANK()</code>?", opts:["No difference","RANK skips after ties; DENSE_RANK doesn't","DENSE_RANK is slower","RANK is for numbers only"], ans:1, exp:"RANK(): 1,1,3,4 (skips). DENSE_RANK(): 1,1,2,3 (no gaps). ROW_NUMBER(): always unique sequential.", topic:"Window Functions"},
    {q:"<code>LEFT JOIN</code> returns?", opts:["Only matching rows","All left + matching right (NULL where no match)","All right rows","Distinct rows only"], ans:1, exp:"LEFT JOIN: all left table rows + matched right rows. Unmatched right columns appear as NULL.", topic:"Joins"},
    {q:"<code>CTE</code> (Common Table Expression)?", opts:["A type of index","Named temp result set via WITH clause","A stored procedure","A constraint type"], ans:1, exp:"CTEs (WITH clause) create named temporary result sets. Improve readability and enable recursive queries.", topic:"Advanced SQL"},
    {q:"<code>HAVING</code> vs <code>WHERE</code>?", opts:["Identical","HAVING filters post-GROUP BY; WHERE filters pre-aggregation","WHERE is always faster","HAVING works without GROUP BY"], ans:1, exp:"WHERE filters rows before aggregation. HAVING filters groups after GROUP BY — can use aggregate functions.", topic:"Aggregations"},
  ],
  python:[
    {q:"Python <code>dict lookup</code> time complexity?", opts:["O(n)","O(log n)","O(1) average","O(n²)"], ans:2, exp:"Python dicts use hash tables → O(1) average for get/set/delete. Worst case O(n) due to collisions (very rare).", topic:"Data Structures"},
    {q:"<code>pandas.groupby()</code> returns?", opts:["Immediate DataFrame","GroupBy object (lazy evaluation)","List of DataFrames","Dictionary"], ans:1, exp:"groupby() is lazy — returns a GroupBy object. Computation happens when you call .mean(), .sum(), .agg() etc.", topic:"Pandas"},
    {q:"NumPy <code>broadcasting</code>?", opts:["Multi-machine ops","Ops on different-shape arrays without copying","Network transfer","Parallel processing"], ans:1, exp:"Broadcasting allows arithmetic between arrays of different shapes by virtually expanding the smaller array.", topic:"NumPy"},
    {q:"<code>list.append()</code> time complexity?", opts:["O(n)","O(log n)","O(1) amortised","O(n²)"], ans:2, exp:"Amortised O(1) — Python lists over-allocate capacity. Occasional O(n) resize makes it amortised O(1).", topic:"Python Internals"},
  ],
  case:[
    {q:"<code>Cold start problem</code> in recommendations?", opts:["Server overload","No data for new users/items to generate recommendations","Slow response","Memory overflow"], ans:1, exp:"New users/items lack interaction history for collaborative filtering. Solutions: content-based, onboarding preferences, demographics.", topic:"System Design"},
    {q:"Best metric for <code>ranking quality</code>?", opts:["Accuracy","NDCG (Normalised Discounted Cumulative Gain)","MSE","F1"], ans:1, exp:"NDCG accounts for rank position — highly relevant items ranked first contribute more. Standard metric for ranking/retrieval.", topic:"Metrics"},
  ],

  /* ── AI & DATA ANALYTICS ────────────────────── */
  viz:[
    {q:"A <code>waterfall chart</code> is best used for?", opts:["Distribution of values","Showing cumulative incremental changes to a value","Comparing categories","Time-series trends"], ans:1, exp:"Waterfall charts visualise how an initial value is affected by positive/negative increments — ideal for P&L and variance analysis.", topic:"Visualisation"},
    {q:"Best chart for <code>part-to-whole</code> with 3-4 categories?", opts:["Line chart","Stacked bar or pie chart","Scatter plot","Histogram"], ans:1, exp:"Pie or stacked bar charts communicate part-to-whole well with few categories (≤5). For more, use treemaps.", topic:"Chart Selection"},
    {q:"<code>Dual-axis chart</code> risk?", opts:["Too many colours","Misleading comparisons due to different scales","Too slow to render","Missing legends"], ans:1, exp:"Dual-axis charts can mislead by letting you manipulate axes independently to show or hide correlations. Always disclose scales.", topic:"Chart Best Practices"},
  ],
  powerbi:[
    {q:"DAX <code>CALCULATE</code> function?", opts:["Sums a column","Evaluates expression in modified filter context","Creates a table","Returns row count"], ans:1, exp:"CALCULATE(expr, filter1,...) modifies the filter context when evaluating an expression — the most powerful DAX function.", topic:"DAX"},
    {q:"<code>Calculated column</code> vs <code>Measure</code> in Power BI?", opts:["No difference","Column: row-level stored; Measure: dynamic aggregation","Measure is stored; Column is dynamic","Columns are faster always"], ans:1, exp:"Calculated columns: computed row-by-row and stored in model. Measures: dynamic, computed based on filter context.", topic:"Power BI"},
    {q:"<code>RANKX</code> in DAX?", opts:["Sorts a table","Returns rank of value in expression over a table","Filters a table","Creates an index column"], ans:1, exp:"RANKX(table, expression, [value], [order], [ties]) returns the rank of a given value within an expression evaluated over the table.", topic:"DAX"},
  ],
  excel:[
    {q:"<code>XLOOKUP</code> advantage over VLOOKUP?", opts:["Faster always","Can look left, return arrays, has if-not-found argument","Only works with numbers","Identical functionality"], ans:1, exp:"XLOOKUP can search any direction, return multiple columns, has built-in if-not-found — a complete VLOOKUP replacement.", topic:"Excel Functions"},
    {q:"Excel <code>Power Query</code> is used for?", opts:["Creating charts","ETL — Extract, Transform, Load data","Writing macros","Building pivot tables"], ans:1, exp:"Power Query provides a no-code ETL interface: connect to data sources, clean, transform and load into Excel or Power BI.", topic:"Power Query"},
    {q:"<code>INDEX-MATCH</code> vs VLOOKUP — key benefit?", opts:["Easier to write","Look any direction, faster on large data, won't break on column insert","VLOOKUP handles arrays","Same performance"], ans:1, exp:"INDEX-MATCH can look in any direction, is faster on large datasets, and doesn't break when columns are inserted.", topic:"Excel Functions"},
  ],
  sqla:[
    {q:"<code>Cohort analysis</code> SQL typically uses?", opts:["Simple GROUP BY","Self-join or DATEDIFF with first-event date","UNION ALL","FULL OUTER JOIN"], ans:1, exp:"Cohort analysis groups users by a first event (e.g., signup month) and tracks behaviour over time using first-event date joins.", topic:"Analytics SQL"},
    {q:"<code>Funnel analysis</code> in SQL uses?", opts:["PIVOT","Sequential CTEs with DISTINCT user counts per step","UNION","NATURAL JOIN"], ans:1, exp:"Funnel = counting distinct users completing each step in order. Sequential CTEs filter users who reached each stage.", topic:"Analytics SQL"},
  ],
  stata:[
    {q:"<code>Multicollinearity</code> is detected by?", opts:["R²","VIF (Variance Inflation Factor)","p-value","F-statistic"], ans:1, exp:"VIF > 10 (often > 5) signals problematic multicollinearity, inflating coefficient standard errors.", topic:"Regression"},
    {q:"<code>Pearson vs Spearman</code> correlation?", opts:["Same thing","Pearson: linear/continuous; Spearman: rank-based/monotonic","Spearman for normal data","Pearson is always better"], ans:1, exp:"Pearson measures linear correlation between continuous variables. Spearman uses ranks and captures any monotonic relationship.", topic:"Correlation"},
  ],
  biz:[
    {q:"<code>North Star Metric</code> for a SaaS product?", opts:["DAU","Single metric capturing core value delivered to customers","Revenue only","Page views"], ans:1, exp:"NSM captures the core value proposition. For SaaS it might be 'weekly active users completing core workflow'.", topic:"KPI Design"},
    {q:"How to detect <code>Simpson's Paradox</code>?", opts:["Look for high R²","Trend reverses when data disaggregated by third variable","Check for NaN","Compare means"], ans:1, exp:"Simpson's Paradox: aggregate trend reverses in subgroups. Always segment/stratify to verify aggregate findings.", topic:"Analytics"},
  ],

  /* ── AI & ROBOTICS ──────────────────────────── */
  ros:[
    {q:"In ROS2, a <code>topic</code> is?", opts:["A synchronous call","An asynchronous pub/sub communication channel","A parameter server","A lifecycle node"], ans:1, exp:"Topics use publish/subscribe — publishers send messages; subscribers receive asynchronously. Best for continuous sensor streams.", topic:"ROS2 Concepts"},
    {q:"<code>TF2</code> in ROS2 manages?", opts:["File transforms","Coordinate frame transforms over time","Topic namespacing","Message serialisation"], ans:1, exp:"TF2 maintains the tree of coordinate frames and their transforms, allowing data transformation between frames at any time.", topic:"TF2"},
    {q:"ROS2 <code>QoS</code> policies control?", opts:["CPU priority","Message reliability, durability, depth and liveliness","Network bandwidth","Security certificates"], ans:1, exp:"QoS policies configure reliability (RELIABLE/BEST_EFFORT), history depth, durability for each pub/sub pair.", topic:"ROS2 Advanced"},
    {q:"<code>URDF</code> describes?", opts:["Sensor data","Robot's kinematic and dynamic structure as XML","Path plans","Camera calibration"], ans:1, exp:"URDF (Unified Robot Description Format) is an XML format describing a robot's links, joints, visuals and collision geometry.", topic:"Robot Modelling"},
  ],
  cv:[
    {q:"<code>YOLO</code> architecture is?", opts:["Two-stage detector","Single-stage detector predicting boxes+classes in one pass","A segmentation model","Feature pyramid only"], ans:1, exp:"YOLO divides the image into grids and predicts bounding boxes + classes in a single forward pass — very fast.", topic:"Object Detection"},
    {q:"<code>Homography</code> in computer vision is?", opts:["A type of filter","A 3×3 matrix mapping points between two planes","A gradient operation","A loss function"], ans:1, exp:"Homography H maps points from one plane/view to another — used in image stitching, AR and perspective correction.", topic:"Geometry"},
    {q:"<code>Optical flow</code> estimates?", opts:["Camera intrinsics","Per-pixel motion between consecutive frames","Depth from single image","Object class"], ans:1, exp:"Optical flow computes apparent pixel motion between frames — used for tracking, action recognition and visual odometry.", topic:"Motion"},
    {q:"<code>Epipolar geometry</code> is used in?", opts:["Object detection","Stereo vision — constraining correspondences between two views","Image segmentation","Feature extraction"], ans:1, exp:"Epipolar geometry describes the geometric relationship between two camera views. Epipolar lines constrain matching point locations.", topic:"Stereo Vision"},
  ],
  ctrl:[
    {q:"In a <code>PID controller</code>, Derivative term?", opts:["Eliminates steady-state error","Damps oscillations by responding to rate of change","Speeds up response","Increases overshoot"], ans:1, exp:"D = Kd·(de/dt). Predicts future error trend, reducing overshoot and oscillation by damping the system.", topic:"PID Control"},
    {q:"<code>Kalman Filter</code> combines?", opts:["Sensor data only","Prediction model + noisy measurements optimally","Raw sensors only","Camera and GPS only"], ans:1, exp:"Kalman Filter: predict (motion model) + update (measurement). Optimally fuses both assuming Gaussian noise.", topic:"State Estimation"},
    {q:"<code>Lyapunov stability</code> method?", opts:["Ensures fast response","Energy-like function proves stability without solving ODEs","Maximises speed","Reduces noise"], ans:1, exp:"Find positive-definite V(x) whose time derivative is negative-definite → system is asymptotically stable.", topic:"Stability"},
  ],
  path:[
    {q:"<code>A* algorithm</code> uses?", opts:["g(n) only","f(n) = g(n) + h(n) — cost + heuristic estimate","h(n) only","Random walk"], ans:1, exp:"A* evaluates f(n)=g(n)+h(n). g(n)=actual cost; h(n)=heuristic to goal. Admissible h ensures optimal path.", topic:"Search Algorithms"},
    {q:"<code>RRT</code> (Rapidly-exploring Random Tree) is good for?", opts:["Grid-based navigation","High-dimensional continuous configuration spaces","Graph search","Convex environments only"], ans:1, exp:"RRT builds a tree by sampling random configs and extending toward them — efficient for high-dim spaces like robot arms.", topic:"Motion Planning"},
    {q:"<code>SLAM</code> solves which problem?", opts:["Object detection","Simultaneously building a map and localising within it","Path optimisation","Sensor calibration"], ans:1, exp:"SLAM estimates robot pose and builds a map concurrently using sensor observations.", topic:"SLAM"},
  ],
  edge:[
    {q:"<code>TensorFlow Lite</code> is designed for?", opts:["Cloud inference","On-device/edge inference with low latency and memory","Training large models","Distributed computing"], ans:1, exp:"TFLite is optimised for mobile and embedded devices: quantisation support, GPU/Edge TPU delegates, tiny footprint.", topic:"Edge AI"},
    {q:"<code>INT8 quantisation</code> reduces model size by roughly?", opts:["2×","4× (FP32 → INT8)","8×","10×"], ans:1, exp:"INT8 quantisation converts FP32 weights to 8-bit integers — ~4× smaller model and faster inference with minimal accuracy loss.", topic:"Quantisation"},
  ],
  sensor:[
    {q:"<code>IMU</code> measures?", opts:["Distance to objects","Linear acceleration and angular velocity","GPS position","Camera depth"], ans:1, exp:"IMU combines accelerometer (linear accel) and gyroscope (angular rate). Often includes magnetometer for heading.", topic:"Sensors"},
    {q:"<code>LiDAR</code> generates?", opts:["2D images","3D point clouds by measuring time-of-flight of laser pulses","Audio signals","Magnetic field maps"], ans:1, exp:"LiDAR emits laser pulses and measures return time → 3D point cloud with distance + intensity data.", topic:"Sensors"},
  ],
};

/* ═══════════════════════════════════════════════════
   APTITUDE QUESTIONS (shared across tracks)
═══════════════════════════════════════════════════ */
const APT = {
  quant:[
    {q:"A data centre has 240 servers. 15% fail. How many remain?",          opts:["200","204","196","208"],  ans:1, exp:"240 × 0.85 = 204 operational servers."},
    {q:"Model accuracy improves 72% → 90%. Percentage increase?",             opts:["18%","22%","25%","28%"],  ans:2, exp:"(90−72)/72 × 100 = 18/72 × 100 = 25%."},
    {q:"80/20 train-test split on 1000 rows. Test sample count?",             opts:["80","200","100","180"],   ans:1, exp:"1000 × 0.20 = 200 test samples."},
    {q:"Find next: 2, 6, 18, 54, ___",                                        opts:["108","162","216","81"],   ans:1, exp:"×3 geometric sequence: 54 × 3 = 162."},
    {q:"If a pipeline runs in 4h alone or 6h alone with two workers, together?",opts:["2.4h","2h","3h","2.8h"],ans:0, exp:"Combined rate = 1/4+1/6 = 5/12/h. Time = 12/5 = 2.4h."},
  ],
  logical:[
    {q:"All models overfit. This is a model. Therefore it ___.",               opts:["May overfit","Definitely overfits","Doesn't overfit","Cannot determine"], ans:1, exp:"Classic syllogism: All A→B, X is A → X is B. Valid deductive reasoning."},
    {q:"If A→B and B→C, which must be true?",                                  opts:["C→A","A→C","B→A","C→B"],  ans:1, exp:"Transitivity of implication: A→B and B→C implies A→C."},
    {q:"What comes next in the Fibonacci: 1, 1, 2, 3, 5, 8, ___?",            opts:["11","12","13","14"],       ans:2, exp:"Fibonacci: each term = sum of two preceding. 5+8=13."},
    {q:"A>B, A>C, D>C. Who could be shortest?",                                opts:["A","D","Cannot determine","A and D"], ans:2, exp:"We know A>B, A>C, D>C, but B vs C vs D is unknown — cannot determine the shortest."},
  ],
  di:[
    {q:"Q1:100, Q2:150, Q3:120, Q4:180. Q3 as % of annual sales?",            opts:["21.8%","22%","20%","24%"], ans:0, exp:"Total=550. 120/550×100=21.8%."},
    {q:"Model A: P=0.8, R=0.6. Model B: P=0.7, R=0.8. Which has higher F1?",  opts:["Model A","Model B","Equal","Cannot determine"], ans:1, exp:"F1_A=2×.8×.6/1.4≈.686. F1_B=2×.7×.8/1.5≈.747. Model B wins."},
    {q:"Users grew 200% YoY. 2022 = 50K. 2023 = ?",                           opts:["100K","150K","250K","200K"], ans:1, exp:"200% increase = +100K. Total = 50K+100K=150K. (200% increase ≠ 200% of original.)"},
  ],
};

/* ═══════════════════════════════════════════════════
   INTERVIEW QUESTIONS
═══════════════════════════════════════════════════ */
const IQS = {
  ds_all:[
    {co:"Google",    type:"Technical",  q:"Design a real-time fraud detection ML pipeline for 1M transactions/day.",                                           hints:["Feature engineering from transaction patterns","Real-time scoring: latency < 200ms","Handle class imbalance (fraud is rare ~0.1%)","Model drift monitoring","Explainability for compliance"]},
    {co:"Amazon",    type:"Behavioral", q:"Tell me about a time you made a data-driven decision with incomplete or conflicting data.",                          hints:["STAR format: Situation, Task, Action, Result","How you quantified uncertainty","Stakeholder communication","Bias for action with caveats","What you learned"]},
    {co:"Meta",      type:"Case Study", q:"Design an experiment to measure if a new Feed algorithm improves 'meaningful social interactions'.",                hints:["Define 'meaningful' — comments, shares vs reactions","A/B test design with proper randomisation unit","Novelty effect mitigation period","Network interference handling","Guardrail metrics to protect engagement"]},
  ],
  ds_tech:[{co:"OpenAI",   type:"Technical",  q:"Derive scaled dot-product attention and explain why we divide by √d.",                                       hints:["Q,K,V from linear projections","Attention(Q,K,V)=softmax(QKᵀ/√d)V","Without scaling, softmax saturates for large d","Multi-head: h independent heads concatenated","Complexity O(n²d)"]}],
  ds_beh: [{co:"Apple",    type:"Behavioral", q:"Describe a time you disagreed with your team's technical approach. What did you do?",                        hints:["Data/evidence-backed conviction","Collaborative resolution","Acknowledge others' perspectives","Outcome of the disagreement","What you would do differently"]}],
  ds_case:[{co:"Netflix",  type:"Case Study", q:"Balance exploration vs exploitation in Netflix's recommendation system.",                                    hints:["Multi-armed bandit framework","Epsilon-greedy, Thompson sampling, UCB","Contextual bandits for personalisation","A/B testing the exploration rate","User segment-specific strategies"]}],
  ds_hr:  [{co:"Startup",  type:"HR",         q:"Where do you see yourself in 5 years, and how does this AI/DS role fit your journey?",                      hints:["Show direction and ambition","Connect to company's mission","Specific skills to develop","Be authentic","Express domain curiosity and passion"]}],

  da_all:[
    {co:"Deloitte",  type:"Technical",  q:"Walk through building an end-to-end sales performance dashboard in Power BI from raw transaction data.",           hints:["Data model: star schema, fact/dimension tables","Power Query for ETL and cleaning","DAX measures vs calculated columns","Drill-through, bookmarks, row-level security","Performance optimisation: aggregations, query reduction"]},
    {co:"McKinsey",  type:"Case Study", q:"An e-commerce company's conversion rate dropped 15% last month. Diagnose the issue.",                             hints:["Segment by device, region, traffic source, product","Check funnel: landing → cart → checkout step by step","Rule out tracking/data pipeline issues first","Correlate with external events, campaigns, releases","Build hypothesis tree, validate with data"]},
    {co:"Google",    type:"Behavioral", q:"Tell me about a time you translated a complex dataset into a compelling story for non-technical stakeholders.",    hints:["STAR format","What the insight was and why it mattered","How you simplified without losing accuracy","Visual and narrative choices made","Impact on the business decision"]},
  ],
  da_tech:[{co:"Microsoft",type:"Technical",  q:"Explain DAX CALCULATE with a complex time intelligence example.",                                           hints:["CALCULATE modifies filter context","DATEADD, SAMEPERIODLASTYEAR, TOTALYTD","REMOVEFILTERS / ALL to clear existing filters","ALL vs ALLEXCEPT differences","Performance implications of CALCULATE chains"]}],
  da_case:[{co:"BCG",      type:"Case Study", q:"Design a KPI framework to measure the health of a subscription business.",                                  hints:["MRR/ARR, churn rate, NRR (Net Revenue Retention)","LTV:CAC ratio — what's healthy for your segment","Activation, engagement, retention funnel","Cohort analysis for LTV measurement","Leading vs lagging indicators distinction"]}],
  da_beh: [{co:"Accenture",type:"Behavioral", q:"Describe when your analysis contradicted leadership's assumption. How did you handle it?",                  hints:["Confidence in data, diplomatic delivery","Prepare supporting evidence","Frame as 'here is what the data shows'","Outcome and final decision","What you'd do differently"]}],
  da_hr:  [{co:"KPMG",     type:"HR",         q:"Why data analytics specifically, and what area excites you most?",                                          hints:["Genuine passion — be specific","Specific domain: supply chain, finance, marketing, product","A real-world example that inspired you","Link to company's analytics use cases","Career trajectory in analytics"]}],

  rb_all:[
    {co:"Boston Dynamics",type:"Technical",  q:"Design a ROS2-based perception pipeline for a mobile robot navigating a dynamic warehouse.",                 hints:["Sensor suite: LiDAR + RGB-D camera + IMU","Sensor fusion with EKF for localisation","Nav2: costmaps, local/global planners, recovery","Dynamic obstacle handling: DWA or TEB planner","Real-time constraints and QoS settings"]},
    {co:"Tesla",          type:"Technical",  q:"A robotic arm shows steady-state error and overshoot with your current PID. How do you fix it?",             hints:["Steady-state error → increase Ki (integral gain)","Overshoot → increase Kd (derivative) or reduce Kp","Systematic tuning: Ziegler-Nichols method","Consider feed-forward term for known dynamics","Anti-windup for integral saturation prevention"]},
    {co:"Waymo",          type:"Case Study", q:"Design a complete SLAM system for an indoor delivery robot.",                                                hints:["Sensors: LiDAR + wheel odometry + IMU","Algorithm: GMapping, Cartographer, or RTAB-Map","Loop closure — why it matters and how it works","Map representation: occupancy grid vs feature map","ROS2 Nav2 integration and lifecycle management"]},
  ],
  rb_tech:[{co:"ABB Robotics",type:"Technical",  q:"Explain Extended Kalman Filter (EKF) and when it fails.",                                              hints:["EKF linearises non-linear system via Jacobian","Predict: x̂⁻=f(x), P⁻=FPFᵀ+Q","Update: K=P⁻Hᵀ(HP⁻Hᵀ+R)⁻¹","Fails with highly non-linear systems → use UKF or particle filter","Computational cost of Jacobian computation"]}],
  rb_sys: [{co:"Agility Robotics",type:"System Design",q:"Design an edge AI inference system for real-time object detection without cloud connectivity.",  hints:["Model: YOLOv8 quantised to INT8","Hardware: Jetson Orin or Intel NCS2","TensorRT / OpenVINO for optimisation","Camera pipeline: V4L2 → pre-process → inference","Fallback strategy when detection confidence is low"]}],
  rb_beh: [{co:"iRobot",        type:"Behavioral", q:"Describe a time a robot prototype failed in testing. How did you debug it?",                         hints:["Systematic: reproduce → isolate → hypothesis → verify","ROS bag recording for offline replay and analysis","Visualisation tools: RViz, PlotJuggler, rqt","Root cause: hardware, software, or environment?","What safeguards or monitoring you added afterward"]}],
  rb_hr:  [{co:"Nuro",          type:"HR",         q:"Why robotics specifically, and what unsolved problem excites you most?",                              hints:["Genuine passion — be specific","Real-world impact: healthcare, logistics, accessibility","Unsolved challenge: manipulation, outdoor SLAM, social robotics","Connect to company's mission and product","Research or personal projects you've worked on"]}],
};

/* ═══════════════════════════════════════════════════
   FLASHCARD DECKS
═══════════════════════════════════════════════════ */
const FC_DECKS = {
  ds:[
    {cat:"Machine Learning", q:"What is the Curse of Dimensionality?",             a:"As dimensions grow, data becomes sparse and distances lose meaning. Models need exponentially more data. Solutions: PCA, feature selection, regularisation.",     hint:"How do points behave in 2D vs 1000D?"},
    {cat:"Statistics",       q:"Type I vs Type II error?",                          a:"Type I (α): False Positive — reject true H₀. Type II (β): False Negative — fail to reject false H₀. Power = 1 − β.",                                            hint:"'Crying wolf' vs 'missing the wolf'"},
    {cat:"Deep Learning",    q:"Vanishing gradient — cause and solutions?",         a:"Gradients shrink exponentially through deep layers. Solutions: ReLU, batch normalisation, residual connections (ResNet), LSTMs for sequences.",                  hint:"Multiplying many values < 1 repeatedly"},
    {cat:"SQL",              q:"What is a window function?",                        a:"Performs calculations over related rows without collapsing them. Uses OVER() with PARTITION BY and ORDER BY. e.g., ROW_NUMBER(), RANK(), LAG(), LEAD().",          hint:"Like GROUP BY but keeps all rows"},
    {cat:"ML",               q:"Bagging vs Boosting?",                              a:"Bagging: parallel training on bootstrap samples → reduces variance (Random Forest). Boosting: sequential, each model corrects errors → reduces both (XGBoost).",   hint:"Parallel average vs sequential error correction"},
    {cat:"Statistics",       q:"What is multicollinearity?",                        a:"High correlation between predictor variables makes coefficient estimates unstable. Detected via VIF > 10. Solutions: PCA, drop features, Ridge regression.",       hint:"When predictors move together"},
    {cat:"Deep Learning",    q:"LSTM vs GRU?",                                      a:"LSTM: cell state + hidden state, three gates. GRU: simpler with update/reset gates only, fewer parameters. Both solve vanishing gradients in RNNs.",              hint:"GRU = streamlined LSTM"},
    {cat:"ML",               q:"L1 vs L2 regularisation?",                         a:"L1 (Lasso): λΣ|w| — promotes sparsity, can zero features. L2 (Ridge): λΣw² — shrinks all weights, handles correlated features. ElasticNet combines both.",        hint:"L1=sparse; L2=small values"},
  ],
  da:[
    {cat:"Power BI",   q:"What is CALCULATE in DAX?",                              a:"CALCULATE(expr, filter1,...) evaluates the expression in a modified filter context. Most powerful and frequently used DAX function.",                             hint:"Context-modifying function"},
    {cat:"Analytics",  q:"What is Simpson's Paradox?",                             a:"A trend in aggregate data reverses when disaggregated by a subgroup. Always segment by confounding variables before drawing conclusions.",                       hint:"Ice cream + crime — both caused by summer heat"},
    {cat:"Tableau",    q:"FIXED vs INCLUDE vs EXCLUDE LOD?",                       a:"FIXED: compute at specified level, ignore view. INCLUDE: add dimension to view level. EXCLUDE: remove dimension from view level.",                              hint:"FIXED is most commonly used in practice"},
    {cat:"SQL",        q:"What is a cohort analysis?",                             a:"Groups users by a shared first event (e.g., signup month) and tracks their behaviour over time. Built with DATEDIFF and first-event date joins.",               hint:"Track users from their starting point"},
    {cat:"BI",         q:"Fact table vs Dimension table?",                         a:"Fact table: quantitative measures (sales, clicks) + foreign keys. Dimension table: descriptive attributes (product, region, date). Star schema for analytics.",   hint:"Facts are numbers; dimensions describe them"},
    {cat:"Statistics", q:"What is A/B testing?",                                   a:"Controlled experiment: randomly split users into control (A) and treatment (B). Measure statistically significant difference in target metric.",                 hint:"One change, two groups, statistical test"},
    {cat:"Excel",      q:"XLOOKUP vs VLOOKUP?",                                    a:"XLOOKUP: search any direction, return arrays, handles errors natively, not limited to first column. VLOOKUP: right-only, breaks on column insertions.",           hint:"XLOOKUP is VLOOKUP's full modern replacement"},
    {cat:"Analytics",  q:"Normalisation vs Standardisation?",                     a:"Normalisation: scale to [0,1] = (x−min)/(max−min). Standardisation: zero mean, unit variance = (x−μ)/σ. Use standardisation for normal-assumption algorithms.", hint:"Min-max vs z-score"},
  ],
  rb:[
    {cat:"ROS2",         q:"Topic vs Service vs Action in ROS2?",                  a:"Topic: async pub/sub for continuous streams. Service: sync request/response for discrete actions. Action: long-running tasks with feedback and cancellation.",   hint:"Stream vs call vs long task"},
    {cat:"Control",      q:"What does the PID derivative term do?",                a:"D = Kd·(de/dt). Responds to rate of change of error — damps oscillations and reduces overshoot. Too high → amplifies noise.",                                   hint:"Predicts where error is heading"},
    {cat:"Vision",       q:"Pinhole camera model?",                                a:"Projects 3D point (X,Y,Z) to 2D image: x=f·X/Z, y=f·Y/Z. Intrinsic matrix K encodes focal lengths (fx,fy) and principal point (cx,cy).",                       hint:"Focal length controls field of view"},
    {cat:"SLAM",         q:"What is loop closure in SLAM?",                        a:"When the robot recognises a previously visited place, it corrects accumulated drift in the pose estimate and map. Without it, SLAM drifts unboundedly.",           hint:"'I've been here before' — corrects drift"},
    {cat:"Path Planning",q:"A* vs Dijkstra?",                                      a:"Dijkstra: explores all nodes by cost g(n). A*: adds heuristic h(n) to guide search toward goal → f(n)=g(n)+h(n). Faster with admissible heuristic.",           hint:"A* = Dijkstra + directional guidance"},
    {cat:"Kalman Filter",q:"Predict vs Update step in Kalman?",                    a:"Predict: propagate state and covariance through motion model (x̂⁻, P⁻). Update: incorporate measurement to correct estimate using Kalman gain K.",              hint:"Predict with model, correct with sensor data"},
    {cat:"Edge AI",      q:"What is TensorRT?",                                    a:"NVIDIA's SDK for optimising deep learning inference: layer fusion, kernel auto-tuning, INT8/FP16 quantisation. Reduces latency and memory for real-time systems.", hint:"NVIDIA's inference optimiser for deployment"},
    {cat:"Sensors",      q:"What is sensor fusion?",                               a:"Combining data from multiple sensors (LiDAR+camera+IMU) to get more accurate, robust state estimates than any single sensor. Methods: Kalman, particle filter.",  hint:"Multiple imperfect sensors → one better estimate"},
  ],
};
