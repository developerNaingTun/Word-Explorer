export type PartOfSpeech = "noun" | "verb" | "adjective" | "adverb" | "phrase" | "preposition" | "pronoun" | "conjunction" | "interjection";

export interface Definition {
  word: string;
  partOfSpeech: PartOfSpeech;
  definition: string;
  example: string;
}

export interface DayContent {
  id: string;
  title: string;
  description: string;
  sentences: string[];
}

// Stop words that shouldn't be clickable
export const STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "but", "is", "are", "was", "were", "be", "been", "being",
  "in", "on", "at", "to", "for", "with", "about", "against", "between", "into", "through",
  "during", "before", "after", "above", "below", "to", "from", "up", "down", "in", "out",
  "on", "off", "over", "under", "again", "further", "then", "once", "here", "there", "when",
  "where", "why", "how", "all", "any", "both", "each", "few", "more", "most", "other", "some",
  "such", "no", "nor", "not", "only", "own", "same", "so", "than", "too", "very", "can",
  "will", "just", "should", "now", "it", "i", "you", "he", "she", "we", "they", "me", "him", "her", "us", "them"
]);

export const DAYS: DayContent[] = [
  {
    id: "day-1",
    title: "Day 1",
    description: "Ordering Coffee",
    sentences: [
      "I would appreciate a medium roast coffee, please.",
      "Could you recommend a pastry that pairs well with espresso?",
      "The atmosphere here is wonderfully tranquil.",
      "I prefer my beverage lukewarm rather than scalding.",
      "Do you have any alternatives to dairy milk?",
      "I'll simply settle for a classic Americano today."
    ]
  },
  {
    id: "day-2",
    title: "Day 2",
    description: "Work Emails",
    sentences: [
      "Please confirm receipt of this document at your earliest convenience.",
      "We need to expedite the approval process to meet the deadline.",
      "I am hesitant to proceed without further clarification.",
      "Could we arrange a brief meeting to align our strategies?",
      "I sincerely apologize for the delayed response.",
      "Let's tentatively schedule our review for next Thursday.",
      "I will ensure the modifications are implemented promptly."
    ]
  },
  {
    id: "day-3",
    title: "Day 3",
    description: "Travel & Transit",
    sentences: [
      "My flight itinerary was unexpectedly altered.",
      "We should embark on our journey before dusk.",
      "Can this accommodation facilitate late check-ins?",
      "The scenic route offers a breathtaking panorama of the valley.",
      "I need to replenish my transit card balance.",
      "Our excursion concluded with a delightful local feast."
    ]
  },
  {
    id: "day-4",
    title: "Day 4",
    description: "Casual Conversations",
    sentences: [
      "That anecdote was genuinely amusing.",
      "I vividly recall our last encounter.",
      "Let's refrain from discussing politics at dinner.",
      "She has a remarkable knack for making people feel comfortable.",
      "I am thoroughly exhausted after that prolonged stroll.",
      "It's quite peculiar how the weather fluctuates lately."
    ]
  },
  {
    id: "day-5",
    title: "Day 5",
    description: "Running Errands",
    sentences: [
      "I need to procure some fresh produce from the market.",
      "This particular brand is notably superior to its competitors.",
      "The cashier was exceptionally courteous today.",
      "I must remember to utilize these coupons before they expire.",
      "These apples appear slightly bruised.",
      "Let's navigate toward the beverage aisle next."
    ]
  }
];

