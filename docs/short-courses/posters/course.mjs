// Make Posters, Flyers and Social Ads with AI. Short course 39 of the 50-course list.
// Build: see docs/short-courses/README.md. The final assessment pool is in final.private.mjs (not in the public repo).

export const META = {
  slug: "posters-and-ads-with-ai", prefix: "po", cert: "POST", file: "postersCourse", transcriptsName: "POSTERS_TRANSCRIPTS",
  title: "Make Posters, Flyers and Social Ads with AI",
  short: "Posters and Ads",
  tagline: "Make a poster people read and act on. Plan one clear message, create honest images with AI, add your text and logo in a free design app, and prepare the right file for WhatsApp or the printer. Free, with a certificate.",
  hours: "2 hours", level: "Starter",
  heroTitle: "One clear message. One poster that works.",
  spokenToWritten: [["Chat G P T", "ChatGPT"], ["P D F", "PDF"], ["J P G", "JPG"], ["P N G", "PNG"], ["Q R", "QR"]],
  outcomes: [
    "Turn a business goal into one clear poster message",
    "Lay out a poster so the eye finds what matters first",
    "Write image requests that show real Ugandan people and places",
    "Add correct text, prices and a logo in a free design app",
    "Prepare the right file for WhatsApp, Facebook and print",
    "Check a design for truth, permission and mistakes before it goes out"
  ],
  audience: ["Shop, salon and restaurant owners", "Churches, mosques, schools and clubs", "Young people who want to design for others", "Anyone who has to announce something"],
  faq: [
    { q: "Do I need to know how to draw?", a: "No. You need a clear message and some patience. AI and free design apps help with the rest." },
    { q: "Which app does the course use?", a: "The ideas work in any design app. The examples mention Canva, which has a free version, and AI assistants that can make images, such as ChatGPT, Gemini and Meta AI. Free limits change." },
    { q: "Can I do this on a phone?", a: "Yes. Everything can be done on a phone, although a computer is easier for large print work." },
    { q: "How long does it take?", a: "About two hours: six short lessons, a practical task after each, three quick quizzes and the final assessment." },
    { q: "How do I get the certificate?", a: "Watch every lesson, pass the three short quizzes with 70%, and pass the final assessment with 80%." }
  ]
};

export const MODULES = [
  { title: "Message and layout", blurb: "Decide what the poster must do, then arrange it so people see it in three seconds.", lessons: [1, 2], quiz: [
    ["What should you decide before opening a design app?", ["What one action the reader should take", "The font", "The frame", "The number of colours"], 0, "The action decides the message."],
    ["Which headline is clearest?", ["School shoes, 45,000 shillings, this week only", "Welcome to our amazing world of quality", "Best best best", "Shoes and other things"], 0, "It says what, how much and when."],
    ["Your poster has 120 words. What should you do first?", ["Cut it to what the reader needs", "Make the letters smaller", "Add a border", "Print it larger and hope"], 0, "People read a poster in seconds."],
    ["What should be the biggest thing on a poster?", ["The most important message", "The designer's name", "The date of printing", "The background"], 0, "Size shows importance."],
    ["Yellow letters on a white background are a problem because:", ["They are hard to read", "Yellow is unlucky", "White costs more", "Printers refuse"], 0, "Use strong contrast."],
    ["What is empty space on a poster for?", ["It helps the eye rest and find the message", "It is wasted", "It must be filled with stars", "It is for adverts"], 0, "Space makes the message stronger."]
  ] },
  { title: "Images and text", blurb: "Create honest pictures, then add words, prices and logo that are exactly right.", lessons: [3, 4], quiz: [
    ["Which image request is best?", ["A Ugandan woman selling fresh pineapples at a roadside stall in Kayunga, morning light, realistic photo, space at the top for text", "Nice picture", "Fruit", "Make it good"], 0, "Person, place, light, style and space for words."],
    ["Why add the text in a design app and not inside the AI image?", ["AI can misspell words and you can edit your text later", "AI cannot make images", "Text is not allowed", "It costs more"], 0, "Prices change, so text must be editable."],
    ["You sell chapati. For the photo of the food, the most honest choice is:", ["A clear photo of your own chapati", "An AI picture of better food", "A photo from another shop", "A film picture"], 0, "Customers should get what they see."],
    ["You found a lovely photo on another business's page. You should:", ["Not use it without permission", "Use it, the internet is free", "Crop out their logo", "Turn it black and white"], 0, "Photos belong to the people who made them."],
    ["How many fonts are enough for most posters?", ["One or two", "Seven", "Ten", "One per word"], 0, "Too many fonts look untidy."],
    ["Which detail must you read aloud digit by digit?", ["The phone number", "The slogan", "The colour code", "The file name"], 0, "One wrong digit sends customers away."]
  ] },
  { title: "Share, print and check", blurb: "The right size and file for each place, and a final check before it goes out.", lessons: [5, 6], quiz: [
    ["Which shape fits a WhatsApp status best?", ["Tall, like the phone screen", "Wide, like a banner", "Round", "Tiny"], 0, "A tall image fills the screen."],
    ["Which file do most printers prefer?", ["A print-quality PDF", "A screenshot", "A photo of the screen", "A voice note"], 0, "Ask your printer, but PDF is usually safest."],
    ["Why print one copy first?", ["To catch mistakes before paying for hundreds", "Printers demand it by law", "To use ink", "To share with rivals"], 0, "One test page can save a lot of money."],
    ["The poster says “50% off everything” but only shoes are reduced. You should:", ["Change it to say shoes only", "Leave it", "Add small hidden words", "Say it was AI"], 0, "An advert must be true."],
    ["You want to use a customer's photo on a flyer. First:", ["Ask for clear permission", "Post it and see", "Hide their name", "Ask a friend"], 0, "It is their face, so it is their choice."],
    ["Who should check the final design?", ["A second person who has not seen it before", "Nobody", "Only the AI", "The printer after printing"], 0, "Fresh eyes see mistakes."]
  ] }
];

