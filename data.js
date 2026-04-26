const US_POPULATION = 330_000_000;

const billionaires = [
  {
    id: 1,
    name: "Elon Musk",
    netWorth: 231,
    company: "Tesla / SpaceX",
    products: [
      { name: "Tesla", logo: "https://www.google.com/s2/favicons?sz=128&domain=tesla.com" },
      { name: "SpaceX", logo: "https://www.google.com/s2/favicons?sz=128&domain=spacex.com" },
      { name: "X (Twitter)", logo: "https://www.google.com/s2/favicons?sz=128&domain=x.com" },
      { name: "Starlink", logo: "https://www.google.com/s2/favicons?sz=128&domain=starlink.com" }
    ],
    quip: "No more Cybertrucks or doom-scrolling X."
  },
  {
    id: 2,
    name: "Jeff Bezos",
    netWorth: 194,
    company: "Amazon",
    products: [
      { name: "Amazon", logo: "https://www.google.com/s2/favicons?sz=128&domain=amazon.com" },
      { name: "Prime Video", logo: "https://www.google.com/s2/favicons?sz=128&domain=primevideo.com" },
      { name: "Whole Foods", logo: "https://www.google.com/s2/favicons?sz=128&domain=wholefoodsmarket.com" },
      { name: "Twitch", logo: "https://www.google.com/s2/favicons?sz=128&domain=twitch.tv" },
      { name: "Ring", logo: "https://www.google.com/s2/favicons?sz=128&domain=ring.com" },
      { name: "AWS", logo: "https://www.google.com/s2/favicons?sz=128&domain=aws.amazon.com" }
    ],
    quip: "Hope you like waiting 5-7 business days again."
  },
  {
    id: 3,
    name: "Mark Zuckerberg",
    netWorth: 177,
    company: "Meta",
    products: [
      { name: "Facebook", logo: "https://www.google.com/s2/favicons?sz=128&domain=facebook.com" },
      { name: "Instagram", logo: "https://www.google.com/s2/favicons?sz=128&domain=instagram.com" },
      { name: "WhatsApp", logo: "https://www.google.com/s2/favicons?sz=128&domain=whatsapp.com" },
      { name: "Meta Quest", logo: "https://www.google.com/s2/favicons?sz=128&domain=meta.com" },
      { name: "Threads", logo: "https://www.google.com/s2/favicons?sz=128&domain=threads.net" }
    ],
    quip: "How will you stalk your ex now?"
  },
  {
    id: 4,
    name: "Larry Ellison",
    netWorth: 141,
    company: "Oracle",
    products: [
      { name: "Oracle", logo: "https://www.google.com/s2/favicons?sz=128&domain=oracle.com" },
      { name: "Java", logo: "https://www.google.com/s2/favicons?sz=128&domain=java.com" },
      { name: "Cerner", logo: "https://www.google.com/s2/favicons?sz=128&domain=cerner.com" }
    ],
    quip: "Your enterprise database just became someone else's problem."
  },
  {
    id: 5,
    name: "Warren Buffett",
    netWorth: 133,
    company: "Berkshire Hathaway",
    products: [
      { name: "GEICO", logo: "https://www.google.com/s2/favicons?sz=128&domain=geico.com" },
      { name: "Dairy Queen", logo: "https://www.google.com/s2/favicons?sz=128&domain=dairyqueen.com" },
      { name: "Duracell", logo: "https://www.google.com/s2/favicons?sz=128&domain=duracell.com" },
      { name: "Fruit of the Loom", logo: "https://www.google.com/s2/favicons?sz=128&domain=fruit.com" },
      { name: "Kraft Heinz", logo: "https://www.google.com/s2/favicons?sz=128&domain=kraftheinzcompany.com" },
      { name: "See's Candies", logo: "https://www.google.com/s2/favicons?sz=128&domain=sees.com" }
    ],
    quip: "No more Blizzards AND your batteries die."
  },
  {
    id: 6,
    name: "Bill Gates",
    netWorth: 107,
    company: "Microsoft",
    products: [
      { name: "Windows", logo: "https://www.google.com/s2/favicons?sz=128&domain=microsoft.com" },
      { name: "Xbox", logo: "https://www.google.com/s2/favicons?sz=128&domain=xbox.com" },
      { name: "LinkedIn", logo: "https://www.google.com/s2/favicons?sz=128&domain=linkedin.com" },
      { name: "GitHub", logo: "https://www.google.com/s2/favicons?sz=128&domain=github.com" },
      { name: "Teams", logo: "https://www.google.com/s2/favicons?sz=128&domain=teams.microsoft.com" }
    ],
    quip: "Guess you're switching to Linux."
  },
  {
    id: 7,
    name: "Larry Page",
    netWorth: 114,
    company: "Alphabet / Google",
    products: [
      { name: "Google", logo: "https://www.google.com/s2/favicons?sz=128&domain=google.com" },
      { name: "YouTube", logo: "https://www.google.com/s2/favicons?sz=128&domain=youtube.com" },
      { name: "Gmail", logo: "https://www.google.com/s2/favicons?sz=128&domain=gmail.com" },
      { name: "Google Maps", logo: "https://www.google.com/s2/favicons?sz=128&domain=maps.google.com" },
      { name: "Android", logo: "https://www.google.com/s2/favicons?sz=128&domain=android.com" },
      { name: "Chrome", logo: "https://www.google.com/s2/favicons?sz=128&domain=chrome.google.com" }
    ],
    quip: "Time to ask Jeeves for directions."
  },
  {
    id: 8,
    name: "Sergey Brin",
    netWorth: 110,
    company: "Alphabet / Google",
    products: [
      { name: "Google", logo: "https://www.google.com/s2/favicons?sz=128&domain=google.com" },
      { name: "YouTube", logo: "https://www.google.com/s2/favicons?sz=128&domain=youtube.com" },
      { name: "Waze", logo: "https://www.google.com/s2/favicons?sz=128&domain=waze.com" }
    ],
    quip: "Yes, him too. Double the Google guilt."
  },
  {
    id: 9,
    name: "Steve Ballmer",
    netWorth: 101,
    company: "Microsoft / LA Clippers",
    products: [
      { name: "Microsoft", logo: "https://www.google.com/s2/favicons?sz=128&domain=microsoft.com" },
      { name: "LA Clippers", logo: "https://www.google.com/s2/favicons?sz=128&domain=nba.com" }
    ],
    quip: "DEVELOPERS DEVELOPERS DEVELOPERS... gone."
  },
  {
    id: 10,
    name: "Jensen Huang",
    netWorth: 77,
    company: "NVIDIA",
    products: [
      { name: "NVIDIA GPUs", logo: "https://www.google.com/s2/favicons?sz=128&domain=nvidia.com" },
      { name: "GeForce", logo: "https://www.google.com/s2/favicons?sz=128&domain=nvidia.com" }
    ],
    quip: "Your gaming PC just got a lot slower."
  },
  {
    id: 11,
    name: "Michael Bloomberg",
    netWorth: 76,
    company: "Bloomberg LP",
    products: [
      { name: "Bloomberg", logo: "https://www.google.com/s2/favicons?sz=128&domain=bloomberg.com" }
    ],
    quip: "Wall Street traders in shambles."
  },
  {
    id: 12,
    name: "Rob Walton",
    netWorth: 72,
    company: "Walmart",
    products: [
      { name: "Walmart", logo: "https://www.google.com/s2/favicons?sz=128&domain=walmart.com" },
      { name: "Sam's Club", logo: "https://www.google.com/s2/favicons?sz=128&domain=samsclub.com" }
    ],
    quip: "Where will you buy 48 rolls of toilet paper at 2 AM?"
  },
  {
    id: 13,
    name: "Jim Walton",
    netWorth: 66,
    company: "Walmart",
    products: [
      { name: "Walmart", logo: "https://www.google.com/s2/favicons?sz=128&domain=walmart.com" }
    ],
    quip: "Another Walton, another Walmart gone."
  },
  {
    id: 14,
    name: "Alice Walton",
    netWorth: 65,
    company: "Walmart",
    products: [
      { name: "Walmart", logo: "https://www.google.com/s2/favicons?sz=128&domain=walmart.com" }
    ],
    quip: "That's the whole Walton trifecta. RIP rollback prices."
  },
  {
    id: 15,
    name: "Michael Dell",
    netWorth: 70,
    company: "Dell Technologies",
    products: [
      { name: "Dell", logo: "https://www.google.com/s2/favicons?sz=128&domain=dell.com" },
      { name: "Alienware", logo: "https://www.google.com/s2/favicons?sz=128&domain=alienware.com" },
      { name: "VMware", logo: "https://www.google.com/s2/favicons?sz=128&domain=vmware.com" }
    ],
    quip: "Dude, you're not getting a Dell."
  },
  {
    id: 16,
    name: "Charles Koch",
    netWorth: 58,
    company: "Koch Industries",
    products: [
      { name: "Brawny", logo: "https://www.google.com/s2/favicons?sz=128&domain=brawny.com" },
      { name: "Dixie", logo: "https://www.google.com/s2/favicons?sz=128&domain=dixie.com" },
      { name: "Stainmaster", logo: "https://www.google.com/s2/favicons?sz=128&domain=stainmaster.com" },
      { name: "Georgia-Pacific", logo: "https://www.google.com/s2/favicons?sz=128&domain=gp.com" }
    ],
    quip: "You'll have to find another brand of paper towels."
  },
  {
    id: 17,
    name: "Julia Koch",
    netWorth: 58,
    company: "Koch Industries",
    products: [
      { name: "Angel Soft", logo: "https://www.google.com/s2/favicons?sz=128&domain=angelsoft.com" },
      { name: "Quilted Northern", logo: "https://www.google.com/s2/favicons?sz=128&domain=quiltednorthern.com" },
      { name: "Koch Industries", logo: "https://www.google.com/s2/favicons?sz=128&domain=kochind.com" }
    ],
    quip: "That's both Kochs. No more Angel Soft."
  },
  {
    id: 18,
    name: "Phil Knight",
    netWorth: 41,
    company: "Nike",
    products: [
      { name: "Nike", logo: "https://www.google.com/s2/favicons?sz=128&domain=nike.com" },
      { name: "Converse", logo: "https://www.google.com/s2/favicons?sz=128&domain=converse.com" },
      { name: "Jordan", logo: "https://www.google.com/s2/favicons?sz=128&domain=jordan.com" }
    ],
    quip: "Just Don't Do It."
  },
  {
    id: 19,
    name: "MacKenzie Scott",
    netWorth: 36,
    company: "Amazon (former)",
    products: [
      { name: "Amazon", logo: "https://www.google.com/s2/favicons?sz=128&domain=amazon.com" }
    ],
    quip: "She's literally doing the redistribution herself."
  },
  {
    id: 20,
    name: "Ken Griffin",
    netWorth: 35,
    company: "Citadel",
    products: [
      { name: "Citadel", logo: "https://www.google.com/s2/favicons?sz=128&domain=citadel.com" }
    ],
    quip: "Who's behind the Wendy's dumpster now?"
  },
  {
    id: 21,
    name: "Stephen Schwarzman",
    netWorth: 32,
    company: "Blackstone",
    products: [
      { name: "Blackstone", logo: "https://www.google.com/s2/favicons?sz=128&domain=blackstone.com" }
    ],
    quip: "Your landlord's landlord's landlord."
  },
  {
    id: 22,
    name: "Leonard Lauder",
    netWorth: 28,
    company: "Estee Lauder",
    products: [
      { name: "Estee Lauder", logo: "https://www.google.com/s2/favicons?sz=128&domain=esteelauder.com" },
      { name: "Clinique", logo: "https://www.google.com/s2/favicons?sz=128&domain=clinique.com" },
      { name: "MAC", logo: "https://www.google.com/s2/favicons?sz=128&domain=maccosmetics.com" },
      { name: "La Mer", logo: "https://www.google.com/s2/favicons?sz=128&domain=lamer.com" }
    ],
    quip: "Your skincare routine just got a lot cheaper."
  },
  {
    id: 23,
    name: "Rupert Murdoch",
    netWorth: 17,
    company: "News Corp / Fox",
    products: [
      { name: "Fox News", logo: "https://www.google.com/s2/favicons?sz=128&domain=foxnews.com" },
      { name: "Wall Street Journal", logo: "https://www.google.com/s2/favicons?sz=128&domain=wsj.com" },
      { name: "New York Post", logo: "https://www.google.com/s2/favicons?sz=128&domain=nypost.com" }
    ],
    quip: "Thanksgiving dinner just got more peaceful."
  },
  {
    id: 24,
    name: "Eric Schmidt",
    netWorth: 20,
    company: "Google (former CEO)",
    products: [
      { name: "Google", logo: "https://www.google.com/s2/favicons?sz=128&domain=google.com" }
    ],
    quip: "The third Google guy you're shaking down."
  },
  {
    id: 25,
    name: "Reed Hastings",
    netWorth: 5.5,
    company: "Netflix",
    products: [
      { name: "Netflix", logo: "https://www.google.com/s2/favicons?sz=128&domain=netflix.com" }
    ],
    quip: "Back to Blockbuster. Oh wait..."
  },
  {
    id: 26,
    name: "Brian Chesky",
    netWorth: 12,
    company: "Airbnb",
    products: [
      { name: "Airbnb", logo: "https://www.google.com/s2/favicons?sz=128&domain=airbnb.com" }
    ],
    quip: "Hotels are rubbing their hands together."
  },
  {
    id: 27,
    name: "Marc Benioff",
    netWorth: 8,
    company: "Salesforce",
    products: [
      { name: "Salesforce", logo: "https://www.google.com/s2/favicons?sz=128&domain=salesforce.com" },
      { name: "Slack", logo: "https://www.google.com/s2/favicons?sz=128&domain=slack.com" },
      { name: "Tableau", logo: "https://www.google.com/s2/favicons?sz=128&domain=tableau.com" }
    ],
    quip: "Every sales team just lost their CRM."
  },
  {
    id: 28,
    name: "Evan Spiegel",
    netWorth: 8,
    company: "Snap Inc.",
    products: [
      { name: "Snapchat", logo: "https://www.google.com/s2/favicons?sz=128&domain=snapchat.com" }
    ],
    quip: "Your streaks are gone forever."
  },
  {
    id: 29,
    name: "Bobby Murphy",
    netWorth: 7,
    company: "Snap Inc.",
    products: [
      { name: "Snapchat", logo: "https://www.google.com/s2/favicons?sz=128&domain=snapchat.com" }
    ],
    quip: "Double snap elimination."
  },
  {
    id: 30,
    name: "Patrick Collison",
    netWorth: 11.5,
    company: "Stripe",
    products: [
      { name: "Stripe", logo: "https://www.google.com/s2/favicons?sz=128&domain=stripe.com" }
    ],
    quip: "Half the internet can't take payments now."
  },
  {
    id: 31,
    name: "John Collison",
    netWorth: 11.5,
    company: "Stripe",
    products: [
      { name: "Stripe", logo: "https://www.google.com/s2/favicons?sz=128&domain=stripe.com" }
    ],
    quip: "The other half of Stripe. Checkout is fully dead."
  },
  {
    id: 32,
    name: "Daniel Gilbert",
    netWorth: 17,
    company: "Rocket Mortgage",
    products: [
      { name: "Rocket Mortgage", logo: "https://www.google.com/s2/favicons?sz=128&domain=rocketmortgage.com" }
    ],
    quip: "Good luck getting a mortgage the old-fashioned way."
  },
  {
    id: 33,
    name: "Thomas Frist Jr.",
    netWorth: 20,
    company: "HCA Healthcare",
    products: [
      { name: "HCA Healthcare", logo: "https://www.google.com/s2/favicons?sz=128&domain=hcahealthcare.com" }
    ],
    quip: "Hope you don't need an ER visit."
  },
  {
    id: 34,
    name: "Jim Simons (Estate)",
    netWorth: 31,
    company: "Renaissance Technologies",
    products: [
      { name: "Renaissance", logo: "https://www.google.com/s2/favicons?sz=128&domain=rentec.com" }
    ],
    quip: "The quants have been quantified."
  },
  {
    id: 35,
    name: "Ray Dalio",
    netWorth: 15,
    company: "Bridgewater Associates",
    products: [
      { name: "Bridgewater", logo: "https://www.google.com/s2/favicons?sz=128&domain=bridgewater.com" }
    ],
    quip: "Radical transparency about your bank balance."
  },
  {
    id: 36,
    name: "David Geffen",
    netWorth: 8,
    company: "DreamWorks / Geffen Records",
    products: [
      { name: "DreamWorks", logo: "https://www.google.com/s2/favicons?sz=128&domain=dreamworks.com" }
    ],
    quip: "Shrek is no longer love. Shrek is no longer life."
  },
  {
    id: 37,
    name: "Palmer Luckey",
    netWorth: 8,
    company: "Anduril / Oculus",
    products: [
      { name: "Anduril", logo: "https://www.google.com/s2/favicons?sz=128&domain=anduril.com" },
      { name: "Oculus", logo: "https://www.google.com/s2/favicons?sz=128&domain=oculus.com" }
    ],
    quip: "The metaverse loses its origin story."
  },
  {
    id: 38,
    name: "Brian Armstrong",
    netWorth: 8,
    company: "Coinbase",
    products: [
      { name: "Coinbase", logo: "https://www.google.com/s2/favicons?sz=128&domain=coinbase.com" }
    ],
    quip: "Where will you panic-sell your Bitcoin now?"
  },
  {
    id: 39,
    name: "John Mars",
    netWorth: 29,
    company: "Mars Inc.",
    products: [
      { name: "M&M's", logo: "https://www.google.com/s2/favicons?sz=128&domain=mars.com" },
      { name: "Snickers", logo: "https://www.google.com/s2/favicons?sz=128&domain=snickers.com" },
      { name: "Skittles", logo: "https://www.google.com/s2/favicons?sz=128&domain=skittles.com" },
      { name: "Pedigree", logo: "https://www.google.com/s2/favicons?sz=128&domain=pedigree.com" }
    ],
    quip: "No more Snickers. You're not you when you're hungry."
  },
  {
    id: 40,
    name: "Jacqueline Mars",
    netWorth: 29,
    company: "Mars Inc.",
    products: [
      { name: "Twix", logo: "https://www.google.com/s2/favicons?sz=128&domain=twix.com" },
      { name: "Milky Way", logo: "https://www.google.com/s2/favicons?sz=128&domain=mars.com" },
      { name: "Whiskas", logo: "https://www.google.com/s2/favicons?sz=128&domain=whiskas.com" }
    ],
    quip: "The entire candy aisle just collapsed."
  },
  {
    id: 41,
    name: "Miriam Adelson",
    netWorth: 27,
    company: "Las Vegas Sands",
    products: [
      { name: "The Venetian", logo: "https://www.google.com/s2/favicons?sz=128&domain=venetianlasvegas.com" },
      { name: "Sands Casino", logo: "https://www.google.com/s2/favicons?sz=128&domain=sands.com" }
    ],
    quip: "What happens in Vegas stays... nonexistent."
  },
  {
    id: 42,
    name: "Mark Cuban",
    netWorth: 5.2,
    company: "Cost Plus Drugs / Mavs",
    products: [
      { name: "Cost Plus Drugs", logo: "https://www.google.com/s2/favicons?sz=128&domain=costplusdrugs.com" }
    ],
    quip: "Cheap prescriptions? That's out."
  },
  {
    id: 43,
    name: "Laurene Powell Jobs",
    netWorth: 16,
    company: "Apple (inherited) / Emerson",
    products: [
      { name: "Apple", logo: "https://www.google.com/s2/favicons?sz=128&domain=apple.com" },
      { name: "The Atlantic", logo: "https://www.google.com/s2/favicons?sz=128&domain=theatlantic.com" }
    ],
    quip: "Think different about wealth redistribution."
  },
  {
    id: 45,
    name: "Gordon Moore (Estate)",
    netWorth: 7,
    company: "Intel",
    products: [
      { name: "Intel", logo: "https://www.google.com/s2/favicons?sz=128&domain=intel.com" }
    ],
    quip: "The law of doubling transistors has been confiscated."
  },
  {
    id: 46,
    name: "Pierre Omidyar",
    netWorth: 8,
    company: "eBay",
    products: [
      { name: "eBay", logo: "https://www.google.com/s2/favicons?sz=128&domain=ebay.com" },
      { name: "PayPal", logo: "https://www.google.com/s2/favicons?sz=128&domain=paypal.com" }
    ],
    quip: "That vintage lamp you wanted? Gone."
  },
  {
    id: 47,
    name: "Jack Dorsey",
    netWorth: 5,
    company: "Block (Square)",
    products: [
      { name: "Cash App", logo: "https://www.google.com/s2/favicons?sz=128&domain=cash.app" },
      { name: "Square", logo: "https://www.google.com/s2/favicons?sz=128&domain=squareup.com" }
    ],
    quip: "Small businesses lose their card reader."
  },
  {
    id: 48,
    name: "Drew Houston",
    netWorth: 3,
    company: "Dropbox",
    products: [
      { name: "Dropbox", logo: "https://www.google.com/s2/favicons?sz=128&domain=dropbox.com" }
    ],
    quip: "Hope your files are backed up somewhere else."
  },
  {
    id: 49,
    name: "Bobby Kotick",
    netWorth: 3,
    company: "Activision Blizzard",
    products: [
      { name: "Call of Duty", logo: "https://www.google.com/s2/favicons?sz=128&domain=callofduty.com" },
      { name: "World of Warcraft", logo: "https://www.google.com/s2/favicons?sz=128&domain=blizzard.com" },
      { name: "Candy Crush", logo: "https://www.google.com/s2/favicons?sz=128&domain=king.com" }
    ],
    quip: "No more 360 no-scopes."
  },
  {
    id: 50,
    name: "Dustin Moskovitz",
    netWorth: 11,
    company: "Asana",
    products: [
      { name: "Asana", logo: "https://www.google.com/s2/favicons?sz=128&domain=asana.com" }
    ],
    quip: "Your team's Kanban board just vanished."
  },
  {
    id: 51,
    name: "Lukas Walton",
    netWorth: 26,
    company: "Walmart",
    products: [
      { name: "Walmart", logo: "https://www.google.com/s2/favicons?sz=128&domain=walmart.com" }
    ],
    quip: "Even the next-gen Waltons aren't safe."
  },
  {
    id: 52,
    name: "Harold Hamm",
    netWorth: 13,
    company: "Continental Resources",
    products: [
      { name: "Continental Resources", logo: "https://www.google.com/s2/favicons?sz=128&domain=clr.com" }
    ],
    quip: "Time to buy that electric car... oh wait, we took Musk too."
  },
  {
    id: 53,
    name: "John Menard Jr.",
    netWorth: 12,
    company: "Menards",
    products: [
      { name: "Menards", logo: "https://www.google.com/s2/favicons?sz=128&domain=menards.com" }
    ],
    quip: "Save big money at... nowhere."
  },
  {
    id: 54,
    name: "Leon Black",
    netWorth: 10,
    company: "Apollo Global",
    products: [
      { name: "Apollo", logo: "https://www.google.com/s2/favicons?sz=128&domain=apollo.com" }
    ],
    quip: "Private equity has been publicly seized."
  },
  {
    id: 55,
    name: "Tilman Fertitta",
    netWorth: 8,
    company: "Landry's / Rockets",
    products: [
      { name: "Landry's", logo: "https://www.google.com/s2/favicons?sz=128&domain=landrys.com" },
      { name: "Bubba Gump", logo: "https://www.google.com/s2/favicons?sz=128&domain=bubbagump.com" },
      { name: "Houston Rockets", logo: "https://www.google.com/s2/favicons?sz=128&domain=nba.com" }
    ],
    quip: "No more surf and turf at Landry's."
  },
  {
    id: 56,
    name: "Robert Kraft",
    netWorth: 9,
    company: "Kraft Group / Patriots",
    products: [
      { name: "NE Patriots", logo: "https://www.google.com/s2/favicons?sz=128&domain=patriots.com" }
    ],
    quip: "Deflate-gate, but for wealth."
  },
  {
    id: 57,
    name: "Ty Warner",
    netWorth: 4,
    company: "Ty Inc.",
    products: [
      { name: "Beanie Babies", logo: "https://www.google.com/s2/favicons?sz=128&domain=ty.com" }
    ],
    quip: "Your 1997 investment portfolio is worthless. Again."
  },
  {
    id: 58,
    name: "Stewart & Lynda Resnick",
    netWorth: 7,
    company: "The Wonderful Company",
    products: [
      { name: "Fiji Water", logo: "https://www.google.com/s2/favicons?sz=128&domain=fijiwater.com" },
      { name: "POM Wonderful", logo: "https://www.google.com/s2/favicons?sz=128&domain=pomwonderful.com" },
      { name: "Wonderful Pistachios", logo: "https://www.google.com/s2/favicons?sz=128&domain=wonderful.com" }
    ],
    quip: "No more Fiji Water at yoga class."
  },
  {
    id: 59,
    name: "David Zaslav",
    netWorth: 3,
    company: "Warner Bros. Discovery",
    products: [
      { name: "HBO", logo: "https://www.google.com/s2/favicons?sz=128&domain=hbo.com" },
      { name: "CNN", logo: "https://www.google.com/s2/favicons?sz=128&domain=cnn.com" },
      { name: "Discovery+", logo: "https://www.google.com/s2/favicons?sz=128&domain=discoveryplus.com" }
    ],
    quip: "No more HBO. The Sopranos fade to black forever."
  },
  {
    id: 60,
    name: "Oprah Winfrey",
    netWorth: 2.8,
    company: "Harpo / OWN",
    products: [
      { name: "OWN Network", logo: "https://www.google.com/s2/favicons?sz=128&domain=oprah.com" }
    ],
    quip: "You get nothing! And YOU get nothing!"
  }
];

const BILLIONAIRES = billionaires;