// Combine all definitions into a single lookup map, lowercase keys
export const DICTIONARY: Record<string, Definition> = {
  // Day 1
  "would": { word: "would", partOfSpeech: "verb", definition: "Used to express a polite request or desire.", example: "I would like some water." },
  "appreciate": { word: "appreciate", partOfSpeech: "verb", definition: "To be grateful or thankful for something.", example: "I appreciate your help." },
  "medium": { word: "medium", partOfSpeech: "adjective", definition: "About halfway between two extremes of size or another quality.", example: "A medium shirt fits him best." },
  "roast": { word: "roast", partOfSpeech: "noun", definition: "Coffee beans that have been roasted to a particular degree.", example: "I prefer a dark roast." },
  "coffee": { word: "coffee", partOfSpeech: "noun", definition: "A hot drink made from the roasted and ground seeds of a tropical shrub.", example: "I drink coffee every morning." },
  "please": { word: "please", partOfSpeech: "adverb", definition: "Used in polite requests or questions.", example: "Please pass the salt." },
  "could": { word: "could", partOfSpeech: "verb", definition: "Used to indicate possibility or make a polite request.", example: "Could you help me?" },
  "recommend": { word: "recommend", partOfSpeech: "verb", definition: "To suggest as a good course of action.", example: "I highly recommend this book." },
  "pastry": { word: "pastry", partOfSpeech: "noun", definition: "A dough of flour, fat, and water, baked and typically sweetened.", example: "We ate a delicious pastry at the bakery." },
  "that": { word: "that", partOfSpeech: "pronoun", definition: "Used to identify a specific person or thing observed or heard by the speaker.", example: "That is a good idea." },
  "pairs": { word: "pairs", partOfSpeech: "verb", definition: "To put together or join to form a pair.", example: "This wine pairs well with seafood." },
  "well": { word: "well", partOfSpeech: "adverb", definition: "In a good or satisfactory way.", example: "He plays the piano well." },
  "espresso": { word: "espresso", partOfSpeech: "noun", definition: "Strong black coffee made by forcing steam through ground coffee beans.", example: "I ordered a double espresso." },
  "atmosphere": { word: "atmosphere", partOfSpeech: "noun", definition: "The pervading tone or mood of a place or situation.", example: "The restaurant has a romantic atmosphere." },
  "wonderfully": { word: "wonderfully", partOfSpeech: "adverb", definition: "In a way that inspires delight or admiration.", example: "She sang wonderfully." },
  "tranquil": { word: "tranquil", partOfSpeech: "adjective", definition: "Free from disturbance; calm.", example: "The lake was tranquil in the early morning." },
  "prefer": { word: "prefer", partOfSpeech: "verb", definition: "To like better than another or others.", example: "I prefer tea over coffee." },
  "my": { word: "my", partOfSpeech: "pronoun", definition: "Belonging to or associated with the speaker.", example: "This is my house." },
  "beverage": { word: "beverage", partOfSpeech: "noun", definition: "A drink, especially one other than water.", example: "What is your favorite beverage?" },
  "lukewarm": { word: "lukewarm", partOfSpeech: "adjective", definition: "Only slightly warm.", example: "The bath water was lukewarm." },
  "rather": { word: "rather", partOfSpeech: "adverb", definition: "Used to indicate one's preference in a particular matter.", example: "I would rather stay home." },
  "scalding": { word: "scalding", partOfSpeech: "adjective", definition: "Very hot; burning.", example: "She poured scalding water into the cup." },
  "do": { word: "do", partOfSpeech: "verb", definition: "To perform an action, the precise nature of which is often unspecified.", example: "What do you want to do?" },
  "have": { word: "have", partOfSpeech: "verb", definition: "To possess, own, or hold.", example: "I have a pen." },
  "alternatives": { word: "alternatives", partOfSpeech: "noun", definition: "One of two or more available possibilities.", example: "We are exploring alternative solutions." },
  "dairy": { word: "dairy", partOfSpeech: "adjective", definition: "Containing or made from milk.", example: "I avoid dairy products." },
  "milk": { word: "milk", partOfSpeech: "noun", definition: "An opaque white fluid rich in fat and protein.", example: "A glass of milk." },
  "i'll": { word: "i'll", partOfSpeech: "pronoun", definition: "Contraction of 'I will'.", example: "I'll be there soon." },
  "simply": { word: "simply", partOfSpeech: "adverb", definition: "In a straightforward or basic manner.", example: "She simply smiled." },
  "settle": { word: "settle", partOfSpeech: "verb", definition: "To resolve or reach an agreement about.", example: "Let's settle this argument." },
  "classic": { word: "classic", partOfSpeech: "adjective", definition: "Judged over a period of time to be of the highest quality.", example: "It's a classic novel." },
  "americano": { word: "americano", partOfSpeech: "noun", definition: "A drink of espresso diluted with hot water.", example: "An Americano is less intense than pure espresso." },
  "today": { word: "today", partOfSpeech: "noun", definition: "On or in the course of this present day.", example: "What are you doing today?" },
  
  // Day 2
  "please": { word: "please", partOfSpeech: "adverb", definition: "Used in polite requests.", example: "Please open the door." },
  "confirm": { word: "confirm", partOfSpeech: "verb", definition: "Establish the truth or correctness of something.", example: "Could you confirm your appointment?" },
  "receipt": { word: "receipt", partOfSpeech: "noun", definition: "The action of receiving something or the fact of its being received.", example: "Please acknowledge receipt of this letter." },
  "this": { word: "this", partOfSpeech: "pronoun", definition: "Used to identify a specific person or thing close at hand.", example: "This is a great book." },
  "document": { word: "document", partOfSpeech: "noun", definition: "A piece of written, printed, or electronic matter that provides information.", example: "Please sign this document." },
  "your": { word: "your", partOfSpeech: "pronoun", definition: "Belonging to or associated with the person or people that the speaker is addressing.", example: "What is your name?" },
  "earliest": { word: "earliest", partOfSpeech: "adjective", definition: "Happening or done before the usual or expected time.", example: "At your earliest convenience." },
  "convenience": { word: "convenience", partOfSpeech: "noun", definition: "The state of being able to proceed with something with little effort or difficulty.", example: "Services should be run for the convenience of customers." },
  "need": { word: "need", partOfSpeech: "verb", definition: "Require something because it is essential.", example: "I need some sleep." },
  "expedite": { word: "expedite", partOfSpeech: "verb", definition: "Make an action or process happen sooner or be accomplished more quickly.", example: "He promised to expedite economic reforms." },
  "approval": { word: "approval", partOfSpeech: "noun", definition: "The action of officially agreeing to something or accepting it as satisfactory.", example: "The plan needs the mayor's approval." },
  "process": { word: "process", partOfSpeech: "noun", definition: "A series of actions or steps taken in order to achieve a particular end.", example: "The application process is simple." },
  "meet": { word: "meet", partOfSpeech: "verb", definition: "Fulfill or satisfy a request, requirement, or condition.", example: "We must meet the deadline." },
  "deadline": { word: "deadline", partOfSpeech: "noun", definition: "The latest time or date by which something should be completed.", example: "The deadline for submissions is Friday." },
  "am": { word: "am", partOfSpeech: "verb", definition: "First person singular present of be.", example: "I am happy." },
  "hesitant": { word: "hesitant", partOfSpeech: "adjective", definition: "Tentative, unsure, or slow in acting or speaking.", example: "Clients are hesitant to buy." },
  "proceed": { word: "proceed", partOfSpeech: "verb", definition: "Begin or continue a course of action.", example: "We can proceed with our plan." },
  "without": { word: "without", partOfSpeech: "preposition", definition: "In the absence of.", example: "I cannot live without music." },
  "further": { word: "further", partOfSpeech: "adjective", definition: "More distant in space than another item of the same kind.", example: "We need further details." },
  "clarification": { word: "clarification", partOfSpeech: "noun", definition: "The action of making a statement or situation less confused and more comprehensible.", example: "Please provide clarification on this issue." },
  "arrange": { word: "arrange", partOfSpeech: "verb", definition: "Put things in a neat, attractive, or required order.", example: "They arranged a meeting." },
  "brief": { word: "brief", partOfSpeech: "adjective", definition: "Of short duration.", example: "We had a brief conversation." },
  "meeting": { word: "meeting", partOfSpeech: "noun", definition: "An assembly of people, especially the members of a society or committee, for discussion or entertainment.", example: "The meeting is at 2 PM." },
  "align": { word: "align", partOfSpeech: "verb", definition: "Place or arrange things in a straight line.", example: "We need to align our goals." },
  "our": { word: "our", partOfSpeech: "pronoun", definition: "Belonging to or associated with the speaker and one or more other people.", example: "This is our house." },
  "strategies": { word: "strategies", partOfSpeech: "noun", definition: "Plans of action or policy designed to achieve a major or overall aim.", example: "Business strategies." },
  "sincerely": { word: "sincerely", partOfSpeech: "adverb", definition: "In a sincere or genuine way.", example: "I sincerely hope you feel better." },
  "apologize": { word: "apologize", partOfSpeech: "verb", definition: "Express regret for something that one has done wrong.", example: "I apologize for the delay." },
  "delayed": { word: "delayed", partOfSpeech: "adjective", definition: "Late; not on time.", example: "The flight is delayed." },
  "response": { word: "response", partOfSpeech: "noun", definition: "A verbal or written answer.", example: "We await your response." },
  "let's": { word: "let's", partOfSpeech: "phrase", definition: "Contraction of 'let us', used to make a suggestion.", example: "Let's go." },
  "tentatively": { word: "tentatively", partOfSpeech: "adverb", definition: "In a way that lacks confidence; hesitantly.", example: "We tentatively agreed." },
  "schedule": { word: "schedule", partOfSpeech: "verb", definition: "Arrange or plan an event to take place at a particular time.", example: "Schedule a meeting." },
  "review": { word: "review", partOfSpeech: "noun", definition: "A formal assessment or examination of something.", example: "A review of the system." },
  "next": { word: "next", partOfSpeech: "adjective", definition: "Coming immediately after the present one in order, time, or space.", example: "See you next week." },
  "thursday": { word: "thursday", partOfSpeech: "noun", definition: "The day of the week before Friday and following Wednesday.", example: "We meet on Thursday." },
  "ensure": { word: "ensure", partOfSpeech: "verb", definition: "Make certain that something shall occur or be the case.", example: "Ensure the door is locked." },
  "modifications": { word: "modifications", partOfSpeech: "noun", definition: "Changes made.", example: "We made some modifications to the plan." },
  "implemented": { word: "implemented", partOfSpeech: "verb", definition: "Put a decision, plan, agreement into effect.", example: "The rules were implemented." },
  "promptly": { word: "promptly", partOfSpeech: "adverb", definition: "With little or no delay; immediately.", example: "He replied promptly." },
  
  // Day 3
  "flight": { word: "flight", partOfSpeech: "noun", definition: "The action or process of flying through the air.", example: "My flight departs at noon." },
  "itinerary": { word: "itinerary", partOfSpeech: "noun", definition: "A planned route or journey.", example: "We received our travel itinerary." },
  "was": { word: "was", partOfSpeech: "verb", definition: "First and third-person singular past of be.", example: "It was a good day." },
  "unexpectedly": { word: "unexpectedly", partOfSpeech: "adverb", definition: "In a way that was not expected or regarded as likely.", example: "He arrived unexpectedly." },
  "altered": { word: "altered", partOfSpeech: "verb", definition: "Changed or modified.", example: "The plans were altered." },
  "embark": { word: "embark", partOfSpeech: "verb", definition: "Go on board a ship, aircraft, or other vehicle.", example: "We will embark on a new adventure." },
  "journey": { word: "journey", partOfSpeech: "noun", definition: "An act of traveling from one place to another.", example: "A long journey." },
  "dusk": { word: "dusk", partOfSpeech: "noun", definition: "The darker stage of twilight.", example: "We arrived at dusk." },
  "accommodation": { word: "accommodation", partOfSpeech: "noun", definition: "A room, group of rooms, or building in which someone may live or stay.", example: "They booked cheap accommodation." },
  "facilitate": { word: "facilitate", partOfSpeech: "verb", definition: "Make an action or process easy or easier.", example: "Schools were located to facilitate the local community." },
  "late": { word: "late", partOfSpeech: "adjective", definition: "Doing something or taking place after the expected, proper, or usual time.", example: "I am late for work." },
  "check-ins": { word: "check-ins", partOfSpeech: "noun", definition: "The act of reporting one's presence and registering.", example: "Late check-ins are allowed." },
  "scenic": { word: "scenic", partOfSpeech: "adjective", definition: "Providing or relating to views of impressive or beautiful natural scenery.", example: "A scenic drive." },
  "route": { word: "route", partOfSpeech: "noun", definition: "A way or course taken in getting from a starting point to a destination.", example: "Take the quickest route." },
  "offers": { word: "offers", partOfSpeech: "verb", definition: "Presents or proffers something for someone to accept or reject as so desired.", example: "He offers his help." },
  "breathtaking": { word: "breathtaking", partOfSpeech: "adjective", definition: "Astonishing or awe-inspiring in quality, so as to take one's breath away.", example: "A breathtaking view." },
  "panorama": { word: "panorama", partOfSpeech: "noun", definition: "An unbroken view of the whole region surrounding an observer.", example: "The tower offers a panorama of the city." },
  "valley": { word: "valley", partOfSpeech: "noun", definition: "A low area of land between hills or mountains.", example: "A beautiful green valley." },
  "replenish": { word: "replenish", partOfSpeech: "verb", definition: "Fill something up again.", example: "He replenished my glass." },
  "transit": { word: "transit", partOfSpeech: "noun", definition: "The carrying of people, goods, or materials from one place to another.", example: "Public transit." },
  "card": { word: "card", partOfSpeech: "noun", definition: "A piece of thick, stiff paper or fine pasteboard.", example: "A transit card." },
  "balance": { word: "balance", partOfSpeech: "noun", definition: "An even distribution of weight enabling someone or something to remain upright and steady.", example: "Account balance." },
  "excursion": { word: "excursion", partOfSpeech: "noun", definition: "A short journey or trip, especially one engaged in as a leisure activity.", example: "A weekend excursion." },
  "concluded": { word: "concluded", partOfSpeech: "verb", definition: "Bring something to an end.", example: "The meeting concluded." },
  "delightful": { word: "delightful", partOfSpeech: "adjective", definition: "Causing delight; charming.", example: "A delightful evening." },
  "local": { word: "local", partOfSpeech: "adjective", definition: "Belonging or relating to a particular area or neighborhood.", example: "Local food." },
  "feast": { word: "feast", partOfSpeech: "noun", definition: "A large meal, typically one in celebration of something.", example: "A wedding feast." },

  // Day 4
  "anecdote": { word: "anecdote", partOfSpeech: "noun", definition: "A short and amusing or interesting story about a real incident or person.", example: "He told a funny anecdote." },
  "genuinely": { word: "genuinely", partOfSpeech: "adverb", definition: "In a truthful way.", example: "I am genuinely sorry." },
  "amusing": { word: "amusing", partOfSpeech: "adjective", definition: "Causing laughter and providing entertainment.", example: "An amusing story." },
  "vividly": { word: "vividly", partOfSpeech: "adverb", definition: "In a way that produces powerful feelings or strong, clear images in the mind.", example: "I vividly remember that day." },
  "recall": { word: "recall", partOfSpeech: "verb", definition: "Bring a fact, event, or situation back into one's mind.", example: "I cannot recall his name." },
  "last": { word: "last", partOfSpeech: "adjective", definition: "Coming after all others in time or order.", example: "The last time we met." },
  "encounter": { word: "encounter", partOfSpeech: "noun", definition: "An unexpected or casual meeting with someone or something.", example: "Our first encounter." },
  "refrain": { word: "refrain", partOfSpeech: "verb", definition: "Stop oneself from doing something.", example: "Please refrain from smoking." },
  "discussing": { word: "discussing", partOfSpeech: "verb", definition: "Talk about something with another person or group of people.", example: "We were discussing the plan." },
  "politics": { word: "politics", partOfSpeech: "noun", definition: "The activities associated with the governance of a country or other area.", example: "He is interested in politics." },
  "dinner": { word: "dinner", partOfSpeech: "noun", definition: "The main meal of the day.", example: "We had dinner at 7 PM." },
  "has": { word: "has", partOfSpeech: "verb", definition: "Third person singular present of have.", example: "She has a dog." },
  "remarkable": { word: "remarkable", partOfSpeech: "adjective", definition: "Worthy of attention; striking.", example: "A remarkable achievement." },
  "knack": { word: "knack", partOfSpeech: "noun", definition: "An acquired or natural skill at performing a task.", example: "She has a knack for cooking." },
  "making": { word: "making", partOfSpeech: "verb", definition: "Forming something by putting parts together.", example: "Making friends." },
  "people": { word: "people", partOfSpeech: "noun", definition: "Human beings in general or considered collectively.", example: "A lot of people were there." },
  "feel": { word: "feel", partOfSpeech: "verb", definition: "Experience an emotion or sensation.", example: "I feel good." },
  "comfortable": { word: "comfortable", partOfSpeech: "adjective", definition: "Providing physical ease and relaxation.", example: "A comfortable chair." },
  "thoroughly": { word: "thoroughly", partOfSpeech: "adverb", definition: "In a thorough manner; completely.", example: "I was thoroughly confused." },
  "exhausted": { word: "exhausted", partOfSpeech: "adjective", definition: "Drained of one's physical or mental resources; very tired.", example: "I was exhausted after work." },
  "prolonged": { word: "prolonged", partOfSpeech: "adjective", definition: "Continuing for a long time or longer than usual.", example: "A prolonged silence." },
  "stroll": { word: "stroll", partOfSpeech: "noun", definition: "A short leisurely walk.", example: "We took a stroll in the park." },
  "it's": { word: "it's", partOfSpeech: "phrase", definition: "Contraction of 'it is'.", example: "It's raining." },
  "quite": { word: "quite", partOfSpeech: "adverb", definition: "To a certain or fairly significant extent or degree.", example: "It is quite cold." },
  "peculiar": { word: "peculiar", partOfSpeech: "adjective", definition: "Strange or odd; unusual.", example: "A peculiar smell." },
  "weather": { word: "weather", partOfSpeech: "noun", definition: "The state of the atmosphere at a place and time.", example: "The weather is nice." },
  "fluctuates": { word: "fluctuates", partOfSpeech: "verb", definition: "Rise and fall irregularly in number or amount.", example: "Prices fluctuate." },
  "lately": { word: "lately", partOfSpeech: "adverb", definition: "Recently; not long ago.", example: "I haven't seen him lately." },

  // Day 5
  "procure": { word: "procure", partOfSpeech: "verb", definition: "Obtain something, especially with care or effort.", example: "He managed to procure a ticket." },
  "some": { word: "some", partOfSpeech: "pronoun", definition: "An unspecified amount or number of.", example: "I need some time." },
  "fresh": { word: "fresh", partOfSpeech: "adjective", definition: "Recently made or obtained; not canned, frozen, or otherwise preserved.", example: "Fresh fruit." },
  "produce": { word: "produce", partOfSpeech: "noun", definition: "Things that have been produced or grown, especially by farming.", example: "Fresh produce." },
  "market": { word: "market", partOfSpeech: "noun", definition: "A regular gathering of people for the purchase and sale of provisions, livestock, and other commodities.", example: "The farmers' market." },
  "particular": { word: "particular", partOfSpeech: "adjective", definition: "Used to single out an individual member of a specified group or class.", example: "This particular book." },
  "brand": { word: "brand", partOfSpeech: "noun", definition: "A type of product manufactured by a particular company under a particular name.", example: "A new brand of soap." },
  "notably": { word: "notably", partOfSpeech: "adverb", definition: "In particular; especially.", example: "It was a notably cold day." },
  "superior": { word: "superior", partOfSpeech: "adjective", definition: "Higher in rank, status, or quality.", example: "A superior product." },
  "its": { word: "its", partOfSpeech: "pronoun", definition: "Belonging to or associated with a thing previously mentioned or easily identified.", example: "The dog bit its tail." },
  "competitors": { word: "competitors", partOfSpeech: "noun", definition: "An organization or country that is engaged in commercial or economic competition with others.", example: "Our main competitors." },
  "cashier": { word: "cashier", partOfSpeech: "noun", definition: "A person handling payments and receipts in a shop, bank, or business.", example: "The cashier was polite." },
  "exceptionally": { word: "exceptionally", partOfSpeech: "adverb", definition: "To a greater degree than normal; unusually.", example: "She is exceptionally talented." },
  "courteous": { word: "courteous", partOfSpeech: "adjective", definition: "Polite, respectful, or considerate in manner.", example: "A courteous reply." },
  "must": { word: "must", partOfSpeech: "verb", definition: "Be obliged to; should.", example: "I must go." },
  "remember": { word: "remember", partOfSpeech: "verb", definition: "Have in or be able to bring to one's mind an awareness of someone or something.", example: "Remember to call." },
  "utilize": { word: "utilize", partOfSpeech: "verb", definition: "Make practical and effective use of.", example: "Utilize the available resources." },
  "these": { word: "these", partOfSpeech: "pronoun", definition: "Plural of 'this'.", example: "These are my shoes." },
  "coupons": { word: "coupons", partOfSpeech: "noun", definition: "A voucher entitling the holder to a discount for a particular product.", example: "Use these coupons." },
  "expire": { word: "expire", partOfSpeech: "verb", definition: "Cease to be valid, typically after a fixed period of time.", example: "The milk has expired." },
  "apples": { word: "apples", partOfSpeech: "noun", definition: "The round fruit of a tree of the rose family.", example: "Green apples." },
  "appear": { word: "appear", partOfSpeech: "verb", definition: "Come into sight; seem.", example: "They appear to be happy." },
  "slightly": { word: "slightly", partOfSpeech: "adverb", definition: "To a small degree; not considerably.", example: "I am slightly tired." },
  "bruised": { word: "bruised", partOfSpeech: "adjective", definition: "Having a mark indicating an injury or damage.", example: "A bruised apple." },
  "navigate": { word: "navigate", partOfSpeech: "verb", definition: "Plan and direct the route or course of a ship, aircraft, or other form of transport.", example: "Navigate through the crowd." },
  "toward": { word: "toward", partOfSpeech: "preposition", definition: "In the direction of.", example: "Walk toward the light." },
  "aisle": { word: "aisle", partOfSpeech: "noun", definition: "A passage between rows of seats or shelves.", example: "The cereal aisle." }
};
