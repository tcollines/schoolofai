// Family Money and Savings Groups with AI. Combines short courses 19 (family budget) and 42 (run a savings group) of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).

export const META = {
  slug: 'family-money-and-savings', prefix: 'mn', cert: 'MONY', file: 'familyMoneyCourse', transcriptsName: 'FAMILY_MONEY_TRANSCRIPTS',
  title: 'Family Money and Savings Groups: Budget, Save and Keep Records with AI',
  short: 'Family Money and Savings',
  tagline: 'Use AI to make a family budget, plan for school fees and emergencies, borrow carefully, and keep clean savings group records and meeting reports. Free, with a certificate.',
  hours: '2 hours', level: 'Beginner',
  heroTitle: 'Know where your money goes. Then tell it where to go.',
  spokenToWritten: [['Chat G P T', 'ChatGPT'], ['What\'s App', 'WhatsApp'], ['V S L A', 'VSLA'], ['S A C C O', 'SACCO'], ['P I N', 'PIN']],
  outcomes: [
    'List your family income and expenses honestly and build a monthly budget',
    'Separate needs, wants and savings, and set a savings goal',
    'Plan ahead for school fees, rent and emergencies',
    'Compare the true cost of loans and avoid debt and mobile money traps',
    'Keep clear savings group records for savings, loans and repayments',
    'Write meeting minutes and a simple group report with AI, and check every figure'
  ],
  audience: ['Parents and households', 'Young people earning their first money', 'Savings group members', 'Treasurers, secretaries and chairpersons of VSLA and SACCO groups'],
  faq: [
    { q: 'Do I need to be good at maths?', a: 'No. You add, subtract and sometimes work out a percentage. The course shows simple methods, and you check any sum AI does.' },
    { q: 'Is it safe to type money details into AI?', a: 'Use amounts and labels only. Never type PINs, passwords, account numbers, ID numbers or members\' full names.' },
    { q: 'Which AI tool do I need?', a: 'Any free chatbot works: ChatGPT, Gemini, Meta AI or Claude.' },
    { q: 'How long does it take?', a: 'About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment.' },
    { q: 'Is this financial advice?', a: 'No. It teaches general good practice. For your own loans, investments or legal matters, speak to a qualified adviser or your group\'s officer.' }
  ]
};

export const MODULES = [
  { title: 'Your family budget', blurb: 'See where the money goes, then decide where it should go.', lessons: [1, 2], quiz: [
    ['What is the first step of a budget?', ['Borrow money', 'List all income and all expenses honestly', 'Buy a new phone', 'Guess'], 1, 'You cannot plan what you have not seen.'],
    ['Which is a need?', ['School fees', 'A second television', 'Daily soda', 'New earrings'], 0, 'Needs come first.'],
    ['When should you save?', ['Only if money remains', 'As soon as income arrives', 'Never', 'Once in ten years'], 1, 'Pay your savings first.'],
    ['Your expenses are more than income. What do you do?', ['Ignore it', 'Cut wants, plan needs, look for extra income', 'Borrow every month', 'Stop writing'], 1, 'Face the gap early.'],
    ['Why include small daily spending?', ['It is not needed', 'Small amounts add up to large sums in a month', 'To shame someone', 'To make the list long'], 1, '2,000 a day is about 60,000 a month.'],
    ['What should you not type into a chatbot?', ['Food costs', 'Your mobile money PIN', 'Rent amount', 'School fees total'], 1, 'Never share secrets.']
  ] },
  { title: 'Plan ahead and borrow wisely', blurb: 'School fees, emergencies and the true cost of a loan.', lessons: [3, 4], quiz: [
    ['School fees of 600,000 are due in 6 months. How much should you set aside monthly?', ['600,000', '100,000', '60,000', '10,000'], 1, '600,000 divided by 6.'],
    ['What is an emergency fund for?', ['Parties', 'Unexpected events such as illness or job loss', 'Daily lunch', 'Lending to strangers'], 1, 'For the unexpected.'],
    ['What must you know before borrowing?', ['Total to repay, fees, dates and penalties', 'Only the amount received', 'The lender\'s name only', 'Nothing'], 0, 'Know the full cost.'],
    ['You receive 100,000 and repay 130,000 in one month. The cost is:', ['Free', '30,000 for one month, which is very expensive', '3,000', '100,000'], 1, 'Thirty percent in a month.'],
    ['A caller asks for your PIN to "reverse a mistake". You:', ['Give it', 'Refuse and call the official number', 'Send money', 'Give half'], 1, 'No one needs your PIN.'],
    ['Which debt is most dangerous?', ['Borrowing to repay another loan', 'A planned loan with a clear repayment source', 'No debt', 'Saving'], 0, 'This leads to a debt trap.']
  ] },
  { title: 'Run a savings group well', blurb: 'Clear records, fair loans, minutes and reports that members trust.', lessons: [5, 6], quiz: [
    ['What should a group record for each member?', ['Savings, loans, repayments and balance', 'Only their name', 'Their clothes', 'Nothing'], 0, 'Every shilling recorded.'],
    ['Who should be able to see the records?', ['Only one person', 'Members, according to the group rules', 'Strangers', 'Nobody'], 1, 'Openness builds trust.'],
    ['A record has an error. What is the right fix?', ['Erase it secretly', 'Cross it out clearly, write the correct figure and sign with a witness', 'Tear out the page', 'Ignore it'], 1, 'Corrections must be visible.'],
    ['AI drafts meeting minutes. Before sharing you should:', ['Check names, figures and decisions', 'Send without reading', 'Add invented items', 'Delete the figures'], 0, 'Minutes must be accurate.'],
    ['What protects group money?', ['One person holding all keys and records', 'Shared duties and regular counting in the open', 'Secrecy', 'No records'], 1, 'Share responsibility.'],
    ['When using AI for group records, members\' names should be:', ['Typed in full with ID numbers', 'Replaced with member numbers', 'Posted online', 'Sold'], 1, 'Protect privacy.']
  ] }
];

