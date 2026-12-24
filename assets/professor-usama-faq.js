/* Professor Usama: the FAQ.
   A question with an answer (a) is about the book, the course or this chat; "has" lists other ways of asking it.
   A question without one is about statistics, and the chat's own answers handle it (ideas, stories, guide),
   so nothing is written twice. {{to:page.html#place|words}} becomes a link.
   tools/test_professor_usama.js checks that every question gets an answer and every link works. */
(function () {
  "use strict";
  const FAQ = [
    { name: "This book", items: [
      { q: "Who is this book for?", has: "\\bwho(?:'s| is)? (?:is )?(?:this|the) (?:book|course|textbook) for\\b|\\bwhat is (?:this|the) (?:book|textbook|course) about\\b|\\bwhat is dba ?710\\b",
        a: "It's the textbook for **DBA 710: Applied Business Statistics and Analytics** at Metropolitan State University, written for working professionals in a Doctor of Business Administration program. You don't need to love math. You need to be curious about what the numbers mean for a decision.\n\nMore on the {{to:index.html#about-dba-710|Welcome page}}." },
      { q: "Do I need to know how to code?", has: "\\b(?:need|have) to (?:know how to |learn (?:how )?to )?(?:code|program)(?: in \\w+)?[?.!]*$|\\b(?:know|learn) (?:how to )?(?:code|coding|program|programming)[?.!]*$|\\bprogramming\\b",
        a: "**No.** Every analysis can be done in jamovi, a free program where you point and click. If you like code, the same steps are there in R and Python, in their own tabs. The statistics are the same whichever you pick." },
      { q: "Should I use jamovi, R or Python?", has: "\\bjamovi,? (?:or|vs\\.?|versus|r or) (?:r|python|spss|excel)\\b|\\b(?:r|python|spss|excel) (?:or|vs\\.?|versus) jamovi\\b|\\bwhich (?:software|tool|program) (?:should|do|can) (?:i|we)\\b",
        a: "- **jamovi** if you want results without code. It's the course's main tool, and the guided videos use it.\n- **R** if you want scripts you can rerun, or know some R already.\n- **Python** if you already code in it, or want to connect your analysis to other systems.\n\nWhen in doubt, take jamovi. The setup for all three is under {{to:index.html#getting-started-jamovi-r-or-python|Getting started}}." },
      { q: "How is each chapter organized?", has: "\\b(?:how|what)\\b.*\\bchapters?\\b.*\\b(?:organi[sz]ed|structured?|laid out|works?|set up)\\b",
        a: "Every method follows the same path:\n\n- **A short story** to show the idea in everyday life\n- **A. Theory:** what it is and why it matters\n- **B. Examples:** business questions that call for it\n- **C. How to do it:** jamovi steps, a guided video, R and Python\n- **D. Reading the output:** what each number means and how to report it\n- **E. Other possible results:** what if yours comes out differently?\n\nShort on time? Read the story, A and D first." },
      { q: "Where should I start?", has: "\\bwhere (?:do|should|can) (?:i|we) (?:start|begin)\\b|\\b(?:completely|totally|very) (?:new|lost)\\b",
        a: "Set up your software with the {{to:index.html#getting-started-jamovi-r-or-python|Getting started}} steps. Then open {{to:chapter-00.html|Chapter 0}}, where you clean a messy file before analyzing anything. After that, take the chapters in order, because each one builds on the last." },
      { q: "What is Prairie Ridge Outfitters?", has: "\\bprairie ridge\\b",
        a: "It's the company you'll work for in this book: an outdoor-gear retailer with 60 stores in eight states and a growing online shop. People are leaving, stores perform unevenly and a new hybrid-work policy needs judging. You're its internal research consultant.\n\nIt's **fictional**, so don't apply for a job there! Read {{to:datasets.html#the-company-behind-the-data|the story behind the data}}." },
      { q: "Are the datasets real?", has: "^(?:is|are) (?:the|these|this|your) (?:data(?: ?sets?| files?)?|numbers|company)(?: \\w+){0,3} (?:real|fake|simulated|fictional|made[- ]up|invented)\\b",
        a: "**No, they're simulated for teaching.** The company is fictional too. The flaws in the raw files, such as duplicates, odd spellings and missing values, were planted on purpose so you can practice finding them. So never quote a result from this book as a fact about real companies." },
      { q: "Where can I download the data files?", has: "\\b(?:where|how)\\b.{0,20}\\b(?:download|get|find|are|is) (?:the |these |your |all )?(?:course |book )?(?:data ?files?|datasets?|csv)\\b",
        a: "All of them are in the {{to:datasets.html#overview|Datasets appendix}}, with a description of every variable. Some files come in two versions: **raw**, with flaws to fix, and **clean**. Check which one your section uses before you compare numbers." },
      { q: "Where are the lecture videos?", has: "\\blecture\\b",
        a: "The theory lectures and slides are in your D2L course, module by module: Chapter N goes with Module N, and Chapter 0 with Start Here. They're only for Metro State students. The short guided jamovi videos are open to everyone, {{to:guided-videos.html|on this page}}." },
      { q: "Can I read a second explanation of a topic?", has: "\\b(?:second|another|other|different) (?:explanation|textbook|book)\\b|\\bfurther reading\\b",
        a: "Yes, and it's a good habit. {{to:further-reading.html|Further reading}} matches each chapter with a free online statistics book. Or ask me to *explain* the idea or *tell you a story* about it." },
      { q: "I found an error. What should I do?", has: "\\b(?:found|spotted|report|see|there(?:'s| is))\\b.*\\b(?:an? )?(?:typo|mistake|error)s? (?:in|on) (?:the|this|your) (?:book|page|chapter|text)|\\bfound (?:an? )?(?:error|typo|mistake)\\b",
        a: `Good eyes! Please tell the author. The email address is under {{to:index.html#found-an-error|Found an error?}} on the Welcome page. Include the chapter, the section number and what looks wrong.` }
    ] },
    { name: "Stories and puzzles", items: [
      { q: "What are the orange boxes?", has: "\\borange\\b|\\bstory box(?:es)?\\b|\\bwhy (?:are there|so many|does (?:the|this) book (?:have|use|tell)) (?:\\w+ )?stories\\b",
        a: "They're short everyday stories that open each section. The idea comes first as something you'd meet in a coffee shop or an airport line, and only then as statistics. The last line, in bold, is the one to remember.\n\nIf you forget a formula, that line will usually bring the idea back." },
      { q: "Who is Rafi?", has: "\\brafi\\b",
        a: "Rafi is a student who jumps to conclusions, deletes outliers and once lost a bet about coffee. He makes the mistakes so you don't have to. His supervisor is very patient. Both are invented." },
      { q: "Are the stories true?", has: "\\b(?:are|is|did) (?:the|these|this|your|those) stor(?:y|ies)\\b.*\\b(?:true|real|happen(?:ed)?|made[- ]up|invented)\\b",
        a: "**No.** The people and the numbers are invented to make one idea clear. The *statistics* in them are meant to be right: if a story says the average is 26,400, you can check it. Just don't quote a story as evidence." },
      { q: "Where do the stories come from?", has: "\\bstor(?:y|ies)\\b.*\\b(?:come from|source|credit|wrote|written|author)\\b|\\bwho wrote\\b.*\\bstor",
        a: "Some were inspired by a Bengali-language Facebook post about statistics, then changed and reworded for this book. The others were written for it. The credit is also on the {{to:index.html#how-every-chapter-works|Welcome page}}." },
      { q: "What are the \"What would you do?\" puzzles?", has: "\\bpuzzles?\\b|^what would you do[?.!]*$",
        a: "Each chapter ends with one: a small business situation with a trap in it. Decide what *you* would do before you look for an answer, because in real life nobody tells you which chapter the problem is from.\n\nThe answers are locked with the other answers. But tell me your solution, and I'll happily discuss the idea behind it." },
      { q: "Tell me a story" }
    ] },
    { name: "Answers and assignments", items: [
      { q: "Where are the answers to Check your understanding?", has: "\\bwhere (?:are|can i find|do i find)\\b.*\\b(?:answers?|solutions?)\\b|\\bhow (?:do|can) (?:i|we) (?:get|see|find|unlock|open) the (?:answers?|solutions?)\\b",
        a: "At the end of each chapter, right under the questions, but **locked with a password**. Your instructor decides whether to share it. I can't see them either.\n\nTry this instead: answer in your own words, then ask me about the idea and compare." },
      { q: "I'm an instructor. How do I get the password?", has: "\\binstructor\\b.*\\b(?:password|answers?)\\b|\\b(?:get|request|need|have)\\b.*\\bpassword\\b",
        a: "Email the author; the address is under each chapter's locked answers. You may use the password as you please: share it with your students, or keep it and use the questions as a test. For everybody else: sorry, I don't know the password, and I can't unlock anything." },
      { q: "How do I hand in jamovi results?", has: "\\b(?:hand in|submit|turn in|export)\\b|\\b(?:save|download) (?:my|the) (?:results?|output)\\b",
        a: "Export them as a PDF: **☰ → Export → PDF Document (.pdf) → Export**. Then add your own notes on what the numbers mean, because that's the part that shows you understood. Pictures of each step are in {{to:index.html#getting-started-jamovi-r-or-python|Getting started}}. For the exact rules and dates, follow your course page." },
      { q: "Can you do my assignment for me?", has: "\\b(?:do|write|finish|complete|solve) my (?:assignment|homework|quiz|exam|paper|dissertation)\\b",
        a: "I'd be a poor professor if I did! But I'll gladly explain an idea, help you choose a test, or tell you what a number in your output means. The conclusion should be yours. Also check your course's rules on getting help before you hand anything in." }
    ] },
    { name: "jamovi and the videos", items: [
      { q: "How do I install jamovi?", has: "\\b(?:install|download)\\b.*\\bjamovi\\b(?! module)|\\bwhere (?:can|do) i get jamovi\\b|\\bjamovi\\b.*\\b(?:free|cost|install)\\b",
        a: "It's free, and it takes a few minutes. Get it from [jamovi.org](https://www.jamovi.org), then follow the steps with pictures under {{to:index.html#getting-started-jamovi-r-or-python|Getting started}}, or watch the {{to:index.html#video-s-1|install video}}." },
      { q: "A menu or button is missing in my jamovi. Why?", has: "\\b(?:missing|can'?t find|cannot find|don'?t see|do not see|no)\\b.*\\b(?:button|menu|module)\\b(?!s? (?:data|values))|\\b(?:can'?t find|cannot find|don'?t see|do not see) (?:the )?(?:sem|medmod|snowcluster|walrus|pamlj|jpower|gamlj|scatr|jsq)\\b|\\b(?:install|add)\\b.*\\bmodules?\\b",
        a: "Probably because it belongs to a **module**, a free add-on that you install once. {{to:jamovi-modules.html#modules-used-in-this-book|This table}} shows which module adds which button, and {{to:jamovi-modules.html#installing-a-module-from-the-jamovi-library|these steps}} show how to install one.\n\nAlready installed? Restart jamovi, then look at {{to:jamovi-modules.html#troubleshooting|Troubleshooting}}." },
      { q: "Where are the guided videos?", has: "\\b(?:where|find|list|all)\\b.*\\bvideos?\\b",
        a: "Each section with jamovi steps has a **jamovi video** tab under *C. How to do it*. All 70 are also listed on {{to:guided-videos.html|one page}}. Sections that only teach an idea have no video." },
      { q: "Why do the videos have no sound?", has: "\\b(?:videos?|narration)\\b.*\\b(?:sound|audio|narrat\\w*|voice|silent|speak\\w*|talk\\w*|hear)\\b|\\b(?:sound|audio|narration|voice|hear)\\b.*\\bvideos?\\b",
        a: "There's no narration, so nothing is wrong with your speakers. Read the **caption under the picture**: it says what is being clicked and what the result means. Pause after each step and do it in your own jamovi." },
      { q: "Why does my jamovi look different from the pictures?", has: "\\b(?:jamovi|screen|menu)\\b.*\\b(?:looks?|different) (?:different|from|than)\\b",
        a: "Most of the pictures and videos were made with version 2.6.44, and newer versions move things around a little. Follow the *names* of the options, not their position on the screen. The numbers should still match." },
      { q: "Why don't my numbers match the book?", has: "\\b(?:numbers?|results?|output)\\b.*\\b(?:match|differ(?:s|ent)?|same|disagree)\\b.*\\b(?:book|chapter|yours|expected)\\b",
        a: "Check these in order:\n\n1. **The file.** Raw or clean? This is the usual reason.\n2. **The rows.** Is a filter still on, or did an exercise change some values?\n3. **The variable types.** Is a number being treated as text or as categories?\n4. **The options.** Welch or Student? Which missing-value setting?\n\nTiny differences are normal in methods that use random draws, such as the bootstrap." },
      { q: "Where is the R and Python code?", has: "\\bwhere\\b.*\\b(?:code|scripts?)\\b",
        a: "In the **R** and **Python** tabs of each *C. How to do it* section. It's also collected by module: {{to:appendix-r.html|R code}} and {{to:appendix-python.html|Python code}}. You may use and adapt it, with credit." }
    ] },
    { name: "Using and sharing the book", items: [
      { q: "Is this book free?", has: "\\bbook\\b.*\\b(?:free|cost|price|pay)\\b|\\bcopyright\\b|\\blicen[sc]e\\b",
        a: "Yes, free to read, share and teach with. Its license is **CC BY-NC-ND 4.0**, which in plain words means: give credit, don't make money from it and don't share changed versions. The details are under {{to:index.html#copyright-and-use|Copyright and use}}." },
      { q: "May I teach my own class with this book?", has: "\\b(?:use|share|assign) (?:this|it|(?:this|the|your) (?:book|textbook)) (?:with|in|for|to) (?:my|our) (?:own )?(?:class|course|students)\\b|\\bteach\\b.*\\b(?:with|from|using) (?:this|the|your) (?:book|textbook)\\b",
        a: "Please do! Share the link, give credit and keep the book unchanged. Instructors can also email the author for the password to the answers." },
      { q: "May I sell it or change it?", has: "\\bsell (?:it|this|copies|(?:the|this|your) (?:book|textbook))\\b|\\b(?:modify|translate|change|edit|adapt) (?:the|this|your) (?:book|textbook|chapters?)\\b",
        a: "**Not the book itself:** no selling copies, and no sharing changed versions. **The R and Python code and the datasets** are different: you may use and adapt those, with credit. For anything else, ask the author." },
      { q: "How do I cite this book?", has: "\\b(?:cite|citation)\\b.*\\b(?:book|this|textbook|you)\\b|\\breference (?:for )?(?:this|the) (?:book|textbook)\\b",
        a: "Islam, M. U. (2026). *Applied statistics for business research*. https://usamaislamresearch.github.io/dba710-textbook/\n\nCite the book, not me. I'm only the chatbot." }
    ] },
    { name: "About this chat", items: [
      { q: "Are you the real Professor Usama?", has: "\\bare you (?:the )?(?:real|human|an? ai|a bot|a person|a robot)\\b|\\bwho are you\\b",
        a: "No, I'm a simple **chatbot**. My answers were prepared in advance for this book. I can explain statistics all day, but I can't see grades, deadlines or course records. For those, use the **Email the professor** tab." },
      { q: "Do I need an account?", has: "\\b(?:need|have) (?:to )?(?:pay|sign up|log ?in|create an account)[?.!]*$|\\bneed an? (?:account|password|key)\\b|\\b(?:are you|is (?:this|the) chat(?: ?bot)?) free\\b",
        a: "No. There's nothing to sign up for and nothing to pay. Type a question and I'll answer.\n\nOnly the **Email the professor** tab asks for something: your email address, because the reply has to go somewhere." },
      { q: "Why couldn't you answer my question?", has: "\\b(?:why|how come)\\b.*\\b(?:can'?t|cannot|couldn'?t|didn'?t|don'?t|won'?t) you\\b.*\\b(?:answer|understand|know|help)\\b|\\byou (?:didn'?t|don'?t|can'?t|couldn'?t) (?:answer|understand)\\b",
        a: "I only know the answers that were prepared for me. Try a shorter question with one idea in it, such as *What is power?*, or send me one number, such as *p = .03*.\n\nStill nothing? Then it's a question for a person. Open the **Email the professor** tab, and Dr. Islam replies to your email address." },
      { q: "What is the difference between the chatbot and emailing the professor?", has: "\\b(?:chat ?bot|tutor)\\b.*\\b(?:or|vs|versus|and|from)\\b.*\\b(?:professor|email\\w*|instructor)\\b",
        a: "**The chatbot** answers at once, day or night, here in the chat, and you need no account. Its answers were prepared in advance. Use it for ideas, examples, reading a number or choosing a test.\n\n**Emailing the professor** reaches Dr. Islam in person, who reads your question and replies to your email address, so you have to give one, and the reply takes longer. Use it for anything the chatbot didn't solve.\n\nTry the chatbot first. If you're still stuck, use the other tab." },
      { q: "How can I ask the professor directly?", has: "\\b(?:ask|contact|email|e-mail|message|reach|write to|talk to|speak (?:to|with)) (?:the |my |your |a |dr\\.? )?(?:real )?(?:professor|instructor|author|teacher|islam|usama|human)\\b|\\bcontact form\\b|\\b(?:not|isn'?t|wasn'?t|didn'?t) (?:satisfied|helpful|help me|what i (?:was|am) looking for)\\b",
        a: "Open the **Email the professor** tab at the top. Fill in your email address and your question, and I'll turn them into an email that you send from your own mailbox. The professor replies to your address, not in this chat.\n\nSay what you were trying to do and what is still unclear. A good question is half the answer!" },
      { q: "Who can see my questions?", has: "\\bprivacy\\b|\\b(?:is|are|stay|keep) (?:my|this|our) (?:\\w+ )?(?:private|confidential)\\b|\\bwho (?:can|will) (?:see|read)\\b|\\bdo you (?:store|save|keep|share) my\\b",
        a: "**What you ask the chatbot stays in your browser.** Nobody else sees it, not even the book's author, and it's forgotten when you close the tab. The only exception is a question you email with *Email the professor*.\n\nIn an email, leave out confidential company data and anything that identifies research participants. {{to:professor-usama.html#your-privacy|More on privacy}}." },
      { q: "Can you be wrong?", has: "\\b(?:can|could|are) you (?:\\w+ )?(?:be )?(?:wrong|mistaken|make mistakes|reliable|accurate)\\b|\\b(?:can|should) i trust you\\b",
        a: "Yes. I go by the words and numbers you type, so I can misunderstand a question. Check anything you'll submit, publish or act on against the chapter, or ask your instructor. That's not only good advice about me. It's good advice about statistics." },
      { q: "What can I ask you?", has: "\\bwhat (?:(?:can|could|should) i ask|can you do)\\b|\\bhow (?:do i|to) use (?:you|this chat)\\b|^(?:i need )?(?:some )?help(?: me)?[?!.]*$",
        a: "Three things work especially well:\n\n- **An idea:** *What is power? Why does it matter? Tell me a story about it.*\n- **A number:** *VIF = 7* or *p = .03*. Paste several at once if you like.\n- **A situation:** *I have three stores and want to compare average sales. Which test?*" }
    ] },
    { name: "First ideas in statistics", items: [
      "What is a p-value?", "What does statistically significant mean?", "What is a confidence interval?", "Why do I need an effect size?", "Can I accept the null hypothesis?", "Should I use a one-tailed or a two-tailed test?", "Should I report the mean or the median?", "What is a standard deviation?", "What is the difference between standard deviation and standard error?", "What is a normal distribution?", "Is a Likert item ordinal or numeric?", "What are the scales of measurement?"].map(q => ({ q })) },
    { name: "Messy data", items: [
      "Why does data cleaning matter?", "Should I delete outliers?", "What should I do with missing data?", "What if my data are not normal?", "What is a z-score?", "What is skewness?"].map(q => ({ q })) },
    { name: "Choosing and running a test", items: [
      "Which test should I use to compare two groups?", "What is ANOVA?", "When do I use a paired t-test?", "Why not run many t-tests instead of ANOVA?", "What do I do after a significant ANOVA?", "What is a post hoc test?", "What does a significant interaction mean?", "Pearson or Spearman?", "What is a chi-square test?", "When should I use a rank-based test?", "How many people do I need for a medium effect?", "What is statistical power?", "My result is not significant. What now?"].map(q => ({ q })) },
    { name: "Measuring people", items: [
      "What is the difference between reliability and validity?", "What does alpha = .65 mean?", "My alpha is low. What can I do?", "Why do I need to reverse-score items?", "What is the difference between EFA and CFA?", "PCA vs factor analysis", "What is discriminant validity?"].map(q => ({ q })) },
    { name: "Regression and models", items: [
      "What is the difference between correlation and regression?", "What is multiple regression?", "What is R squared?", "What does VIF = 7 mean?", "My VIF is high. How do I fix it?", "What is a dummy variable?", "What is logistic regression?", "What does an odds ratio mean?", "What is the difference between odds and probability?", "What is Poisson regression?", "What is structural equation modeling?", "What is cluster analysis?", "What is a multilevel model?"].map(q => ({ q })) },
    { name: "Judging and reporting", items: [
      "Does correlation prove causation?", "What is a confounder?", "What is the difference between mediation and moderation?", "What is the bootstrap?", "What is Bayesian statistics?", "Why is random assignment important?", "What is overfitting?", "What is the difference between statistical and practical significance?", "Should I report observed power?"].map(q => ({ q })).concat([
      { q: "Which chart should I use?", has: "\\b(?:which|what|right|best) (?:chart|graph|plot)\\b",
        a: "Let your question choose it:\n\n- **Which is biggest?** A sorted bar chart\n- **How did it change over time?** A line chart\n- **How are the values spread out?** A histogram, or box plots to compare groups\n- **Do two numbers move together?** A scatter plot\n\nColor comes last. See {{to:choosing-chart.html|the full table}}." },
      { q: "How do I present results to executives?", has: "\\b(?:present|explain|show)\\b.*\\bto (?:my |the |our |an? )?(?:executives?|ceo|boss|board|managers?)\\b",
        a: "**Answer first, confidence second, method only when they ask.** Say what they should do, how big the effect is in dollars, people or days, and how sure you are. For example (made-up numbers): \"The training is worth keeping. It saves about 6 minutes per order, and very likely between 4 and 8.\"\n\nKeep the test statistics in an appendix. More in {{section:14.4}}." }
    ]) }
  ];
  const norm = s => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().toLowerCase();
  const own = FAQ.flatMap(g => g.items).filter(i => i.a);
  for (const i of own) i.re = new RegExp(i.has, "i");
  // the book's own answer: the same question first, then other ways of asking it
  function answer(question) {
    const q = norm(question);
    const i = own.find(i => norm(i.q) === q) || (q.length < 160 && own.find(i => i.re.test(q)));
    return i ? i.a : null;
  }
  window.PUFaq = { FAQ, answer };
})();
