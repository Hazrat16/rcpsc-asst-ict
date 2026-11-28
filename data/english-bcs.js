// English — topics repeated in recent BCS preliminary & written papers
(function () {
  var start = QA.length;
  var A = makeAdder('english');
  var G = 'Grammar';
  var V = 'Vocabulary';
  var C = 'Composition';
  var T = 'Translation';
  var L = 'Literature';

  /* ================= Grammar ================= */
  A.sh(G, 'Rules of Subject–Verb Agreement (with BCS-type examples).', `
<ol>
<li><b>Each / Every / Either / Neither / Everyone / Nobody</b> + singular verb — <i>Each of the boys <b>has</b> a pen.</i></li>
<li><b>Neither … nor / Either … or / Not only … but also:</b> verb agrees with the nearer subject — <i>Neither he nor I <b>am</b> guilty.</i></li>
<li><b>As well as / along with / together with / with:</b> verb agrees with the first subject — <i>The teacher, as well as the students, <b>was</b> present.</i></li>
<li><b>The number of</b> + singular; <b>A number of</b> + plural — <i>The number of students <b>is</b> 50. A number of students <b>are</b> absent.</i></li>
<li>Two nouns expressing one idea → singular — <i>Bread and butter <b>is</b> my favourite breakfast. Slow and steady <b>wins</b> the race.</i></li>
<li><b>The + adjective</b> (the rich, the poor) → plural — <i>The rich <b>are</b> not always happy.</i></li>
<li>Distance, money, time as a whole → singular — <i>Ten miles <b>is</b> a long distance.</i></li>
<li>News, Mathematics, Physics, Economics, Politics → singular — <i>Mathematics <b>is</b> my favourite subject.</i></li>
<li>Police, cattle, people, gentry → always plural — <i>The police <b>have</b> arrested the thief.</i></li>
<li>Furniture, information, advice, luggage, machinery, scenery, poetry → uncountable, singular, no “s”.</li>
<li><b>One of</b> + plural noun + singular verb — <i>One of my friends <b>is</b> a doctor.</i></li>
<li>Relative pronoun agrees with antecedent — <i>He is one of the best teachers who <b>have</b> served here.</i></li>
</ol>`);

  A.sh(G, 'Right form of verbs — important rules.', `
<table class="t"><tr><th>Structure</th><th>Rule</th><th>Example</th></tr>
<tr><td>It is time / high time</td><td>+ past indefinite</td><td>It is high time we <b>started</b> the work.</td></tr>
<tr><td>I wish / as if / as though</td><td>+ past (were for be)</td><td>I wish I <b>were</b> a bird. He talks as if he <b>knew</b> everything.</td></tr>
<tr><td>Would rather / had better</td><td>would rather + past (another subject); had better + V1</td><td>I would rather you <b>went</b> now. You had better <b>leave</b>.</td></tr>
<tr><td>Since (time)</td><td>main clause present perfect, since-clause past</td><td>It <b>has been</b> two years since he <b>left</b>.</td></tr>
<tr><td>Let / make / have / bid / see / hear</td><td>+ bare infinitive</td><td>Let him <b>go</b>. I saw him <b>dance</b>.</td></tr>
<tr><td>Look forward to / with a view to / be used to / object to / mind</td><td>+ V-ing</td><td>I look forward to <b>meeting</b> you.</td></tr>
<tr><td>Lest</td><td>+ should + V1</td><td>Walk fast lest you <b>should miss</b> the train.</td></tr>
<tr><td>No sooner … than / Hardly … when / Scarcely … when</td><td>past perfect … past</td><td>No sooner <b>had</b> he <b>come</b> than it <b>began</b> to rain.</td></tr>
<tr><td>Before / After</td><td>past perfect for the earlier action</td><td>The train <b>had left</b> before we <b>reached</b>.</td></tr>
<tr><td>Conditional 1</td><td>If + present, will + V1</td><td>If you work hard, you <b>will</b> succeed.</td></tr>
<tr><td>Conditional 2</td><td>If + past, would + V1</td><td>If I <b>were</b> rich, I would help the poor.</td></tr>
<tr><td>Conditional 3</td><td>If + past perfect, would have + V3</td><td>If he <b>had studied</b>, he <b>would have passed</b>.</td></tr>
<tr><td>Had (inversion)</td><td>Had + sub + V3, would have + V3</td><td>Had I known, I would have come.</td></tr>
<tr><td>Universal truth</td><td>present indefinite even in reported speech</td><td>He said that the sun <b>rises</b> in the east.</td></tr></table>`);

  A.sh(G, 'Correct the sentences (most common BCS errors).', `
<table class="t"><tr><th>Incorrect</th><th>Correct</th><th>Reason</th></tr>
<tr><td>I am hearing a noise.</td><td>I hear a noise.</td><td>Perception verbs not used in continuous</td></tr>
<tr><td>He gave me a good advice.</td><td>He gave me good advice / a piece of advice.</td><td>Uncountable</td></tr>
<tr><td>The furnitures are new.</td><td>The furniture is new.</td><td>Uncountable</td></tr>
<tr><td>He is more stronger than me.</td><td>He is stronger than I (am).</td><td>Double comparative</td></tr>
<tr><td>I have seen him yesterday.</td><td>I saw him yesterday.</td><td>Past time adverb → past tense</td></tr>
<tr><td>Despite of his illness, he came.</td><td>Despite his illness / In spite of his illness</td><td>“despite” takes no “of”</td></tr>
<tr><td>He is elder than me.</td><td>He is older than I.</td><td>“elder” is not used with “than”</td></tr>
<tr><td>Between you and I.</td><td>Between you and me.</td><td>Object after preposition</td></tr>
<tr><td>I and you will go.</td><td>You and I will go.</td><td>Order: 2nd, 3rd, 1st person (231)</td></tr>
<tr><td>He discussed about the matter.</td><td>He discussed the matter.</td><td>discuss is transitive</td></tr>
<tr><td>He married with her.</td><td>He married her.</td><td>No preposition</td></tr>
<tr><td>Return back the book.</td><td>Return the book.</td><td>Redundancy</td></tr>
<tr><td>He is good in English.</td><td>He is good at English.</td><td>Preposition</td></tr>
<tr><td>Unless you do not work hard, you will fail.</td><td>Unless you work hard, you will fail.</td><td>“unless” is already negative</td></tr>
<tr><td>Though he is poor but he is honest.</td><td>Though he is poor, he is honest.</td><td>Though … but not used together</td></tr>
<tr><td>He came here for to see me.</td><td>He came here to see me.</td><td>for + to not used</td></tr>
<tr><td>I prefer tea than coffee.</td><td>I prefer tea to coffee.</td><td>prefer … to</td></tr>
<tr><td>Scarcely had he left than she came.</td><td>Scarcely had he left when she came.</td><td>scarcely/hardly … when</td></tr>
<tr><td>Walk fast lest you will miss the bus.</td><td>… lest you should miss the bus.</td><td>lest … should</td></tr>
<tr><td>He has got a sad news.</td><td>He has got some sad news.</td><td>news is uncountable</td></tr>
<tr><td>I am waiting here since morning.</td><td>I have been waiting here since morning.</td><td>Perfect continuous with since/for</td></tr>
<tr><td>She is one of the best student.</td><td>She is one of the best students.</td><td>one of + plural</td></tr>
<tr><td>Each of the students have done it.</td><td>Each of the students has done it.</td><td>Each + singular</td></tr>
<tr><td>The cattle is grazing.</td><td>The cattle are grazing.</td><td>cattle is plural</td></tr></table>`);

  A.sh(G, 'Appropriate prepositions — BCS list (Group verbs & fixed prepositions).', `
<table class="t"><tr><th>Phrase</th><th>Phrase</th><th>Phrase</th></tr>
<tr><td>abide by</td><td>absorbed in</td><td>accused of</td></tr>
<tr><td>accustomed to</td><td>adhere to</td><td>afraid of</td></tr>
<tr><td>angry with (person) / at (thing)</td><td>apologise to sb for sth</td><td>averse to</td></tr>
<tr><td>aware of</td><td>beware of</td><td>blind of / in (one eye)</td></tr>
<tr><td>capable of</td><td>comply with</td><td>confident of</td></tr>
<tr><td>congratulate on</td><td>consist of</td><td>deprived of</td></tr>
<tr><td>devoid of</td><td>differ from (thing) / with (person)</td><td>eligible for</td></tr>
<tr><td>entitled to</td><td>fond of</td><td>free from</td></tr>
<tr><td>guilty of</td><td>indifferent to</td><td>insist on</td></tr>
<tr><td>jealous of</td><td>junior / senior / superior / inferior to</td><td>married to</td></tr>
<tr><td>prefer to</td><td>prevent from</td><td>proud of</td></tr>
<tr><td>refrain from</td><td>rely on</td><td>sympathy for / with</td></tr>
<tr><td>tired of (bored) / tired with (fatigue)</td><td>worthy of</td><td>yearn for</td></tr></table>
<p><b>Group verbs:</b> look after (take care of), look for (search), look into (investigate), look down upon (despise), look up to (respect), put off (postpone), put up with (tolerate), give up (quit), give in (surrender), carry on (continue), bring up (rear), call off (cancel), make out (understand), break out (start suddenly — war, fire, disease), run out of (exhaust), take after (resemble), turn down (reject).</p>`);

  A.sh(G, 'Clauses: Noun, Adjective and Adverbial clause — identify with examples.', `
<ul>
<li><b>Noun clause</b> (works as subject/object/complement): <i>What he said</i> is true. I know <i>that he is honest</i>. — introduced by that, what, whether, if, who, how, why.</li>
<li><b>Adjective (relative) clause</b> (qualifies a noun): The boy <i>who came here</i> is my brother. This is the house <i>where I was born</i>.</li>
<li><b>Adverbial clause</b> (time, place, reason, purpose, condition, concession, result): <i>When I reached</i>, the train had left. He failed <i>because he did not study</i>. <i>Though he is poor</i>, he is honest. He worked hard <i>so that he could pass</i>.</li>
</ul>`);

  A.sh(G, 'Rules of Narration (direct → indirect) with examples.', `
<ol>
<li>Reporting verb present/future → tense of reported speech unchanged.</li>
<li>Reporting verb past → present → past, past → past perfect, will → would, can → could, may → might.</li>
<li>Pronouns change according to the speaker/listener; this → that, here → there, now → then, today → that day, tomorrow → the next day, yesterday → the previous day, ago → before.</li>
<li><b>Interrogative:</b> said to → asked; yes/no question → if/whether; wh-question → wh-word; sentence becomes assertive.</li>
<li><b>Imperative:</b> said to → told/ordered/requested/advised + to + V1; “Let’s” → proposed/suggested that … should.</li>
<li><b>Optative:</b> → wished/prayed that … might. <b>Exclamatory:</b> → exclaimed with joy/sorrow that …</li>
</ol>
<table class="t"><tr><th>Direct</th><th>Indirect</th></tr>
<tr><td>He said to me, “Are you ill?”</td><td>He asked me if I was ill.</td></tr>
<tr><td>She said, “I am reading a book now.”</td><td>She said that she was reading a book then.</td></tr>
<tr><td>The teacher said to us, “Do not make a noise.”</td><td>The teacher told us not to make a noise.</td></tr>
<tr><td>He said, “Let us go out.”</td><td>He proposed that they should go out.</td></tr>
<tr><td>Mother said, “May you be happy!”</td><td>Mother prayed that I might be happy.</td></tr>
<tr><td>He said, “What a beautiful scene!”</td><td>He exclaimed with joy that it was a very beautiful scene.</td></tr>
<tr><td>He said, “I visited Cox’s Bazar yesterday.”</td><td>He said that he had visited Cox’s Bazar the previous day.</td></tr></table>`);

  A.sh(G, 'Voice change — rules and tricky examples.', `
<table class="t"><tr><th>Active</th><th>Passive</th></tr>
<tr><td>Who wrote Gitanjali?</td><td>By whom was Gitanjali written?</td></tr>
<tr><td>Open the door.</td><td>Let the door be opened.</td></tr>
<tr><td>Do not insult the poor.</td><td>Let the poor not be insulted.</td></tr>
<tr><td>People say that he is honest.</td><td>It is said that he is honest. / He is said to be honest.</td></tr>
<tr><td>I know him.</td><td>He is known to me.</td></tr>
<tr><td>The news surprised me.</td><td>I was surprised at the news.</td></tr>
<tr><td>His conduct pleased me.</td><td>I was pleased with his conduct.</td></tr>
<tr><td>They made him captain.</td><td>He was made captain.</td></tr>
<tr><td>Who is calling me?</td><td>By whom am I being called?</td></tr>
<tr><td>One should keep one’s promise.</td><td>Promises should be kept.</td></tr>
<tr><td>The milk tastes sour. (quasi-passive)</td><td>The milk is sour when it is tasted.</td></tr></table>
<p><b>Note:</b> Perfect continuous and future continuous tenses are not normally changed into passive. Intransitive verbs have no passive.</p>`);

  A.m(G, 'Neither the teacher nor the students ___ present.', ['was', 'were', 'is', 'has been'], 1, '<p>Verb agrees with the nearer subject (students).</p>');
  A.m(G, 'The number of unemployed youths ___ increasing.', ['are', 'is', 'were', 'have been'], 1);
  A.m(G, 'It is high time we ___ the matter seriously.', ['take', 'took', 'have taken', 'will take'], 1);
  A.m(G, 'I wish I ___ a doctor.', ['am', 'was', 'were', 'be'], 2);
  A.m(G, 'Hardly had he reached the station ___ the train left.', ['than', 'when', 'then', 'before'], 1);
  A.m(G, 'He insisted ___ going there.', ['in', 'on', 'at', 'for'], 1);
  A.m(G, 'She is junior ___ me by two years.', ['than', 'to', 'from', 'of'], 1);
  A.m(G, 'He is accused ___ theft.', ['for', 'with', 'of', 'in'], 2);
  A.m(G, 'The meeting was called ___ due to rain.', ['of', 'off', 'on', 'out'], 1);
  A.m(G, 'He takes ___ his father.', ['after', 'up', 'in', 'over'], 0, '<p>take after = resemble.</p>');
  A.m(G, 'Which sentence is correct?', ['He gave me an advice.', 'He gave me a piece of advice.', 'He gave me advices.', 'He gave me some advices.'], 1);
  A.m(G, 'Which sentence is correct?', ['I have seen him yesterday.', 'I saw him yesterday.', 'I had seen him yesterday.', 'I see him yesterday.'], 1);
  A.m(G, '“What he says is true.” — The underlined part (What he says) is a—', ['Adjective clause', 'Noun clause', 'Adverbial clause', 'Phrase'], 1);
  A.m(G, 'He said to me, “Where do you live?” — Indirect form:', ['He asked me where I lived.', 'He asked me where did I live.', 'He told me where I lived.', 'He asked me where do I live.'], 0);
  A.m(G, 'Passive of “Open the window.”', ['The window is opened.', 'Let the window be opened.', 'The window be opened.', 'Let open the window.'], 1);
  A.m(G, 'Walk carefully lest you ___ fall.', ['will', 'would', 'should', 'may not'], 2);
  A.m(G, 'If I had known, I ___ you.', ['would help', 'would have helped', 'will help', 'had helped'], 1);
  A.m(G, 'Mathematics ___ my favourite subject.', ['are', 'is', 'were', 'have been'], 1);
  A.m(G, 'Which word is a gerund in: “Swimming is good exercise.”', ['Swimming', 'is', 'good', 'exercise'], 0);
  A.m(G, '“He is too weak to walk.” — Remove “too”:', ['He is so weak that he cannot walk.', 'He is very weak to walk.', 'He is weak so he walk.', 'He is so weak that he can walk.'], 0);
  A.m(G, 'Superlative degree of “No other boy in the class is as tall as Rahim.”', ['Rahim is taller than any other boy in the class.', 'Rahim is the tallest boy in the class.', 'Rahim is as tall as other boys.', 'Rahim is tall.'], 1);
  A.m(G, 'Choose the correct article: ___ European, ___ hour, ___ university', ['an, an, an', 'a, an, a', 'a, a, an', 'an, a, a'], 1, '<p>European and university begin with a “you” sound → a; hour has a silent h → an.</p>');

  /* ================= Vocabulary ================= */
  A.sh(V, 'Synonyms & Antonyms — 40 words frequently asked in BCS.', `
<table class="t"><tr><th>Word</th><th>Synonym</th><th>Antonym</th></tr>
<tr><td>Abandon</td><td>desert, forsake</td><td>keep, retain</td></tr>
<tr><td>Abate</td><td>lessen, subside</td><td>increase, intensify</td></tr>
<tr><td>Abhor</td><td>hate, detest</td><td>love, admire</td></tr>
<tr><td>Acumen</td><td>shrewdness, insight</td><td>stupidity</td></tr>
<tr><td>Adamant</td><td>stubborn, unyielding</td><td>flexible</td></tr>
<tr><td>Affluent</td><td>rich, wealthy</td><td>poor, needy</td></tr>
<tr><td>Alleviate</td><td>relieve, ease</td><td>aggravate</td></tr>
<tr><td>Ambiguous</td><td>vague, unclear</td><td>clear, explicit</td></tr>
<tr><td>Amiable</td><td>friendly, pleasant</td><td>hostile</td></tr>
<tr><td>Benevolent</td><td>kind, generous</td><td>malevolent, cruel</td></tr>
<tr><td>Candid</td><td>frank, open</td><td>secretive, evasive</td></tr>
<tr><td>Conspicuous</td><td>noticeable, prominent</td><td>inconspicuous, hidden</td></tr>
<tr><td>Copious</td><td>plentiful, abundant</td><td>scanty, meagre</td></tr>
<tr><td>Cryptic</td><td>mysterious, obscure</td><td>clear, plain</td></tr>
<tr><td>Eloquent</td><td>fluent, articulate</td><td>inarticulate</td></tr>
<tr><td>Erudite</td><td>learned, scholarly</td><td>ignorant, illiterate</td></tr>
<tr><td>Frugal</td><td>thrifty, economical</td><td>extravagant, lavish</td></tr>
<tr><td>Futile</td><td>useless, vain</td><td>useful, fruitful</td></tr>
<tr><td>Gregarious</td><td>sociable</td><td>unsociable, solitary</td></tr>
<tr><td>Impeccable</td><td>flawless, perfect</td><td>faulty, defective</td></tr>
<tr><td>Inevitable</td><td>unavoidable, certain</td><td>avoidable, uncertain</td></tr>
<tr><td>Jubilant</td><td>joyful, elated</td><td>sad, depressed</td></tr>
<tr><td>Lethargic</td><td>sluggish, inactive</td><td>energetic, active</td></tr>
<tr><td>Lucid</td><td>clear, intelligible</td><td>obscure, vague</td></tr>
<tr><td>Meticulous</td><td>careful, precise</td><td>careless, sloppy</td></tr>
<tr><td>Mitigate</td><td>reduce, alleviate</td><td>aggravate, worsen</td></tr>
<tr><td>Obsolete</td><td>outdated, old-fashioned</td><td>modern, current</td></tr>
<tr><td>Ominous</td><td>threatening, sinister</td><td>promising, auspicious</td></tr>
<tr><td>Pragmatic</td><td>practical, realistic</td><td>idealistic, impractical</td></tr>
<tr><td>Prudent</td><td>wise, careful</td><td>rash, imprudent</td></tr>
<tr><td>Reluctant</td><td>unwilling, hesitant</td><td>willing, eager</td></tr>
<tr><td>Resilient</td><td>tough, flexible</td><td>fragile, weak</td></tr>
<tr><td>Scrutiny</td><td>examination, inspection</td><td>neglect, glance</td></tr>
<tr><td>Spontaneous</td><td>impulsive, natural</td><td>planned, forced</td></tr>
<tr><td>Tedious</td><td>boring, monotonous</td><td>interesting, exciting</td></tr>
<tr><td>Trivial</td><td>trifling, insignificant</td><td>important, significant</td></tr>
<tr><td>Ubiquitous</td><td>omnipresent, everywhere</td><td>rare, scarce</td></tr>
<tr><td>Venerable</td><td>respected, honoured</td><td>disreputable</td></tr>
<tr><td>Verbose</td><td>wordy, long-winded</td><td>concise, brief</td></tr>
<tr><td>Zealous</td><td>enthusiastic, eager</td><td>apathetic, indifferent</td></tr></table>`);

  A.sh(V, 'Idioms & Phrases — 40 most common with meanings.', `
<table class="t"><tr><th>Idiom</th><th>Meaning</th><th>Idiom</th><th>Meaning</th></tr>
<tr><td>At sixes and sevens</td><td>in disorder</td><td>Bad blood</td><td>enmity</td></tr>
<tr><td>Beat about the bush</td><td>talk indirectly</td><td>Bell the cat</td><td>take a great risk</td></tr>
<tr><td>Black sheep</td><td>a disgraceful member</td><td>Break the ice</td><td>start a conversation</td></tr>
<tr><td>Burn the midnight oil</td><td>study/work late at night</td><td>By hook or by crook</td><td>by any means</td></tr>
<tr><td>Call a spade a spade</td><td>speak frankly</td><td>Cry for the moon</td><td>desire the impossible</td></tr>
<tr><td>Cut a sorry figure</td><td>make a poor impression</td><td>Dark horse</td><td>an unexpected winner</td></tr>
<tr><td>Face the music</td><td>face criticism/punishment</td><td>Fish out of water</td><td>in an uncomfortable situation</td></tr>
<tr><td>French leave</td><td>absence without permission</td><td>Gift of the gab</td><td>talent for speaking</td></tr>
<tr><td>Hand in glove</td><td>very intimate (often in wrong)</td><td>In a nutshell</td><td>in brief</td></tr>
<tr><td>Lion’s share</td><td>the largest part</td><td>Null and void</td><td>invalid</td></tr>
<tr><td>Of no avail</td><td>useless</td><td>Off and on</td><td>occasionally</td></tr>
<tr><td>Red-letter day</td><td>a memorable day</td><td>Red tape</td><td>official delay/formality</td></tr>
<tr><td>Sine die</td><td>indefinitely</td><td>Turn a deaf ear</td><td>ignore</td></tr>
<tr><td>Up to the mark</td><td>satisfactory</td><td>White elephant</td><td>costly but useless possession</td></tr>
<tr><td>Yeoman’s service</td><td>excellent service</td><td>Apple of discord</td><td>cause of quarrel</td></tr>
<tr><td>Achilles’ heel</td><td>weak point</td><td>Bird’s eye view</td><td>a general view from above</td></tr>
<tr><td>Herculean task</td><td>a very difficult task</td><td>Pros and cons</td><td>for and against</td></tr>
<tr><td>Hue and cry</td><td>loud protest</td><td>Ins and outs</td><td>full details</td></tr>
<tr><td>Spick and span</td><td>neat and clean</td><td>Below the belt</td><td>unfair</td></tr>
<tr><td>At a stone’s throw</td><td>very near</td><td>Bed of roses</td><td>a comfortable situation</td></tr></table>`);

  A.sh(V, 'One-word substitution — 45 common items.', `
<table class="t"><tr><th>Meaning</th><th>Word</th><th>Meaning</th><th>Word</th></tr>
<tr><td>Life history written by oneself</td><td>Autobiography</td><td>Without a known name</td><td>Anonymous</td></tr>
<tr><td>Speaking two languages</td><td>Bilingual</td><td>Lover of books</td><td>Bibliophile</td></tr>
<tr><td>One who eats human flesh</td><td>Cannibal</td><td>Flesh-eating</td><td>Carnivorous</td></tr>
<tr><td>Plant-eating</td><td>Herbivorous</td><td>Eating both plants and flesh</td><td>Omnivorous</td></tr>
<tr><td>Living at the same time</td><td>Contemporary</td><td>Disease spreading in an area</td><td>Epidemic</td></tr>
<tr><td>Disease spreading worldwide</td><td>Pandemic</td><td>That cannot be read</td><td>Illegible</td></tr>
<tr><td>Free from error</td><td>Infallible</td><td>Unable to pay debts</td><td>Insolvent / Bankrupt</td></tr>
<tr><td>That cannot be heard</td><td>Inaudible</td><td>That cannot be conquered</td><td>Invincible</td></tr>
<tr><td>Hater of women</td><td>Misogynist</td><td>Hater of mankind</td><td>Misanthrope</td></tr>
<tr><td>Lover of mankind</td><td>Philanthropist</td><td>Having many wives/husbands</td><td>Polygamy</td></tr>
<tr><td>Born after father’s death / published after death</td><td>Posthumous</td><td>Remedy for all diseases</td><td>Panacea</td></tr>
<tr><td>Literary theft</td><td>Plagiarism</td><td>Killing of one’s father</td><td>Patricide</td></tr>
<tr><td>Killing of a king</td><td>Regicide</td><td>Killing of an infant</td><td>Infanticide</td></tr>
<tr><td>Killing of a human being</td><td>Homicide</td><td>One who never drinks alcohol</td><td>Teetotaller</td></tr>
<tr><td>One who looks at the bright side</td><td>Optimist</td><td>One who looks at the dark side</td><td>Pessimist</td></tr>
<tr><td>One who pretends to be good</td><td>Hypocrite</td><td>One who does not believe in God</td><td>Atheist</td></tr>
<tr><td>One who does something for pleasure, not money</td><td>Amateur</td><td>Fit to be eaten</td><td>Edible</td></tr>
<tr><td>Easily catching fire</td><td>Inflammable</td><td>With one voice / all agreeing</td><td>Unanimous</td></tr>
<tr><td>Word for word</td><td>Verbatim</td><td>One who walks in sleep</td><td>Somnambulist</td></tr>
<tr><td>Inability to sleep</td><td>Insomnia</td><td>Maker of maps</td><td>Cartographer</td></tr>
<tr><td>Collector of coins</td><td>Numismatist</td><td>Collector of stamps</td><td>Philatelist</td></tr>
<tr><td>Study of the origin of words</td><td>Etymology</td><td>Study of insects</td><td>Entomology</td></tr>
<tr><td>Study of earthquakes</td><td>Seismology</td><td>Study of mankind</td><td>Anthropology</td></tr>
<tr><td>Art of beautiful handwriting</td><td>Calligraphy</td><td>Study of family descent</td><td>Genealogy</td></tr></table>`);

  A.m(V, 'Synonym of “Frugal”:', ['Extravagant', 'Thrifty', 'Fruitful', 'Generous'], 1);
  A.m(V, 'Antonym of “Verbose”:', ['Wordy', 'Concise', 'Loud', 'Fluent'], 1);
  A.m(V, 'Synonym of “Ubiquitous”:', ['Rare', 'Omnipresent', 'Unique', 'Hidden'], 1);
  A.m(V, 'Antonym of “Mitigate”:', ['Alleviate', 'Aggravate', 'Reduce', 'Soften'], 1);
  A.m(V, 'Synonym of “Candid”:', ['Frank', 'Cunning', 'Shy', 'Clever'], 0);
  A.m(V, 'Antonym of “Benevolent”:', ['Kind', 'Malevolent', 'Generous', 'Humane'], 1);
  A.m(V, '“White elephant” means—', ['A rare animal', 'A costly but useless possession', 'A precious gift', 'A powerful person'], 1);
  A.m(V, '“Sine die” means—', ['Without delay', 'Indefinitely', 'Daily', 'At once'], 1);
  A.m(V, '“Achilles’ heel” means—', ['A strong point', 'A weak point', 'A wound', 'A hero'], 1);
  A.m(V, '“Hand in glove” means—', ['Very intimate', 'Hostile', 'Careful', 'Rich'], 0);
  A.m(V, 'One who collects stamps—', ['Numismatist', 'Philatelist', 'Philanthropist', 'Bibliophile'], 1);
  A.m(V, 'A remedy for all diseases—', ['Placebo', 'Panacea', 'Antidote', 'Vaccine'], 1);
  A.m(V, 'Killing of a king—', ['Patricide', 'Regicide', 'Genocide', 'Fratricide'], 1);
  A.m(V, 'Correctly spelt word:', ['Accomodation', 'Accommodation', 'Acommodation', 'Accommodasion'], 1);
  A.m(V, 'Correctly spelt word:', ['Millennium', 'Millenium', 'Milennium', 'Milenium'], 0);
  A.m(V, 'Correctly spelt word:', ['Embarass', 'Embarrass', 'Embbarass', 'Embarras'], 1);
  A.m(V, 'Correctly spelt word:', ['Questionnaire', 'Questionaire', 'Questionnair', 'Quesionnaire'], 0);

  /* ================= Literature (BCS preliminary) ================= */
  A.sh(L, 'Important English writers, their famous works and quotations (BCS list).', `
<table class="t"><tr><th>Writer</th><th>Famous works / facts</th></tr>
<tr><td>Geoffrey Chaucer</td><td>Father of English poetry; <i>The Canterbury Tales</i></td></tr>
<tr><td>William Shakespeare</td><td>Four great tragedies: <i>Hamlet, Othello, King Lear, Macbeth</i>; comedies: <i>As You Like It, Twelfth Night, The Merchant of Venice</i> (Shylock); 154 sonnets; “To be or not to be” (Hamlet); “Frailty, thy name is woman” (Hamlet)</td></tr>
<tr><td>Francis Bacon</td><td>Father of English essays</td></tr>
<tr><td>John Milton</td><td><i>Paradise Lost</i>, <i>Paradise Regained</i>; became blind</td></tr>
<tr><td>William Wordsworth &amp; S. T. Coleridge</td><td><i>Lyrical Ballads</i> (1798) — beginning of the Romantic Age; “The Child is father of the Man” (Wordsworth); <i>The Rime of the Ancient Mariner</i> (Coleridge)</td></tr>
<tr><td>John Keats</td><td>“A thing of beauty is a joy for ever” (<i>Endymion</i>); “Beauty is truth, truth beauty” (<i>Ode on a Grecian Urn</i>); <i>Ode to a Nightingale</i></td></tr>
<tr><td>P. B. Shelley</td><td>“If Winter comes, can Spring be far behind?” (<i>Ode to the West Wind</i>)</td></tr>
<tr><td>Lord Byron</td><td><i>Don Juan</i>, <i>Childe Harold’s Pilgrimage</i></td></tr>
<tr><td>Charles Dickens</td><td><i>Oliver Twist, David Copperfield, A Tale of Two Cities, Great Expectations</i></td></tr>
<tr><td>Jane Austen</td><td><i>Pride and Prejudice, Emma, Sense and Sensibility</i></td></tr>
<tr><td>Thomas Hardy</td><td><i>Tess of the d’Urbervilles, Far from the Madding Crowd</i></td></tr>
<tr><td>G. B. Shaw</td><td><i>Arms and the Man, Pygmalion</i>; Nobel Prize 1925</td></tr>
<tr><td>T. S. Eliot</td><td><i>The Waste Land</i> (1922) — “April is the cruellest month”; Nobel 1948</td></tr>
<tr><td>George Orwell</td><td><i>Animal Farm, Nineteen Eighty-Four</i></td></tr>
<tr><td>Ernest Hemingway</td><td><i>The Old Man and the Sea</i> (American); Nobel 1954</td></tr>
<tr><td>Rabindranath Tagore</td><td><i>Gitanjali (Song Offerings)</i>, Nobel 1913 — first Asian Nobel laureate in literature</td></tr></table>`);

  A.m(L, '“To be or not to be, that is the question” — from which play?', ['Macbeth', 'Hamlet', 'Othello', 'King Lear'], 1);
  A.m(L, 'Which is NOT one of Shakespeare’s four great tragedies?', ['Hamlet', 'Othello', 'Romeo and Juliet', 'King Lear'], 2);
  A.m(L, 'Who is called the Father of English poetry?', ['Shakespeare', 'Chaucer', 'Milton', 'Spenser'], 1);
  A.m(L, '“A thing of beauty is a joy for ever” — who wrote it?', ['Shelley', 'Keats', 'Wordsworth', 'Byron'], 1);
  A.m(L, '“Lyrical Ballads” was published in—', ['1789', '1798', '1832', '1850'], 1);
  A.m(L, '“Paradise Lost” was written by—', ['John Milton', 'John Donne', 'John Dryden', 'John Keats'], 0);
  A.m(L, '“Animal Farm” is written by—', ['Aldous Huxley', 'George Orwell', 'H. G. Wells', 'Charles Dickens'], 1);
  A.m(L, '“The Old Man and the Sea” is written by—', ['Mark Twain', 'Ernest Hemingway', 'Walt Whitman', 'Robert Frost'], 1);
  A.m(L, 'Shylock is a character in—', ['Othello', 'The Merchant of Venice', 'As You Like It', 'Twelfth Night'], 1);
  A.m(L, '“If Winter comes, can Spring be far behind?” — this line is by—', ['Keats', 'Shelley', 'Tennyson', 'Coleridge'], 1);

  /* ================= Composition ================= */
  A.w(C, 'Write a paragraph on “Artificial Intelligence in Education” (about 150 words).', `
<p>Artificial Intelligence (AI) is the ability of computer systems to perform tasks that normally require human intelligence, such as learning, reasoning and understanding language. In education, AI is creating new opportunities. Intelligent tutoring systems can adapt lessons to the pace and level of each learner. Automated assessment tools can check assignments quickly and give instant feedback, saving teachers’ time. AI-based translation and speech tools help students with special needs and those learning in a second language. Teachers can use AI to prepare lesson plans, quizzes and teaching materials. However, AI also brings challenges. Students may depend on it to write their assignments, which harms creativity and honesty. There are concerns about data privacy and the digital divide between urban and rural schools. Therefore, AI should be used as a supporting tool, not as a replacement for teachers. With proper guidelines and teacher training, AI can make education more inclusive, effective and enjoyable.</p>`);

  A.w(C, 'Write a paragraph on “Climate Change and Bangladesh” (about 150 words).', `
<p>Climate change refers to long-term changes in temperature and weather patterns, mainly caused by human activities such as burning fossil fuels and deforestation. Bangladesh is one of the most vulnerable countries to its effects although its contribution to global emissions is very small. Rising sea levels threaten to submerge low-lying coastal areas, and salinity is damaging crops and drinking water. Cyclones, floods, river erosion and droughts have become more frequent and intense, forcing thousands of people to become climate refugees. Agriculture, the backbone of our economy, is badly affected, which threatens food security. To face these challenges, Bangladesh has taken steps such as building cyclone shelters, developing salt-tolerant rice varieties, planting coastal green belts and adopting the Bangladesh Delta Plan 2100. Developed countries must also fulfil their responsibility by reducing emissions and providing climate finance. Public awareness, adaptation and global cooperation are essential to protect our future.</p>`);

  A.w(C, 'Write a letter to the editor of a national daily about the need for ICT labs in rural schools.', `
<p>28 November 2026<br>The Editor<br>The Daily Star<br>Dhaka</p>
<p>Sir,<br>I would be grateful if you kindly published the following letter in your esteemed daily.</p>
<p><b>Need for ICT labs in rural schools</b></p>
<p>ICT is now a compulsory subject at the secondary and higher secondary levels. Yet many rural schools lack even a single working computer. Students are expected to learn programming, HTML and databases only from books, which makes the subject difficult and boring. As a result, a digital divide is growing between urban and rural learners.</p>
<p>I would like to draw the attention of the authorities to the following steps: (1) setting up at least one functional ICT lab with internet in every school; (2) appointing trained ICT teachers; (3) ensuring an uninterrupted power supply or solar backup; and (4) arranging regular maintenance and teacher training.</p>
<p>I hope the authorities concerned will take prompt action.</p>
<p>Yours faithfully,<br>(Name)<br>Rajendrapur, Gazipur</p>`);

  A.w(C, 'Essay outline: “Role of Teachers in Nation Building”', `
<ol>
<li><b>Introduction:</b> Teachers are called the architects of a nation; education is the backbone.</li>
<li><b>Teacher as knowledge giver:</b> Building skilled human resources.</li>
<li><b>Teacher as character builder:</b> Moral values, discipline, patriotism, tolerance.</li>
<li><b>Teacher as guide and mentor:</b> Career counselling, motivating weak learners.</li>
<li><b>Teacher and technology:</b> Digital literacy, preparing students for the Fourth Industrial Revolution.</li>
<li><b>Teacher and society:</b> Raising awareness on health, environment, social problems.</li>
<li><b>Challenges:</b> Low salary, lack of training, large class size, political influence.</li>
<li><b>Recommendations:</b> Better pay, continuous professional development, merit-based recruitment.</li>
<li><b>Conclusion:</b> “A teacher affects eternity; he can never tell where his influence stops.” — Henry Adams.</li>
</ol>`);

  A.sh(C, 'How to write a summary / précis? Tips for comprehension questions.', `
<ul>
<li>Read the passage twice; find the central idea and key points.</li>
<li>Write about one-third of the original length in your own words.</li>
<li>Avoid examples, repetitions, quotations and your own opinion.</li>
<li>Use the third person and past or present tense consistently; give a suitable title if asked.</li>
<li>For comprehension: answer in complete sentences, do not copy whole lines, and for “meaning of words” give contextual meaning.</li>
</ul>`);

  /* ================= Translation ================= */
  A.sh(T, 'Translate into English (BCS-type sentences and proverbs).', `
<table class="t"><tr><th>বাংলা</th><th>English</th></tr>
<tr><td>সময়ের এক ফোঁড়, অসময়ের দশ ফোঁড়।</td><td>A stitch in time saves nine.</td></tr>
<tr><td>অতি লোভে তাঁতি নষ্ট।</td><td>Grasp all, lose all.</td></tr>
<tr><td>চকচক করলেই সোনা হয় না।</td><td>All that glitters is not gold.</td></tr>
<tr><td>এক ঢিলে দুই পাখি মারা।</td><td>To kill two birds with one stone.</td></tr>
<tr><td>নিজের চরকায় তেল দাও।</td><td>Mind your own business.</td></tr>
<tr><td>অভাবে স্বভাব নষ্ট।</td><td>Necessity knows no law.</td></tr>
<tr><td>আপনি বাঁচলে বাপের নাম।</td><td>Self-preservation is the first law of nature.</td></tr>
<tr><td>ঠেকে শেখা।</td><td>Experience is the best teacher.</td></tr>
<tr><td>আমি তাকে চিনি বললে ভুল হবে।</td><td>It would be wrong to say that I know him.</td></tr>
<tr><td>ট্রেন ছাড়ার আগেই আমরা স্টেশনে পৌঁছেছিলাম।</td><td>We had reached the station before the train left.</td></tr>
<tr><td>তুমি যত পড়বে তত শিখবে।</td><td>The more you read, the more you will learn.</td></tr>
<tr><td>বাংলাদেশ একটি উন্নয়নশীল দেশ।</td><td>Bangladesh is a developing country.</td></tr>
<tr><td>সে তিন দিন ধরে জ্বরে ভুগছে।</td><td>He has been suffering from fever for three days.</td></tr>
<tr><td>আমার কাছে কোনো টাকা নেই বললেই চলে।</td><td>I have hardly any money.</td></tr>
<tr><td>তথ্যপ্রযুক্তি আমাদের জীবনকে সহজ করেছে।</td><td>Information technology has made our life easier.</td></tr>
<tr><td>শিক্ষাই জাতির মেরুদণ্ড।</td><td>Education is the backbone of a nation.</td></tr></table>`);

  A.w(T, 'Translate into Bangla: “Education is not merely the acquisition of knowledge. It is the development of the whole personality. A good teacher not only teaches lessons but also inspires students to think, to question and to become responsible citizens. In the age of technology, a teacher must also be a lifelong learner.”', `
<p>শিক্ষা কেবল জ্ঞান অর্জন নয়; এটি সমগ্র ব্যক্তিত্বের বিকাশ। একজন ভালো শিক্ষক শুধু পাঠদানই করেন না, বরং শিক্ষার্থীদের চিন্তা করতে, প্রশ্ন করতে এবং দায়িত্বশীল নাগরিক হয়ে উঠতে অনুপ্রাণিত করেন। প্রযুক্তির এই যুগে একজন শিক্ষককে আজীবন শিক্ষার্থীও হতে হবে।</p>
<p><b>টিপস:</b> আক্ষরিক নয়, ভাবানুবাদ করুন; বাক্য সহজ ও প্রমিত চলিত রীতিতে লিখুন।</p>`);

  for (var i = start; i < QA.length; i++) QA[i].src = 'BCS টপিক';
})();