export const LESSONS = [
{
  id: "po0-l1", n: 0, mod: "Welcome", title: "Welcome to Posters and Ads", icon: "👋", line: "Clear beats beautiful",
  slides: [
    { type: "cover", eyebrow: "Welcome", title: "Posters, Flyers and Ads", sub: "Clear, honest designs made with AI", pills: ["Free", "About 2 hours", "Certificate at the end"],
      beats: ["Hello, and welcome. I am happy you came.", "This is Make Posters, Flyers and Social Ads with A I, a free course from Welile School of A I. Perhaps you have a shop, a salon, a school, or a church event. You want people to know about it. In about two hours, you will make a poster that people read, understand, and act on."] },
    { type: "big", eyebrow: "Why this course", title: "A poster has about three seconds.", emoji: "👀", lines: ["Clear beats beautiful, every time."],
      beats: ["Think of someone passing your shop in a taxi. Or someone moving quickly through WhatsApp statuses. Your poster has about three seconds.", "In three seconds, clear beats beautiful, every time. The good news is that clear is easier to learn."] },
    { type: "list", eyebrow: "Our journey", title: "Six short lessons", items: [["One message", "What should people do?"], ["Layout", "What the eye sees first"], ["Images", "Real people and real places"], ["Text and logo", "Correct and easy to read"], ["Share and print", "The right size and file"], ["The final check", "True, permitted, no mistakes"]],
      beats: ["Here is our journey.", "First, one message. What should people do?", "Then, layout. What the eye sees first.", "Then, images, with real people, and real places.", "Then, text and logo, correct, and easy to read.", "Then, sharing and printing, with the right size and file.", "And finally, the last check, before the whole town sees it."] },
    { type: "big", eyebrow: "Our one rule", title: "Show only what <span class=\"violet\">the customer will really get.</span>", lines: ["A beautiful lie sells once."],
      beats: ["Before we begin, our one rule. Show only what the customer will really get.", "A I can make a picture of a cake that you cannot bake. That picture may bring a customer once. But the disappointment will send them away for ever. Honest designs bring people back. Let us begin."] }
  ]
},
{
  id: "po1-l1", n: 1, mod: "Lesson 1", title: "One message, one action", icon: "🎯", line: "What should people do?",
  summary: "Before design comes the message. Answer four questions: who is it for, what are you offering, why should they care now, and what should they do next. Then write a headline of about seven words or fewer, two or three facts, and one action such as call, visit or send a WhatsApp message. Ask AI for ten headline ideas, choose one, and change it into your own words. If you have two messages, make two posters. Leave out anything the reader does not need.",
  points: ["Who, what, why now, what next", "A headline of about seven words", "Two or three facts: price, place, date", "One action: call, visit or message", "Two messages means two posters", "Cut every word that does not help"],
  tryIt: { title: "Your poster words", steps: ["Answer the four questions for something you really want to announce.", "Ask AI for ten headlines under seven words, choose one and improve it.", "Write the full poster text in under 30 words."] },
  glossary: [["Headline", "The biggest words on the poster", "“Braids from 30,000”"], ["Call to action", "What you ask the reader to do", "“WhatsApp us today”"], ["Audience", "The people the poster is for", "Parents of new pupils"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 1", title: "One message, one action", sub: "What should people do?",
      beats: ["Welcome to lesson one. Most weak posters are not ugly. They are confused. They try to say everything, so nobody hears anything. Today, we choose one message."] },
    { type: "list", eyebrow: "Before you design", title: "Answer four questions", items: [["Who is it for?", "Parents, students, brides, farmers"], ["What is the offer?", "One thing, clearly named"], ["Why now?", "A date, a season, a need"], ["What should they do?", "Call, visit, or send a message"]],
      beats: ["Before you design, answer four questions.", "Who is it for? Not everyone. Parents, or students, or brides.", "What is the offer? One thing, clearly named.", "Why now? Perhaps school opens on Monday, or the offer ends on Saturday. If there is no true reason, leave it out. Do not invent a rush.", "And what should they do next? Call, visit, or send a message. Choose one."] },
    { type: "compare", eyebrow: "See the difference", title: "Say it like a person", left: ["😕", "Confusing", "“Welcome to Quality Stores, your home of excellence and more.”"], right: ["🙂", "Clear", "“School shoes, 45,000. Opposite Mbarara taxi park. Open until 8 pm.”"],
      beats: ["Look at the difference.", "Confusing. Welcome to Quality Stores, your home of excellence and more. More of what?", "Clear. School shoes, forty five thousand. Opposite Mbarara taxi park. Open until eight. A tired parent understands it at once, and knows where to go."] },
    { type: "flow", eyebrow: "The recipe", title: "Three parts, in this order", steps: [["📣", "HEADLINE", "About seven words"], ["📍", "FACTS", "Price, place, date"], ["👉🏾", "ACTION", "One next step"]],
      beats: ["So here is the recipe. Three parts.", "A headline, of about seven words. It says what you offer.", "Then two or three facts. The price, the place, and the date.", "And one action. Call this number. Or, send us a WhatsApp message. If you have a second message, make a second poster."] },
    { type: "big", eyebrow: "Ask AI like this", title: "“Give me 10 poster headlines, under 7 words, for a salon in Gulu that braids children's hair on Saturdays. Simple English. No big claims.”", lines: ["Choose one. Then make it sound like you."],
      beats: ["Now ask A I to help. Give me ten poster headlines, under seven words, for a salon in Gulu that braids children's hair on Saturdays. Simple English. No big claims.", "Why say, no big claims? Because A I loves words like best, number one, and guaranteed. If you cannot prove it, do not print it. Choose one headline, and change it until it sounds like you."] },
    { type: "try", eyebrow: "Your task", title: "Your poster words", items: ["Answer the four questions", "Ask for ten headlines, choose one", "Write the whole poster in 30 words"],
      beats: ["Your task. Pause the video.", "Think of something you really want to announce, and answer the four questions.", "Ask A I for ten headlines, choose one, and improve it.", "Then write all the words of the poster, in under thirty words. It will feel short. That is how you know it is right."] }
  ]
},
{
  id: "po2-l1", n: 2, mod: "Lesson 2", title: "Layout: what the eye sees first", icon: "📐", line: "Big, medium, small",
  summary: "Good layout guides the eye. Use three sizes: the headline is the biggest, the facts are medium, and the contact details are smaller but still easy to read. Use strong contrast, dark on light or light on dark. Line things up on one side or in the centre and keep the same spacing. Leave empty space, especially around the headline. Use two or three colours, preferably those of your business. Test it by looking at the poster for three seconds, or from across the room, and asking what you remember.",
  points: ["Three sizes: big, medium, small", "Strong contrast between words and background", "Line things up", "Leave empty space", "Two or three colours", "Do the three-second test"],
  tryIt: { title: "Sketch before screen", steps: ["Draw two small boxes on paper and sketch two layouts for your poster.", "Choose the one where the headline wins, and copy it into a free design app or template.", "Show it to someone for three seconds and ask what they remember."] },
  glossary: [["Layout", "How the parts are arranged", "Headline on top, photo below"], ["Contrast", "The difference between light and dark", "White letters on dark green"], ["Template", "A ready layout you can change", "A sale flyer in a design app"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 2", title: "What the eye sees first", sub: "Big, medium, small",
      beats: ["Welcome to lesson two. You have your words. Now let us arrange them, so that the eye knows where to go."] },
    { type: "cards", eyebrow: "Three sizes", title: "Size shows importance", cols: 3, cards: [["🅰️", "Big", "The headline"], ["🔤", "Medium", "Price, place, date"], ["🔡", "Small", "Contact, still readable"]],
      beats: ["First, use three sizes, because size shows importance.", "Big, for the headline. It should win, even from across the road.", "Medium, for the facts. The price, the place and the date.", "And small, for contact details. Small, but still easy to read without glasses. If everything is big, nothing is big."] },
    { type: "compare", eyebrow: "Contrast", title: "Can your grandmother read it?", left: ["🌫️", "Weak", "Yellow on white. Red on a busy photo."], right: ["🌗", "Strong", "White on dark green. Black on yellow."],
      beats: ["Second, contrast.", "Weak contrast is yellow words on white, or red words on a busy photo. The reader gives up.", "Strong contrast is white on dark green, or black on yellow. If your words must sit on a photo, put a plain, darker box behind them. Then ask, can my grandmother read it?"] },
    { type: "list", eyebrow: "Keep it tidy", title: "Three habits of good designers", items: [["Line things up", "All left, or all in the centre"], ["Leave space", "Especially around the headline"], ["Two or three colours", "The same ones every time"]],
      beats: ["Third, keep it tidy. Good designers have three habits.", "They line things up. All on the left, or all in the centre. Not a bit of each.", "They leave space, especially around the headline. Empty space is not waste. It is a frame.", "And they use two or three colours, the same ones every time, so people begin to recognise the business from far away."] },
    { type: "big", eyebrow: "Use a template", title: "Start from a template, then remove half of what is in it.", emoji: "✂️", lines: ["Canva and similar apps have many free ones."],
      beats: ["You do not need to begin with an empty page. Canva, and similar apps, have many free templates.", "Choose one with a layout like your sketch. Then remove about half of what is in it. The extra stars, the ribbons, and the second photo. Put in your own words, and your own colours."] },
    { type: "big", eyebrow: "The test", title: "Look for three seconds. Look away. What do you remember?", emoji: "⏱️", lines: ["If it is not the headline, change the sizes."],
      beats: ["Now the test. Look at the poster for three seconds, and look away. What do you remember?", "If it is not the headline, make the headline bigger, or make something else smaller. Better still, test it on someone who does not know what it is about."] },
    { type: "try", eyebrow: "Your task", title: "Sketch before screen", items: ["Sketch two layouts on paper", "Build the better one in a free app", "Do the three-second test"],
      beats: ["Your task. Pause the video.", "Take a pen, and draw two small boxes. Sketch two different layouts for your poster.", "Build the better one in a free design app, with a template if you like.", "Then show it to someone for three seconds, and ask what they remember."] }
  ]
},
{
  id: "po3-l1", n: 3, mod: "Lesson 3", title: "Images with AI", icon: "🖼️", line: "Real people, real places",
  summary: "For your own product, take a real photo: near a window or in soft daylight, on a plain background, with a clean lens. Use AI images for backgrounds, moods and ideas, not to show a product, place or result that does not exist. A good image request has five parts: who or what, where, light, style, and space for text. Say “Ugandan” and name the place, the clothes and the activity, or the picture may look like another country. Then look closely for strange hands, wrong details and false writing. Never make a fake picture of a real person, a fake customer or a fake before-and-after.",
  points: ["Your own product: take a real photo", "AI images: backgrounds, moods, ideas", "Who, where, light, style, space for text", "Name the place, clothes and activity", "Check hands, faces, signs and details", "No fake customers or fake results"],
  tryIt: { title: "One photo, one image", steps: ["Take a clean photo of a product or place near a window.", "Write an image request with all five parts for a background or mood picture.", "Zoom in and list anything strange, then ask for a better version."] },
  glossary: [["Image request", "The words that tell AI what picture to make", "“A tailor in Kitgum at work…”"], ["Background", "What is behind the main thing", "A plain green wall"], ["Mood", "The feeling of a picture", "Warm, calm, busy"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 3", title: "Images with AI", sub: "Real people, real places",
      beats: ["Welcome to lesson three. A good picture stops the eye. But which picture? A photo that you take, or one that A I makes? Both have their place."] },
    { type: "compare", eyebrow: "Which one?", title: "Photo or AI image?", left: ["📷", "Your own photo", "Your product, your shop, your team, your work."], right: ["🎨", "An AI image", "A background, a mood, an idea."],
      beats: ["Here is the simple rule.", "Use your own photo for your product, your shop, your team and your work. People are deciding whether to trust you, so show them the truth.", "Use an A I image for a background, a mood, or an idea. A sunrise behind the words. A classroom scene for a holiday programme."] },
    { type: "list", eyebrow: "Your own photo", title: "Four tips that cost nothing", items: [["Clean the lens", "Use a soft, dry cloth"], ["Use soft daylight", "Near a window or in shade"], ["Plain background", "A clean cloth or wall"], ["Take ten, keep one", "Move closer, change the angle"]],
      beats: ["For your own photo, four tips that cost nothing.", "Clean the lens. Your phone lives in your pocket.", "Use soft daylight, near a window, or in the shade. Strong midday sun makes hard shadows.", "Use a plain background. A clean cloth, or a wall.", "And take ten, but keep one. Move closer, and change the angle."] },
    { type: "list", eyebrow: "The image request", title: "Five parts", items: [["Who or what", "A Ugandan tailor in her thirties"], ["Where", "In a small workshop in Kitgum"], ["Light", "Soft morning light"], ["Style", "Realistic photo"], ["Space", "Empty wall on the left for words"]],
      beats: ["For an A I image, use five parts.", "Who, or what. A Ugandan tailor in her thirties, sewing a school uniform.", "Where. In a small workshop in Kitgum.", "Light. Soft morning light.", "Style. A realistic photo, not a cartoon.", "And space. An empty wall on the left, for words. Without the local details, A I may give you a street that looks like another country. So name the place, the clothes, and the work."] },
    { type: "cards", eyebrow: "Look closely", title: "Zoom in before you use it", cols: 4, cards: [["✋🏾", "Hands", "Count the fingers"], ["👁️", "Faces", "Natural or strange?"], ["🪧", "Signs", "False writing behind"], ["🌍", "Place", "Does it look like here?"]],
      beats: ["Before you use an A I image, zoom in.", "Hands. Count the fingers.", "Faces. Are they natural, also in the background?", "Signs. A I often writes nonsense on walls and shirts.", "And the place. Does it look like here? The plugs, the cars, the trees and the money? If something is strange, ask for a new version."] },
    { type: "big", eyebrow: "A firm line", title: "No fake customers. No fake results. No fake pictures of real people.", emoji: "🛑", lines: ["It is dishonest, and it can hurt someone."],
      beats: ["One firm line. No fake customers, with invented praise. No fake results, like a before and after that never happened. And no fake pictures of real people, whether a celebrity, or your neighbour.", "It is dishonest, it can hurt someone, and it can bring you legal trouble. Your real work is enough."] },
    { type: "try", eyebrow: "Your task", title: "One photo, one image", items: ["Take one clean product photo", "Write a five-part image request", "Zoom in, list what is strange, improve it"],
      beats: ["Your task. Pause the video.", "Take one clean photo of a product, or a place, near a window.", "Write an image request, with all five parts, for a background or a mood picture.", "Then zoom in, list anything strange, and ask for a better version."] }
  ]
},
{
  id: "po4-l1", n: 4, mod: "Lesson 4", title: "Text, prices and logo", icon: "🔤", line: "Correct and easy to read",
  summary: "Add words in the design app, not inside the AI image, because AI may misspell them and you cannot edit them later. Use one or two simple fonts. Short lines are easier to read than long ones, and sentences in capital letters are tiring. Write prices the same way everywhere, for example UGX 45,000, and give full dates such as Saturday 9 January. Place your logo once, in a corner, with space around it. A simple name in a clear font is a fine logo; if you use AI for logo ideas, check that it does not look like another company's. Check every number twice.",
  points: ["Add text in the design app", "One or two simple fonts", "Short lines, few capital letters", "Write prices and dates the same way", "Logo once, with space around it", "Do not copy another company's logo"],
  tryIt: { title: "Finish the poster", steps: ["Add your headline, facts and action to your layout with no more than two fonts.", "Place your business name or logo once, in a corner.", "Read every number aloud and call the phone number to test it."] },
  glossary: [["Font", "The style of the letters", "A plain, thick font for headlines"], ["Logo", "The sign of a business", "A name with a small leaf"], ["Brand", "What people recognise as you", "The same green and the same name"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 4", title: "Text, prices and logo", sub: "Correct and easy to read",
      beats: ["Welcome to lesson four. A single wrong number can waste a whole poster. So today, we slow down, and we get the words exactly right."] },
    { type: "big", eyebrow: "Words go on last", title: "Let AI make the picture. <span class=\"violet\">Add the words yourself.</span>", emoji: "✍🏾", lines: ["You can then correct a price in ten seconds."],
      beats: ["Many people ask A I to make the whole poster, with the words inside the picture. Sometimes it works. But often there is a spelling mistake, and you cannot fix it easily.", "So let A I make the picture, and add the words yourself, in the design app. Next month, when the price changes, you can correct it in ten seconds."] },
    { type: "list", eyebrow: "Easy to read", title: "Four rules for letters", items: [["One or two fonts", "One thick, one plain"], ["Short lines", "Five to eight words"], ["Few capital letters", "Not whole sentences"], ["Large enough", "Read it at arm's length on a phone"]],
      beats: ["Four rules for letters.", "One or two fonts. A thick one for the headline, and a plain one for the rest. Avoid curly letters for important information.", "Short lines. Five to eight words.", "Few capital letters. A whole sentence in capitals is tiring, and it feels like shouting.", "And large enough. Hold your phone at arm's length. If you cannot read it, neither can your customer."] },
    { type: "compare", eyebrow: "Numbers and dates", title: "Leave no questions", left: ["❓", "Unclear", "“45k. This Sat. Near stage.”"], right: ["✅", "Clear", "“UGX 45,000. Saturday 9 January, 10 am. Opposite Total, Wandegeya.”"],
      beats: ["Numbers and dates should leave no questions.", "Unclear. Forty five k, this Sat, near stage. Which Saturday? Which stage?", "Clear. Forty five thousand shillings. Saturday, the ninth of January, at ten in the morning. Opposite a place that everyone knows. Posters live longer than we expect, so always write the full date."] },
    { type: "list", eyebrow: "Your logo", title: "Simple is strong", items: [["Use it once", "In a corner, with space around it"], ["A name can be a logo", "In a clear font and one colour"], ["Be original", "Search before you use an AI idea"], ["Keep the original file", "In more than one place"]],
      beats: ["Now, your logo.", "Use it once, in a corner, with some space around it. A small logo on a clear poster looks more confident than a big one.", "Your name can be your logo, in a clear font, with one colour. Many famous companies do exactly that.", "Be original. You can ask A I for ideas, but it may give you something close to another company's sign. Search first, and never copy.", "And keep the original file, in more than one place."] },
    { type: "try", eyebrow: "Your task", title: "Finish the poster", items: ["Add the text, two fonts at most", "Place the name or logo once", "Read numbers aloud and test the phone number"],
      beats: ["Your task. Pause the video.", "Add your headline, facts and action to your layout, with two fonts at most.", "Place your business name, or your logo, once.", "Then read every number aloud, and actually call the phone number on the poster. You will be surprised how often this finds a mistake."] }
  ]
},
{
  id: "po5-l1", n: 5, mod: "Lesson 5", title: "Share it and print it", icon: "🖨️", line: "The right size and file",
  summary: "Choose the size before you design, because a wide poster cannot simply become a tall one. For WhatsApp status and stories use a tall shape, 1080 by 1920 pixels; for a post, a square of 1080 by 1080 works widely; for print, common sizes are A5 for flyers and A4 or A3 for posters. For phones, save a JPG or PNG. For print, export a print-quality PDF, keep important text away from the edge, and ask the printer about size, paper, colours and price for your quantity. Always print and check one copy first. A WhatsApp channel, status and groups can be free places to share, but follow each group's rules and do not send messages to people who did not ask.",
  points: ["Choose the size first", "Status: 1080 × 1920, tall", "Post: 1080 × 1080, square", "Phone: JPG or PNG. Print: PDF", "Keep text away from the edge", "Print one test copy first"],
  tryIt: { title: "One design, two places", steps: ["Make a tall version of your poster for WhatsApp status.", "Export a print PDF in A4 or A5 and look at it at full size.", "Write four questions for a printer and ask two printers for a price."] },
  glossary: [["Pixel", "A tiny dot that makes up a picture on a screen", "1080 pixels wide"], ["PDF", "A file that keeps its layout for printing", "poster-a4.pdf"], ["Margin", "The empty edge around a design", "One centimetre on each side"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 5", title: "Share it and print it", sub: "The right size and file",
      beats: ["Welcome to lesson five. The poster is ready. Now it must travel, to phones, and perhaps to paper. Each place wants its own size."] },
    { type: "cards", eyebrow: "Choose the size first", title: "Three common shapes", cols: 3, cards: [["📱", "Tall", "Status and stories, 1080 × 1920"], ["🟩", "Square", "Posts, 1080 × 1080"], ["📄", "Paper", "A5 flyer, A4 or A3 poster"]],
      beats: ["Choose the size before you design. There are three common shapes.", "Tall, for a WhatsApp status, and for stories. One thousand and eighty, by one thousand nine hundred and twenty pixels.", "Square, for posts on Facebook, Instagram, and in WhatsApp groups. One thousand and eighty, by one thousand and eighty.", "And paper. A five for a small flyer. A four, or A three, for a poster on the wall. Design apps list these sizes by name."] },
    { type: "compare", eyebrow: "Which file?", title: "Screen or paper", left: ["📲", "For phones", "JPG or PNG. Small and quick to open."], right: ["🖨️", "For print", "A print-quality PDF. Never a screenshot."],
      beats: ["Which file should you save?", "For phones, save a J P G, or a P N G. They are small, and quick to open.", "For print, save a P D F, and choose print quality. Never send a screenshot to a printer. It looks fine on the phone, and then it comes out blurred on the wall. When you send any design on WhatsApp, send it as a document, so it keeps its quality."] },
    { type: "list", eyebrow: "At the printer", title: "Ask before you pay", items: [["What size and paper?", "Ask to touch a sample"], ["What price for my quantity?", "Compare 50, 100 and 500"], ["How close to the edge?", "Keep words well inside"], ["Can I see one copy first?", "Check colour and spelling"]],
      beats: ["At the printer, ask before you pay.", "What size and paper do you recommend? Ask to touch a sample.", "What is the price for my quantity? Compare fifty, one hundred, and five hundred.", "How close to the edge can I print? Keep your words well inside, so nothing is cut off.", "And can I see one copy first? Colours on paper look darker than on a screen. One test copy can save you from five hundred mistakes."] },
    { type: "big", eyebrow: "Share with respect", title: "Your status, your page, and groups that allow it.", emoji: "🤝🏾", lines: ["Do not send adverts to people who did not ask."],
      beats: ["Where can you share for free? Your own status. Your own page. And groups that allow adverts.", "Read the group's rules first. And do not send adverts to strangers, or to a list of numbers that somebody sold you. People block those messages, and they remember the name."] },
    { type: "big", eyebrow: "Learn from it", title: "Ask every customer: how did you hear about us?", emoji: "📊", lines: ["Write the answers down for two weeks."],
      beats: ["Here is a free way to learn what works. Ask every new customer, how did you hear about us? Write down the answers for two weeks.", "Perhaps the status brings ten people, and the wall poster brings two. Now you know where to put your effort. Before you pay for adverts, always learn from the free ones."] },
    { type: "try", eyebrow: "Your task", title: "One design, two places", items: ["Make a tall version for status", "Export a print PDF and view it full size", "Ask two printers for a price"],
      beats: ["Your task. Pause the video.", "Make a tall version of your poster, for WhatsApp status. Do not stretch it. Move the parts.", "Export a print P D F, and look at it in full size.", "Then write four questions, and ask two printers for a price."] }
  ]
},
{
  id: "po6-l1", n: 6, mod: "Lesson 6", title: "The final check", icon: "✅", line: "True, permitted, no mistakes",
  summary: "Before a design goes out, check three things. Is it true? Prices, dates, offers and pictures must match what the customer gets; words like “cures”, “guaranteed” or “number one” need proof, and health products have special rules. Is it permitted? You need permission for people's faces, other people's photos, logos and music, and for putting posters on walls or streets, so ask the owner or the local authority. Is it correct? Read it backwards, test every phone number, link and QR code, and ask a second person. Save the original file so you can update it. If you design for others, agree the price, the number of changes and the date in writing.",
  points: ["True: price, date, offer, picture", "No “cures” or “guaranteed” claims", "Permission for faces, photos and logos", "Ask before putting posters on walls", "Test numbers, links and QR codes", "A second person checks it"],
  tryIt: { title: "Send it out", steps: ["Check your poster with the three questions: true, permitted, correct.", "Ask someone who has never seen it to find one mistake.", "Share it, and write down how many people respond in one week."] },
  glossary: [["Claim", "Something you say is true in an advert", "“Open 24 hours”"], ["Permission", "A clear yes from the owner or the person", "A written message from a customer"], ["QR code", "A square code that a phone camera can open", "A link to your WhatsApp"]],
  slides: [
    { type: "cover", eyebrow: "Lesson 6", title: "The final check", sub: "True, permitted, no mistakes",
      beats: ["Welcome to the final lesson. You are excited, and you want to press send. Wait five minutes. These are the most valuable five minutes of the whole job."] },
    { type: "cards", eyebrow: "Three questions", title: "Before it goes out", cols: 3, cards: [["💯", "True?", "Price, date, offer, picture"], ["🤝🏾", "Permitted?", "Faces, photos, logos, walls"], ["🔎", "Correct?", "Spelling, numbers, links"]],
      beats: ["Ask three questions before any design goes out.", "Is it true? The price, the date, the offer, and the picture.", "Is it permitted? The faces, the photos, the logos, and the walls.", "And is it correct? The spelling, the numbers, and the links. Let us look at each one."] },
    { type: "list", eyebrow: "Is it true?", title: "Words that need care", items: [["“Up to 50% off”", "Say which items"], ["“Number one”", "Who says so?"], ["“Guaranteed”", "What happens if it fails?"], ["“Cures”", "Never. Health products have strict rules"]],
      beats: ["Is it true? Some words need care.", "Up to fifty percent off. Say which items.", "Number one. Who says so?", "Guaranteed. What will you do if it fails?", "And cures. Never promise that something cures an illness. It can stop a sick person from getting real help. If you sell medicines or health products, ask the National Drug Authority about the rules, before you advertise."] },
    { type: "list", eyebrow: "Is it permitted?", title: "Ask first", items: [["A person's face", "A clear yes, and a parent's yes for a child"], ["Someone else's photo or logo", "Permission, or do not use it"], ["Walls, poles and streets", "Ask the owner or local authority"]],
      beats: ["Is it permitted? Ask first.", "A person's face needs a clear yes. For a child, ask the parent or guardian, and think twice.", "Someone else's photo, or logo, needs permission. If you cannot get it, do not use it.", "And walls, poles and streets belong to someone. Ask the owner, and ask your local authority. In many towns, putting up posters without permission can cost you money."] },
    { type: "big", eyebrow: "Is it correct?", title: "Read it from the last word to the first.", emoji: "🔁", lines: ["Then call the number, open the link, scan the QR code."],
      beats: ["Is it correct? Here is an old trick. Read the words from the last one to the first. Your brain stops guessing, and you see each word as it really is.", "Then call the number, open the link, and scan the Q R code. And give it to a second person, who has never seen it before."] },
    { type: "big", eyebrow: "If you design for others", title: "Agree the price, the date, and the number of changes, in writing.", emoji: "💼", lines: ["Start with one client. Keep every design you are proud of."],
      beats: ["Perhaps you would like to design for others. It is a real skill, and many small businesses need it.", "Before you start, agree the price, the date, and the number of changes, in writing. Two rounds of changes is common. Begin with one client, and keep every design that you are proud of. That is the start of your portfolio."] },
    { type: "big", eyebrow: "What comes next", title: "Take the final assessment, and get your certificate.", lines: ["20 questions · 80% to pass"],
      beats: ["You can now choose one message, guide the eye, make honest images, write clear text, prepare the right file, and check your work.", "Take the last short quiz, then the final assessment, twenty questions, with eighty percent to pass."] },
    { type: "try", eyebrow: "Your task", title: "Send it out", items: ["Check: true, permitted, correct", "Ask someone new to find one mistake", "Share it, and count responses for a week"],
      beats: ["Your last task. Pause the video.", "Check your poster with the three questions. True, permitted, correct.", "Ask someone who has never seen it to find one mistake.", "Then share it, and count how many people respond in one week. Well done. We cannot wait to see your work on the wall."] }
  ]
}
];

export { FINAL } from "./final.private.mjs";
