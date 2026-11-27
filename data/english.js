(function () {
  var A = makeAdder('english');
  var G = 'Grammar';
  var V = 'Vocabulary';
  var T = 'Translation';
  var W = 'Composition';

  /* ================= Grammar ================= */
  A.sh(G, 'Correct the following sentences.', `
<table class="t"><tr><th>Incorrect</th><th>Correct</th><th>Rule</th></tr>
<tr><td>He is senior than me.</td><td>He is senior <b>to</b> me.</td><td>senior/junior/superior/inferior/prefer take “to”</td></tr>
<tr><td>I am used to work hard.</td><td>I am used to <b>working</b> hard.</td><td>be used to + V-ing</td></tr>
<tr><td>One of my friend is a doctor.</td><td>One of my <b>friends</b> is a doctor.</td><td>one of + plural noun + singular verb</td></tr>
<tr><td>He has been ill since three days.</td><td>He has been ill <b>for</b> three days.</td><td>for + period; since + point of time</td></tr>
<tr><td>The news are true.</td><td>The news <b>is</b> true.</td><td>news, information, furniture — singular</td></tr>
<tr><td>Each of the boys have a pen.</td><td>Each of the boys <b>has</b> a pen.</td><td>each/every/either/neither → singular verb</td></tr>
<tr><td>He prevented me to go.</td><td>He prevented me <b>from going</b>.</td><td>prevent/prohibit + from + V-ing</td></tr>
<tr><td>I look forward to meet you.</td><td>I look forward to <b>meeting</b> you.</td><td>look forward to + V-ing</td></tr>
<tr><td>No sooner had he left when it rained.</td><td>No sooner had he left <b>than</b> it rained.</td><td>No sooner…than; Hardly/Scarcely…when</td></tr>
<tr><td>He is one of the best student.</td><td>He is one of the best <b>students</b>.</td><td>superlative + plural noun</td></tr>
<tr><td>I have seen him yesterday.</td><td>I <b>saw</b> him yesterday.</td><td>past time adverb → past simple</td></tr>
<tr><td>Neither Rahim nor his friends was present.</td><td>…his friends <b>were</b> present.</td><td>verb agrees with the nearer subject</td></tr>
<tr><td>He gave me an advice.</td><td>He gave me <b>a piece of</b> advice. / He gave me advice.</td><td>advice is uncountable</td></tr>
<tr><td>Let him to go.</td><td>Let him <b>go</b>.</td><td>let + object + bare infinitive</td></tr>
<tr><td>He is an university teacher.</td><td>He is <b>a</b> university teacher.</td><td>“u” sounds “ju” → a</td></tr>
<tr><td>It is an one-way road.</td><td>It is <b>a</b> one-way road.</td><td>“one” sounds “w” → a</td></tr>
<tr><td>He is an honest man. (✓) / He is a honest man. (✗)</td><td>an honest man</td><td>silent “h” → an</td></tr></table>`);

  A.sh(G, 'Change the voice.', `
<table class="t"><tr><th>Active</th><th>Passive</th></tr>
<tr><td>People speak English all over the world.</td><td>English is spoken all over the world.</td></tr>
<tr><td>The teacher is teaching ICT.</td><td>ICT is being taught by the teacher.</td></tr>
<tr><td>He has written a letter.</td><td>A letter has been written by him.</td></tr>
<tr><td>Who did this?</td><td>By whom was this done?</td></tr>
<tr><td>Open the door.</td><td>Let the door be opened.</td></tr>
<tr><td>Please help me.</td><td>You are requested to help me.</td></tr>
<tr><td>What are you doing?</td><td>What is being done by you?</td></tr>
<tr><td>They will finish the work.</td><td>The work will be finished by them.</td></tr>
<tr><td>I know him.</td><td>He is known to me.</td></tr>
<tr><td>The news surprised me.</td><td>I was surprised at the news.</td></tr></table>`);

  A.sh(G, 'Change the narration.', `
<table class="t"><tr><th>Direct</th><th>Indirect</th></tr>
<tr><td>He said, “I am ill.”</td><td>He said that he was ill.</td></tr>
<tr><td>She said to me, “I will help you tomorrow.”</td><td>She told me that she would help me the next day.</td></tr>
<tr><td>The teacher said, “The earth moves round the sun.”</td><td>The teacher said that the earth moves round the sun. (universal truth — tense unchanged)</td></tr>
<tr><td>He said to me, “Where do you live?”</td><td>He asked me where I lived.</td></tr>
<tr><td>Rina said to Mina, “Are you coming?”</td><td>Rina asked Mina if/whether she was coming.</td></tr>
<tr><td>The teacher said to the boys, “Don’t make a noise.”</td><td>The teacher told/forbade the boys not to make a noise.</td></tr>
<tr><td>He said, “Let us go out.”</td><td>He proposed/suggested that they should go out.</td></tr>
<tr><td>He said, “Alas! I am undone.”</td><td>He exclaimed with sorrow that he was undone.</td></tr>
<tr><td>She said, “May you be happy!”</td><td>She wished that I might be happy.</td></tr></table>`);

  A.sh(G, 'Transform the sentences as directed (Simple ↔ Complex ↔ Compound; Degree; Affirmative ↔ Negative).', `
<ul>
<li><b>Simple:</b> Being ill, he could not attend the class.<br><b>Complex:</b> As he was ill, he could not attend the class.<br><b>Compound:</b> He was ill and so he could not attend the class.</li>
<li><b>Simple:</b> In spite of his poverty, he is honest.<br><b>Complex:</b> Though he is poor, he is honest.<br><b>Compound:</b> He is poor but he is honest.</li>
<li><b>Simple:</b> He worked hard to pass the exam.<br><b>Complex:</b> He worked hard so that he could pass the exam.</li>
<li><b>Positive:</b> No other boy in the class is as tall as Karim.<br><b>Comparative:</b> Karim is taller than any other boy in the class.<br><b>Superlative:</b> Karim is the tallest boy in the class.</li>
<li><b>Affirmative:</b> Only Allah can help us. → <b>Negative:</b> None but Allah can help us.</li>
<li><b>Affirmative:</b> He is always punctual. → <b>Negative:</b> He is never late.</li>
<li><b>Assertive:</b> Everybody loves flowers. → <b>Interrogative:</b> Who does not love flowers?</li>
</ul>`);

  A.sh(G, 'Fill in the blanks with appropriate prepositions (appropriate prepositions list).', `
<table class="t"><tr><th>Phrase</th><th>Example</th></tr>
<tr><td>abide <b>by</b></td><td>We must abide by the rules.</td></tr>
<tr><td>accused <b>of</b></td><td>He was accused of theft.</td></tr>
<tr><td>absorbed <b>in</b></td><td>She was absorbed in reading.</td></tr>
<tr><td>aware <b>of</b> / capable <b>of</b></td><td>I am aware of the problem.</td></tr>
<tr><td>comply <b>with</b></td><td>You must comply with the order.</td></tr>
<tr><td>congratulate <b>on</b></td><td>I congratulate you on your success.</td></tr>
<tr><td>die <b>of</b> (disease) / die <b>from</b> (cause)</td><td>He died of cholera. He died from overwork.</td></tr>
<tr><td>divide <b>between</b> (two) / <b>among</b> (more)</td><td>Divide the mangoes among the boys.</td></tr>
<tr><td>angry <b>with</b> (person) / <b>at</b> (thing)</td><td>He is angry with me / at my conduct.</td></tr>
<tr><td>insist <b>on</b> / depend <b>on</b></td><td>He insisted on going.</td></tr>
<tr><td>good <b>at</b> / weak <b>in</b></td><td>She is good at English but weak in Math.</td></tr>
<tr><td>Bangladesh is rich <b>in</b> natural resources.</td><td>—</td></tr></table>`);

  /* ================= Vocabulary ================= */
  A.sh(V, 'Synonyms and antonyms.', `
<table class="t"><tr><th>Word</th><th>Synonym</th><th>Antonym</th></tr>
<tr><td>Abandon</td><td>Forsake, desert</td><td>Keep, retain</td></tr>
<tr><td>Candid</td><td>Frank, open</td><td>Secretive</td></tr>
<tr><td>Diligent</td><td>Industrious, hardworking</td><td>Lazy</td></tr>
<tr><td>Obsolete</td><td>Outdated</td><td>Modern, current</td></tr>
<tr><td>Lucid</td><td>Clear</td><td>Obscure, vague</td></tr>
<tr><td>Benevolent</td><td>Kind, generous</td><td>Cruel, malevolent</td></tr>
<tr><td>Ephemeral</td><td>Short-lived, transient</td><td>Permanent, eternal</td></tr>
<tr><td>Affluent</td><td>Rich, wealthy</td><td>Poor</td></tr>
<tr><td>Expand</td><td>Enlarge</td><td>Contract, shrink</td></tr>
<tr><td>Transparent</td><td>Clear</td><td>Opaque</td></tr>
<tr><td>Optimist</td><td>—</td><td>Pessimist</td></tr>
<tr><td>Vivid</td><td>Bright, clear</td><td>Dull</td></tr>
<tr><td>Hostile</td><td>Unfriendly</td><td>Friendly</td></tr>
<tr><td>Meagre</td><td>Scanty</td><td>Abundant, ample</td></tr></table>`);

  A.sh(V, 'Meanings of idioms and phrases.', `
<table class="t"><tr><th>Idiom</th><th>Meaning</th><th>Sentence</th></tr>
<tr><td>A bolt from the blue</td><td>sudden unexpected event</td><td>His death was a bolt from the blue.</td></tr>
<tr><td>At sixes and sevens</td><td>in disorder</td><td>The room was at sixes and sevens.</td></tr>
<tr><td>Bell the cat</td><td>to take a great risk</td><td>Who will bell the cat?</td></tr>
<tr><td>Break the ice</td><td>to start a conversation</td><td>The teacher broke the ice with a joke.</td></tr>
<tr><td>Call a spade a spade</td><td>to speak frankly</td><td>He always calls a spade a spade.</td></tr>
<tr><td>Once in a blue moon</td><td>very rarely</td><td>He visits us once in a blue moon.</td></tr>
<tr><td>By hook or by crook</td><td>by any means</td><td>He wants to win by hook or by crook.</td></tr>
<tr><td>Red-letter day</td><td>memorable day</td><td>16 December is a red-letter day for us.</td></tr>
<tr><td>Hold water</td><td>to be valid</td><td>Your argument does not hold water.</td></tr>
<tr><td>In black and white</td><td>in writing</td><td>Give me the offer in black and white.</td></tr>
<tr><td>Apple of discord</td><td>cause of quarrel</td><td>The land was the apple of discord.</td></tr>
<tr><td>Burn the midnight oil</td><td>to study/work till late night</td><td>Before exams, students burn the midnight oil.</td></tr></table>`);

  A.sh(V, 'One-word substitution.', `
<table class="t"><tr><th>Phrase</th><th>One word</th></tr>
<tr><td>One who knows everything</td><td>Omniscient</td></tr>
<tr><td>One who is present everywhere</td><td>Omnipresent</td></tr>
<tr><td>One who is all-powerful</td><td>Omnipotent</td></tr>
<tr><td>Writing that cannot be read</td><td>Illegible</td></tr>
<tr><td>Government by the people</td><td>Democracy</td></tr>
<tr><td>Study of birds</td><td>Ornithology</td></tr>
<tr><td>One who can speak two languages</td><td>Bilingual</td></tr>
<tr><td>That which cannot be avoided</td><td>Inevitable</td></tr>
<tr><td>A person who does not believe in God</td><td>Atheist</td></tr>
<tr><td>Life history written by oneself</td><td>Autobiography</td></tr>
<tr><td>That which cannot be corrected</td><td>Incorrigible</td></tr>
<tr><td>A place where books are kept</td><td>Library</td></tr>
<tr><td>Fear of water</td><td>Hydrophobia</td></tr></table>`);

  /* ================= Translation ================= */
  A.sh(T, 'Translate into English.', `
<table class="t"><tr><th>বাংলা</th><th>English</th></tr>
<tr><td>শিক্ষাই জাতির মেরুদণ্ড।</td><td>Education is the backbone of a nation.</td></tr>
<tr><td>সে দুই দিন ধরে জ্বরে ভুগছে।</td><td>He has been suffering from fever for two days.</td></tr>
<tr><td>ট্রেন ছাড়ার আগেই আমরা স্টেশনে পৌঁছালাম।</td><td>We had reached the station before the train left.</td></tr>
<tr><td>যদি আমি পাখি হতাম!</td><td>Had I been a bird! / Would that I were a bird!</td></tr>
<tr><td>সূর্য পূর্ব দিকে ওঠে।</td><td>The sun rises in the east.</td></tr>
<tr><td>অনেক দিন তোমাকে দেখি না।</td><td>I have not seen you for a long time.</td></tr>
<tr><td>পরিশ্রম করলে তুমি সফল হবে।</td><td>If you work hard, you will succeed.</td></tr>
<tr><td>ডাক্তার আসার আগেই রোগীটি মারা গেল।</td><td>The patient had died before the doctor came.</td></tr>
<tr><td>তার বয়স দশ বছর।</td><td>He is ten years old.</td></tr>
<tr><td>আমি তাকে চিনি না।</td><td>I do not know him.</td></tr>
<tr><td>বৃষ্টি হতে পারে।</td><td>It may rain.</td></tr>
<tr><td>কম্পিউটার আধুনিক বিজ্ঞানের এক বিস্ময়কর আবিষ্কার।</td><td>The computer is a wonderful invention of modern science.</td></tr>
<tr><td>তথ্যপ্রযুক্তি পৃথিবীকে বিশ্বগ্রামে পরিণত করেছে।</td><td>ICT has turned the world into a global village.</td></tr>
<tr><td>বাংলাদেশ একটি নদীমাতৃক দেশ।</td><td>Bangladesh is a riverine country.</td></tr>
<tr><td>সময় ও স্রোত কারও জন্য অপেক্ষা করে না।</td><td>Time and tide wait for none.</td></tr></table>`);

  /* ================= Composition ================= */
  A.w(W, 'Write a paragraph on “Use of ICT in Education” (about 150 words).', `
<p><b>Use of ICT in Education</b></p>
<p>ICT (Information and Communication Technology) has brought a revolutionary change in the field of education. It refers to the use of computers, the internet, multimedia and mobile devices to collect, store, process and share information. Nowadays multimedia classrooms make lessons interesting and easy to understand through pictures, videos and animations. Students can learn anytime and anywhere through e-learning platforms, online classes and digital textbooks. Teachers can prepare digital content, assess students quickly and keep records using software. Admission, registration and publication of results are now done online, which saves time and money. ICT also helps students develop creativity, problem-solving and programming skills needed in the modern job market. However, lack of trained teachers, poor internet connection in rural areas and misuse of devices are major challenges. If these problems are solved, ICT can ensure quality education for all and help build a skilled and knowledge-based nation.</p>`);

  A.w(W, 'Write an application to the Principal of your college for the post of Assistant Teacher (ICT).', `
<p>26 November 2026</p>
<p>The Principal<br>ABC Public School and College<br>Gazipur</p>
<p><b>Subject: Application for the post of Assistant Teacher (ICT).</b></p>
<p>Sir,<br>
With due respect, I would like to state that I have come to know from an advertisement published in a national daily that some posts of Assistant Teacher are vacant in your institution. I offer myself as a candidate for the post of Assistant Teacher (ICT). My qualifications and experience are given below for your kind consideration.</p>
<p><b>Educational qualifications:</b> B.Sc. (Hons) and M.Sc. in Computer Science and Engineering from a recognised university with first class.</p>
<p><b>Skills:</b> C programming, HTML/CSS, database (SQL), networking, MS Office, multimedia content development and online teaching platforms.</p>
<p><b>Experience:</b> Two years of teaching experience as an ICT teacher at a reputed school and college.</p>
<p>I am fluent in both Bangla and English and believe that I can teach ICT in an effective and practical way. If I am given an opportunity, I shall try my best to discharge my duties sincerely and to your entire satisfaction.</p>
<p>Yours obediently,<br>ABC<br>Address: …<br>Mobile: …</p>
<p class="muted">Use your own real qualifications. If the exam prohibits writing your name, write “ABC”.</p>`);

  A.w(W, 'Write a paragraph on “The Internet” (about 150 words).', `
<p><b>Internet</b></p>
<p>The internet is a global network of computers connected with one another to share information. It began as ARPANET in the USA in 1969. Today it has become an essential part of our daily life. We can send emails, chat, make video calls, read newspapers, shop online, pay bills and take online classes with the help of the internet. Students can find information on any topic within seconds. Freelancers of Bangladesh earn foreign currency by working online. Telemedicine and e-governance services are also run through the internet. However, it has some bad sides too. Cybercrime, fake news, online fraud and internet addiction are increasing. Young people sometimes waste valuable time on social media. So we should use the internet carefully, wisely and ethically. If used properly, the internet is a blessing of modern science.</p>`);

  /* ================= MCQ ================= */
  A.m(G, 'He is senior ___ me.', ['than', 'to', 'from', 'of'], 1);
  A.m(G, 'I am used to ___ early.', ['get up', 'getting up', 'got up', 'gets up'], 1);
  A.m(G, 'He has been ill ___ Monday.', ['for', 'since', 'from', 'by'], 1);
  A.m(G, 'No sooner had he arrived ___ it started raining.', ['when', 'then', 'than', 'that'], 2);
  A.m(G, 'Each of the students ___ a laptop.', ['have', 'has', 'are having', 'were'], 1);
  A.m(G, 'He died ___ cholera.', ['from', 'with', 'of', 'by'], 2);
  A.m(G, 'He is ___ honest man.', ['a', 'an', 'the', 'no article'], 1);
  A.m(G, 'The passive form of “Who wrote this?” is—', ['Who was this written by?', 'By whom was this written?', 'By whom this was written?', 'Whom was this written?'], 1);
  A.m(G, '“The news ___ good.”', ['are', 'is', 'were', 'have'], 1);
  A.m(G, 'I look forward to ___ from you.', ['hear', 'hearing', 'heard', 'be heard'], 1);
  A.m(V, 'Synonym of “Diligent”:', ['Lazy', 'Industrious', 'Clever', 'Careless'], 1);
  A.m(V, 'Antonym of “Ephemeral”:', ['Temporary', 'Eternal', 'Brief', 'Quick'], 1);
  A.m(V, '“A bolt from the blue” means—', ['a lightning', 'a sudden unexpected event', 'a blue sky', 'good luck'], 1);
  A.m(V, 'One who knows everything—', ['Omnipotent', 'Omnipresent', 'Omniscient', 'Omnivorous'], 2);
  A.m(V, 'Study of birds is called—', ['Entomology', 'Ornithology', 'Zoology', 'Ichthyology'], 1);
  A.m(V, '“Once in a blue moon” means—', ['Very often', 'Very rarely', 'At night', 'Never'], 1);
})();