export const LESSONS = [
{
  id: 'mn0-l1', n: 0, mod: 'Welcome', title: 'Welcome to Family Money and Savings', icon: '👋', line: 'Know where your money goes',
  slides: [
    { type: 'cover', eyebrow: 'Welcome', title: 'Family Money and Savings Groups', sub: 'Budget, save and keep records, with AI as your helper', pills: ['Free', 'About 2 hours', 'Certificate at the end'],
      beats: ['Hello, and welcome. We are very glad you are here. Money can be a difficult subject, so take your time with us. There is no shame here, whatever your situation is today.', 'This is Family Money and Savings Groups, a free course from Welile School of A I. In about two hours you will build a family budget, plan for the big costs, understand loans, and learn to keep clean records for a savings group.'] },
    { type: 'big', eyebrow: 'Why this course', title: 'Many families work hard and still run out before the month ends.', emoji: '💰', lines: ['A simple plan changes what you can see, and what you can do.'],
      beats: ['It happens in many homes. Money comes in, and before the month ends it is gone, and nobody is quite sure where it went.', 'Often the problem is not that people are careless. It is that nothing is written down, and every need arrives as a surprise. A simple plan will not create money, but it will show you where yours is going, and help you decide in advance.'] },
    { type: 'list', eyebrow: 'Our journey', title: 'Six short lessons', items: [
        ['See your money', 'Income and expenses'], ['Make a budget', 'Needs, wants and savings'], ['Plan ahead', 'School fees and emergencies'], ['Borrow wisely', 'Loans and mobile money traps'], ['Savings group records', 'Savings, loans, repayments'], ['Meetings and reports', 'Minutes and share-out']],
      beats: ['Here is our journey, six short lessons.', 'First, seeing your money, what comes in and what goes out.', 'Then, making a budget with needs, wants and savings.', 'Then, planning ahead for school fees and emergencies.', 'Then, borrowing wisely and avoiding traps.', 'Then, keeping records for a savings group.', 'And finally, meetings, reports and sharing out. If you are not in a group, those lessons still teach good record habits.'] },
    { type: 'big', eyebrow: 'Our one rule', title: 'AI helps you calculate and organise. <span class="violet">You decide, and you check.</span>', lines: ['Never type a PIN, password or account number.'],
      beats: ['Our one rule. A I can help you calculate and organise, but it can make mistakes, and it does not know your family. You decide, and you check the figures. And never type a P I N, a password or an account number into any chatbot. Let us begin.'] }
  ]
},
{
  id: 'mn1-l1', n: 1, mod: 'Lesson 1', title: 'See where your money goes', icon: '🔎', line: 'List income and expenses honestly',
  summary: 'A budget starts with the truth. List every source of income in a normal month, including irregular income, and use a careful low estimate for money that varies. Then list every expense: rent, food, water, power, transport, school, health, airtime and data, debt repayments, giving and small daily spending. Small daily amounts add up. Track for one week if you are unsure. Ask AI to organise the list into categories and total it, using labels and amounts only, then check the sums.',
  points: ['List all income; estimate low when it varies', 'List every expense, including small daily ones', 'Track one week if unsure', 'AI can sort into categories and total', 'No PINs, account numbers or names'],
  tryIt: { title: 'Your money list', steps: ['Write all income for a normal month.', 'Write every expense, including small daily ones.', 'Ask AI to group and total them, then check with a calculator.'] },
  glossary: [['Income', 'Money that comes in', 'Salary, sales, remittances'], ['Expense', 'Money that goes out', 'Food, rent, transport'], ['Irregular income', 'Money that changes from month to month', 'Casual work']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 1', title: 'See where your money goes', sub: 'List income and expenses honestly',
      beats: ['Welcome to lesson one. Before we plan anything, we need to see. This lesson is about looking at your money honestly, without blaming yourself or anyone else. You do not need to show these figures to anyone outside your home. They are for you, so that your decisions rest on facts and not on worry.'] },
    { type: 'list', eyebrow: 'Money in', title: 'List every source', items: [['Salary or wages', 'What actually reaches you'], ['Business or farm sales', 'A careful low figure'], ['Support and remittances', 'Only what is dependable'], ['Occasional work', 'Do not count it until it comes']],
      beats: ['Start with money coming in, in a normal month.', 'Your salary or wages, the amount that actually reaches you after any deductions. If you are paid weekly or daily, add up a normal month, so that everything is measured over the same period.', 'Sales from a business or farm. If it goes up and down, use a careful, low figure. For example, if some months bring five hundred thousand and others eight hundred thousand, plan with five hundred thousand, and treat anything extra as a bonus to save.', 'Support from relatives, only if it is dependable.', 'And occasional work. It is safer not to plan around it until the money is in your hand.'] },
    { type: 'cards', eyebrow: 'Money out', title: 'Do not forget any', cols: 4, cards: [['🏠', 'Home', 'Rent, water, power'], ['🍲', 'Food', 'Market and meals'], ['🎒', 'School and health', 'Fees, books, medicine'], ['📱', 'Small daily', 'Airtime, data, snacks']],
      beats: ['Then money going out.', 'The home, rent, water and power, charcoal or gas.', 'Food, from the market and meals outside.', 'School and health, fees, uniforms, books, transport and medicine.', 'And the small daily spending, airtime, data, snacks and boda rides. Also include debts you are repaying, and what you give to family or your place of worship.'] },
    { type: 'big', eyebrow: 'Small adds up', title: '2,000 a day is about <span class="violet">60,000 a month.</span>', lines: ['That is more than 700,000 in a year.'],
      beats: ['Look at what small amounts do. Two thousand shillings a day is about sixty thousand a month, and more than seven hundred thousand in a year. This is not a reason to feel bad about a cup of tea. It is simply worth knowing, so that you can choose. The same is true of airtime bought in small pieces, a daily soda or short boda rides.'] },
    { type: 'compare', eyebrow: 'Guess or track', title: 'Write it for one week', left: ['🤔', 'From memory', 'Big bills are remembered. Small spending disappears.'], right: ['✍️', 'Tracked', 'Write each payment the same day for seven days. The picture becomes clear.'],
      beats: ['If you are not sure where money goes, do not guess. Memory keeps the big bills and loses the small ones.', 'For seven days, write every payment on the same day you make it, in a small book or in your phone. At the end of the week you will usually find one or two surprises.'] },
    { type: 'big', eyebrow: 'Let AI help', title: '"Group these monthly amounts into categories, total each one, and show what is left."', lines: ['Give labels and amounts only. Check the totals.'],
      beats: ['Now A I can help. Type your list with labels and amounts only, and ask it to group them into categories, total each one, and show what is left after expenses. Then check the totals with your own calculator, because chatbots sometimes add wrongly. Ask it to mark any item that looks unusually large, and to show how much of your income each category takes. That picture, for example that food takes half of everything, helps you talk about choices calmly.'] },
    { type: 'try', eyebrow: 'Your task', title: 'Your money list', items: ['All income for a normal month', 'Every expense, small ones too', 'AI groups and totals; you check'],
      beats: ['Your task. Pause the video.', 'Write your income and every expense, ask A I to group and total them, and check the figures. If others share your household money, sit and do it together. It is much easier to agree on a plan when everyone has seen the numbers.'] }
  ]
},
{
  id: 'mn2-l1', n: 2, mod: 'Lesson 2', title: 'Needs, wants and savings', icon: '🧺', line: 'Make a budget you can keep',
  summary: 'A budget decides where money will go before it arrives. Separate needs (food, shelter, health, school, transport to work) from wants. Set savings aside as soon as income arrives, even a small amount. If expenses exceed income, reduce wants, look for cheaper ways to meet needs, and consider extra income. Agree the budget with your household, review it each month and allow a little flexibility. Give each savings amount a named goal and date.',
  points: ['Decide before you spend', 'Needs first, then savings, then wants', 'Save as soon as money arrives', 'Close any gap early', 'Name the goal and the date', 'Review every month together'],
  tryIt: { title: 'One-month budget', steps: ['Mark each expense as need or want.', 'Choose a savings amount and a named goal.', 'Ask AI to suggest a realistic budget, then adjust it with your family.'] },
  glossary: [['Budget', 'A plan for how money will be used', 'Food 200,000 this month'], ['Need', 'Something you cannot safely do without', 'Medicine'], ['Savings goal', 'What you are saving for, with an amount and date', '300,000 by June']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 2', title: 'Needs, wants and savings', sub: 'Make a budget you can keep',
      beats: ['Welcome to lesson two. Now that you can see your money, you can give it instructions. That is all a budget is, deciding where money will go before it starts to leave. A budget is not a punishment. It gives you permission to spend on what you decided, without worry.'] },
    { type: 'compare', eyebrow: 'Sort your list', title: 'Need or want?', left: ['🍲', 'Need', 'Food, shelter, medicine, school, transport to work.'], right: ['🎉', 'Want', 'Nice to have: extra outfits, daily treats, a bigger data bundle.'],
      beats: ['Go through your list and mark each item. A need is something your family cannot safely go without, food, shelter, medicine, school and getting to work. The same item can be a need for one family and a want for another. Transport may be a need if work is far away, and a want if it is a short walk.', 'A want is nice to have. Wants are not wrong, since rest and celebration matter too. But they come after needs and after savings. And honest families sometimes disagree, so talk about it kindly.'] },
    { type: 'flow', eyebrow: 'The order', title: 'When money arrives', steps: [['1️⃣', 'SAVE', 'First, even a little'], ['2️⃣', 'NEEDS', 'Rent, food, school'], ['3️⃣', 'WANTS', 'What remains']],
      beats: ['The order matters very much.', 'When money arrives, set savings aside first, even if it is small. If you wait to save what is left, there is usually nothing left. Even five thousand a week is a real beginning. The habit matters more than the size at first.', 'Then pay for needs.', 'And then enjoy wants from what remains. Some people keep savings in a separate place, such as their group or a separate account, so that it is not spent by accident.'] },
    { type: 'big', eyebrow: 'Name your goal', title: '"300,000 for school shoes and books by January."', lines: ['An amount, a purpose and a date.'],
      beats: ['Saving is easier when it has a name. Not just, I want to save, but, three hundred thousand for school shoes and books by January. An amount, a purpose and a date. Then you can work out how much to put aside each week. Put the goal where the family can see it, on a wall or in the front of your notebook, and mark each amount as you add it. Watching it grow gives encouragement in the hard weeks.'] },
    { type: 'list', eyebrow: 'If there is a gap', title: 'Spending more than you earn', items: [['Trim wants first', 'Which ones matter least?'], ['Cheaper ways to meet needs', 'Buy in season, share transport'], ['Find extra income', 'A skill, a small trade'], ['Ask for help early', 'Before the debt grows']],
      beats: ['What if the needs alone are more than the income? Many families are there, and it helps to face it early.', 'First trim the wants that matter least.', 'Then look for cheaper ways to meet needs, buying some foods in season, sharing transport, or saving power.', 'Think about extra income from a skill or a small trade.', 'And ask for help early, from family or your group, before borrowing piles up.'] },
    { type: 'big', eyebrow: 'Let AI help', title: '"Income 600,000. Here are my needs and wants. Suggest a budget that saves something, and tell me what you assumed."', lines: ['Then change it to fit real life.'],
      beats: ['Ask A I for a first draft. Income six hundred thousand, here are my needs and wants, suggest a budget that saves something, and tell me what you assumed. It may suggest things that do not fit your life, such as very low food costs. Change them. It is your budget, not the computer\'s.'] },
    { type: 'try', eyebrow: 'Your task', title: 'One-month budget', items: ['Mark needs and wants', 'Choose a named savings goal', 'Adjust the draft with your family'],
      beats: ['Your task. Pause the video.', 'Mark needs and wants, choose one savings goal with a date, and make next month\'s budget. At the end of that month, compare it with what really happened. The first budget is rarely right, and that is completely normal.'] }
  ]
},
{
  id: 'mn3-l1', n: 3, mod: 'Lesson 3', title: 'Plan for school fees and emergencies', icon: '🎒', line: 'Big costs should not be surprises',
  summary: 'Many crises are predictable: school terms, rent, licences and festive seasons. List each with its amount and due month, divide by the months left and set that aside. Start an emergency fund for illness, job loss or urgent travel; begin small and aim to grow it to one or more months of essential expenses. Keep it where you can reach it but not too easily. After using it, rebuild it. Ask AI for a yearly calendar of costs, then check dates and amounts with the school and landlord.',
  points: ['List yearly costs with month and amount', 'Divide by months left', 'Build an emergency fund, starting small', 'Keep it reachable but not tempting', 'Rebuild after use', 'Confirm dates and amounts'],
  tryIt: { title: 'Your year of costs', steps: ['List the big costs of the coming 12 months.', 'Work out the monthly amount for the next one.', 'Decide where your emergency money will be kept.'] },
  glossary: [['Sinking fund', 'Money set aside bit by bit for a known cost', 'School fees pot'], ['Emergency fund', 'Money kept only for the unexpected', 'Hospital visit'], ['Due date', 'When a payment must be made', 'Start of term']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 3', title: 'School fees and emergencies', sub: 'Big costs should not be surprises',
      beats: ['Welcome to lesson three. Some of the heaviest money worries come from costs that we already knew were coming. Let us take the surprise out of them. School fees do not arrive suddenly. We know roughly when the term starts, even if we wish it were later.'] },
    { type: 'list', eyebrow: 'Known costs', title: 'Look one year ahead', items: [['School terms', 'Fees, uniforms, books'], ['Rent', 'Monthly or several months ahead'], ['Seasons and celebrations', 'Holidays, ceremonies'], ['Yearly payments', 'Licences, renewals']],
      beats: ['Take a calendar, and look twelve months ahead.', 'School terms, with fees, uniforms, books and requirements. Ask the school for the full list, because requirements and transport can add a great deal to the fees themselves.', 'Rent, especially if it is paid several months at once.', 'Holidays and ceremonies that you know you will attend.', 'And yearly payments, such as licences. Write the month and the likely amount beside each one.'] },
    { type: 'flow', eyebrow: 'The method', title: 'Divide and set aside', steps: [['🧾', 'COST', '600,000 fees'], ['📅', 'MONTHS', '6 months left'], ['🏺', 'EACH MONTH', '100,000']],
      beats: ['Then use one simple method.', 'Take the cost, for example six hundred thousand for school fees.', 'Count the months until it is due, say six. Put that money in a separate place on the day you receive income, and label it, so that it is not mistaken for spare cash.', 'Divide, and set aside one hundred thousand every month. A frightening amount becomes a steady habit. If the monthly figure is too high, you have learnt it early enough to talk to the school or find another plan.'] },
    { type: 'compare', eyebrow: 'The unexpected', title: 'An emergency fund', left: ['😟', 'Without it', 'A sick child means an expensive loan, or selling something you need.'], right: ['🙂', 'With it', 'You can act quickly and calmly, then rebuild.'],
      beats: ['Some things cannot be planned, a sick child, a lost job, an urgent journey. Without savings, families often take costly loans or sell something important in a hurry. Think of the last emergency in your home. How did you pay for it, and what did it cost you afterwards? That memory is a good reason to start, even with a very small amount this week.', 'An emergency fund gives you time and choice. Begin very small, and let it grow towards one month of essential costs, and later more if you can.'] },
    { type: 'cards', eyebrow: 'Where to keep it', title: 'Reachable, not tempting', cols: 3, cards: [['🤝', 'Savings group', 'Social fund or savings'], ['🏦', 'Account', 'Bank or SACCO'], ['📱', 'Separate wallet', 'Keep the PIN private']],
      beats: ['Keep it where you can reach it in an emergency, but not so easily that it disappears on an ordinary day.', 'A savings group, which may also have a social fund.', 'A bank or S A C C O account.', 'Or a separate mobile money wallet, with a P I N that you keep to yourself. Check any charges before you choose.'] },
    { type: 'big', eyebrow: 'Rules for the fund', title: 'Use it for real emergencies, then <span class="violet">fill it again.</span>', lines: ['Agree at home what counts as an emergency.'],
      beats: ['Agree at home what counts as an emergency. A hospital visit does. A sale at the market does not. When you use the fund, do not feel you have failed. That is exactly what it was for. Simply start filling it again.'] },
    { type: 'try', eyebrow: 'Your task', title: 'Your year of costs', items: ['List 12 months of big costs', 'Work out the monthly amount', 'Choose where emergency money lives'],
      beats: ['Your task. Pause the video.', 'List the big costs of the next year, work out what to set aside for the nearest one, and decide where your emergency money will be kept. A I can turn your list into a calendar, but confirm the amounts and dates yourself.'] }
  ]
},
{
  id: 'mn4-l1', n: 4, mod: 'Lesson 4', title: 'Borrow wisely and avoid traps', icon: '⚠️', line: 'Know the full cost before you say yes',
  summary: 'Before borrowing, ask how much you receive, how much you repay in total, the fees, the dates, and what happens if you pay late. Compare over the same period. Short mobile loans can be very expensive. Borrow for a clear purpose with a clear source of repayment; avoid borrowing to repay another loan. Read terms about access to contacts in loan apps. Protect mobile money: never share your PIN or one-time code, verify "wrong transfer" requests by checking your own balance, and ignore prize or job fees. Seek help early if you cannot repay.',
  points: ['Total to repay, fees, dates, penalties', 'Short loans can be very expensive', 'Borrow only with a clear repayment source', 'Do not borrow to repay borrowing', 'Never share PIN or codes', 'Talk early if you cannot repay'],
  tryIt: { title: 'True cost check', steps: ['Find one loan offer you have seen.', 'Write what you receive and the total you repay.', 'Ask AI to compare it with a group loan, then check the sums.'] },
  glossary: [['Interest', 'The charge for borrowing', '10 percent a month'], ['Penalty', 'An extra charge for paying late', 'A daily fee'], ['Debt trap', 'Borrowing again and again to repay', 'One app repaying another']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 4', title: 'Borrow wisely', sub: 'Know the full cost before you say yes',
      beats: ['Welcome to lesson four. A loan can help a family or a business move forward. It can also pull a family backwards for years. The difference is often in the questions asked before saying yes. Borrowing is not shameful, and it is not automatically wise. It is a tool with a price, and you should know the price.'] },
    { type: 'list', eyebrow: 'Before you borrow', title: 'Five questions', items: [['How much will I receive?', 'After any fees taken first'], ['How much will I repay in total?', 'Every shilling'], ['By when?', 'All the dates'], ['What if I am late?', 'Penalties and consequences'], ['Where will repayment come from?', 'A real source']],
      beats: ['Ask five questions every time.', 'How much will actually reach me, after fees are taken off first? Ask for this as one figure in shillings, not only as a percentage, and ask to see the terms in writing.', 'How much will I repay in total?', 'On which dates?', 'What happens if I am late?', 'And where exactly will the repayment money come from? If you cannot answer the last one, pause.'] },
    { type: 'compare', eyebrow: 'Look closely', title: 'Small words, big cost', left: ['📲', 'Offer', '"Get 100,000 now!" Repay 130,000 in one month.'], right: ['🧮', 'Meaning', 'It costs 30,000 for a single month. Over many months that is very heavy.'],
      beats: ['Offers can sound gentle. Get one hundred thousand now, and repay one hundred and thirty thousand next month.', 'That is thirty thousand for a single month. Compare offers over the same length of time, and compare them with your group or S A C C O, which may be cheaper. Check their terms too. Also remember that some lenders charge again if you extend the loan, so the amount can keep climbing while the original debt stays almost the same.'] },
    { type: 'cards', eyebrow: 'Debt traps', title: 'Warning signs', cols: 3, cards: [['🔁', 'Borrowing to repay', 'One loan pays another'], ['📇', 'Wants your contacts', 'Apps that may shame you'], ['⏱️', 'Pressure', '"Today only"']],
      beats: ['Watch for warning signs. If you notice any of these, step back, and talk to someone before you sign or press accept.', 'Borrowing from one lender to repay another. That is how a small debt becomes a large one.', 'Loan apps that ask for your contacts and photos, which some have used to embarrass borrowers.', 'And pressure to decide immediately. A fair lender will let you think.'] },
    { type: 'list', eyebrow: 'Mobile money safety', title: 'Protect your wallet', items: [['Never share your PIN or code', 'Not even with an "agent" on the phone'], ['Check your own balance', 'Before "returning" money'], ['Pay no fee for a prize or job', 'Real ones do not ask']],
      beats: ['Protect your mobile money.', 'Never share your P I N or a code sent to your phone, not even with a caller who says they are from the company.', 'If someone says they sent money by mistake, check your real balance through the official menu, and call the company on its official number before you do anything.', 'And never pay a fee to receive a prize, a job or a loan you did not ask for.'] },
    { type: 'big', eyebrow: 'If you are stuck', title: 'Talk to the lender early, and to someone you trust.', lines: ['Silence usually makes it worse.'],
      beats: ['If you cannot repay, please do not hide or take another loan to cover it. Speak to the lender early and ask about a new schedule, and talk with someone you trust. Debt feels heavy and lonely, and sharing it often opens a way through.'] },
    { type: 'try', eyebrow: 'Your task', title: 'True cost check', items: ['Pick a loan offer', 'Write received and total repaid', 'Compare, and check the sums'],
      beats: ['Your task. Pause the video.', 'Take one loan offer you have seen, write what you would receive and what you would repay, and ask A I to compare it with another option. Check the sums yourself.'] }
  ]
},
{
  id: 'mn5-l1', n: 5, mod: 'Lesson 5', title: 'Keep clean savings group records', icon: '📒', line: 'Every shilling, written and visible',
  summary: 'A savings group lives on trust. Keep a members list with numbers, a savings record per member, a loan record (amount, date, charge, repayments, balance), a social fund record and a cash book. Record in the meeting, count money openly with witnesses, and share duties between chairperson, secretary, treasurer and counters. Correct errors by crossing out visibly and signing. A spreadsheet helps; AI can design columns and formulas, using member numbers instead of names. Check totals against the cash counted.',
  points: ['Member, savings, loan, social fund and cash records', 'Write during the meeting and count openly', 'Share duties', 'Correct errors visibly and sign', 'Use member numbers with AI', 'Totals must match the cash'],
  tryIt: { title: 'A record sheet', steps: ['Draw columns for one meeting: member number, savings, loan, repayment, balance.', 'Fill five sample rows.', 'Ask AI for totals formulas and test them.'] },
  glossary: [['Cash book', 'A running record of money in and out', 'Balance after each meeting'], ['Balance', 'What remains owed or held', 'Loan balance 40,000'], ['Reconcile', 'Check that records match the cash', 'Counted 250,000, book says 250,000']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 5', title: 'Savings group records', sub: 'Every shilling, written and visible',
      beats: ['Welcome to lesson five. A savings group runs on trust, and trust runs on records. Good records protect the members, and they protect the officers too. When money is shared, clear writing is a form of respect. Every member should be able to ask, what do I have in this group, and get a clear answer.'] },
    { type: 'cards', eyebrow: 'Five records', title: 'What to keep', cols: 3, cards: [['👥', 'Members', 'A number for each'], ['🏺', 'Savings and loans', 'Per member'], ['💵', 'Cash book', 'Money in and out, plus social fund']],
      beats: ['Keep these records.', 'A list of members, with a number for each one.', 'For each member, their savings, loans, repayments and balance. Each member can also keep a small passbook, stamped or signed in the meeting, so that two records exist and can be compared.', 'And a cash book showing all money in and out, with the social fund written separately, so that it is not mixed with savings.'] },
    { type: 'flow', eyebrow: 'In every meeting', title: 'Count, write, confirm', steps: [['🪙', 'COUNT', 'In front of members'], ['✍️', 'WRITE', 'At that moment'], ['✅', 'CONFIRM', 'Totals match the cash']],
      beats: ['In every meeting, follow the same steps.', 'Count the money in front of members.', 'Write it down there and then, not from memory at home. This takes a few extra minutes, and it saves hours of argument later. Say the closing figure aloud so that everyone hears the same number.', 'And before closing, confirm that the total in the book matches the cash in the box. If they differ, find out why before anyone leaves.'] },
    { type: 'list', eyebrow: 'Share the duties', title: 'No one holds everything', items: [['Chairperson', 'Leads the meeting and keeps order'], ['Secretary', 'Writes the records and minutes'], ['Treasurer', 'Keeps and pays out money'], ['Counters and key holders', 'Different people']],
      beats: ['Do not let one person hold everything.', 'The chairperson leads the meeting.', 'The secretary writes the records and minutes.', 'The treasurer keeps and pays out money.', 'And different members count the money and hold the keys. Sharing duties is not about suspecting anyone. It protects honest people from blame.'] },
    { type: 'compare', eyebrow: 'Mistakes happen', title: 'How to correct them', left: ['🙈', 'Wrong way', 'Erasing, using correction fluid or tearing out a page.'], right: ['🖊️', 'Right way', 'One line through the error, write the correct figure, and two people sign.'],
      beats: ['Everyone makes mistakes. What matters is how you correct them. Never erase or tear out a page, because it looks like hiding.', 'Draw one line through the wrong figure so it can still be read, write the correct one beside it, and have two people sign. Then tell the members.'] },
    { type: 'big', eyebrow: 'Let AI help', title: '"Make a spreadsheet layout for a savings group meeting with totals, using member numbers only."', lines: ['Test the formulas with small numbers first.'],
      beats: ['If your group uses a computer or phone spreadsheet, A I can suggest the columns and the formulas. Use member numbers, not names or I D numbers. Then test it with small figures that you can add in your head, to be sure the formulas are right before you rely on them.'] },
    { type: 'try', eyebrow: 'Your task', title: 'A record sheet', items: ['Columns for one meeting', 'Five sample rows', 'Totals that match'],
      beats: ['Your task. Pause the video.', 'Draw a sheet for one meeting with member number, savings, loan, repayment and balance. Fill in five sample rows, and check that the totals agree. If you are not in a group, use it for your family.'] }
  ]
},
{
  id: 'mn6-l1', n: 6, mod: 'Lesson 6', title: 'Meetings, reports and share-out', icon: '📋', line: 'Members should understand their own money',
  summary: 'Minutes record date, attendance, money received and paid, loans approved, decisions and actions with names of who is responsible. A short report shows opening balance, money in, money out, closing balance, loans outstanding and late repayments. At share-out, follow the group\'s written rules for how earnings are divided, show each member\'s calculation and agree it openly. AI can turn notes into tidy minutes and explain a calculation in simple words, but the officers verify every figure. Follow your group constitution and any registration or legal requirements.',
  points: ['Minutes: date, attendance, money, decisions, actions', 'Report: opening, in, out, closing, loans owed', 'Share-out follows written group rules', 'Show each member their calculation', 'AI drafts; officers verify', 'Follow the constitution and the law'],
  tryIt: { title: 'One meeting report', steps: ['Write rough notes from a real or imagined meeting.', 'Ask AI to turn them into minutes and a five-line money summary.', 'Check every figure and decision.'] },
  glossary: [['Minutes', 'The written record of a meeting', 'Decisions and who will act'], ['Share-out', 'Dividing savings and earnings at the end of a cycle', 'After twelve months'], ['Constitution', 'The group\'s written rules', 'Loan limits and fines']],
  slides: [
    { type: 'cover', eyebrow: 'Lesson 6', title: 'Meetings, reports and share-out', sub: 'Members should understand their own money',
      beats: ['Welcome to the final lesson. Records are only useful if members can understand them. Let us turn figures into clear minutes and reports. Many disagreements in groups begin not with dishonesty, but with members who never clearly understood what was decided or what the numbers meant.'] },
    { type: 'list', eyebrow: 'Minutes', title: 'What to write', items: [['Date and attendance', 'Who was present'], ['Money received and paid', 'Figures'], ['Decisions', 'Loans approved, rules changed'], ['Actions', 'Who will do what, by when']],
      beats: ['Good minutes are short and clear.', 'The date and who attended.', 'The money received and paid out.', 'The decisions, such as loans approved and on what terms.', 'And the actions, who will do what, and by when. Read them back at the next meeting.'] },
    { type: 'flow', eyebrow: 'A simple report', title: 'Five figures', steps: [['🔓', 'OPENING', 'What we had'], ['↕️', 'IN AND OUT', 'What moved'], ['🔒', 'CLOSING', 'What we have']],
      beats: ['A simple money report answers the questions every member has. Keep it to one page, and use the language your members understand best. Read it aloud for those who prefer to listen.', 'What did we have at the start?', 'What came in, and what went out?', 'And what do we have now? Add the loans still owed, and any repayments that are late, without shaming anyone in public.'] },
    { type: 'big', eyebrow: 'Let AI help', title: '"Turn these rough notes into clear minutes. Do not add anything that is not in the notes."', lines: ['Then check names, figures and decisions.'],
      beats: ['A I is very good at tidying rough notes. Ask it to turn them into clear minutes, and tell it not to add anything that is not in the notes, because it may fill gaps with invented details. Then check every figure and decision before anyone signs.'] },
    { type: 'compare', eyebrow: 'Share-out', title: 'Open, not secret', left: ['🤫', 'Risky', 'One person works it out alone and announces amounts.'], right: ['👀', 'Trusted', 'The written rule is read, each calculation is shown, and members confirm.'],
      beats: ['At the end of a cycle comes the share-out, a happy and a sensitive day. Do not let one person calculate alone.', 'Read the written rule for dividing savings and earnings, show each member their figures, give time for questions, and have them confirm. A I can explain a calculation in simple words, but the officers must verify it against the books.'] },
    { type: 'list', eyebrow: 'Stay within the rules', title: 'Protect the group', items: [['Follow your constitution', 'Or agree one if you have none'], ['Check registration rules', 'Ask the local office'], ['Guard members\' privacy', 'No personal data in chatbots']],
      beats: ['Finally, protect the group.', 'Follow your written constitution, and if you have none, agree one together.', 'Ask your local office about registration and any legal requirements for groups like yours.', 'And guard members\' privacy. Their names, phone numbers and balances do not belong in a public chatbot.'] },
    { type: 'big', eyebrow: 'What comes next', title: 'Take the final assessment, and get your certificate.', lines: ['20 questions · 80% to pass', 'May your home and your group grow steadily.'],
      beats: ['You have done well. You can now see your money, budget it, plan ahead, question a loan, and keep records people can trust. Take the last short quiz and then the final assessment, twenty questions with eighty percent to pass. May your home and your group grow steadily.'] },
    { type: 'try', eyebrow: 'Your task', title: 'One meeting report', items: ['Rough notes from a meeting', 'AI drafts minutes and summary', 'Check everything'],
      beats: ['One last task. Pause the video.', 'Write rough notes from a meeting, ask A I for minutes and a short money summary, and check every figure. Well done.'] }
  ]
}
];

export { FINAL } from './final.private.mjs';
