// Add entries using the image filename without ".jpg" as the key.
const squareMetadata = {
  "row-40-column-34": { title: "Irene Gilbert",
    description: "Irene Gilbert. Creator of this quilt! Wife of [Charles](row-19-column-28). Mother of [William](row-12-column-16), [Eva](row-17-column-20) and [Harry](row-12-column-27).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-47-column-20": { title: "Bill",
    description: "Bill (Duncan) Davies. Husband of [Ann](row-46-column-19). Father of [Sue](row-13-column-21), [Jenny](row-21-column-22), [Rosemary](row-12-column-19), [Hugh](row-10-column-20).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-43-column-24": { title: "Muriel",
    description: "Muriel Pritchard.",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
   },
   "row-46-column-19": { title: "Ann",
    description: "Ann Davies. Wife of [Bill](row-47-column-20). Mother of [Sue](row-13-column-21), [Jenny](row-21-column-22), [Rosemary](row-12-column-19), [Hugh](row-10-column-20).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-40-column-23": { title: "Bill",
    description: "Bill Gilbert. Brother of [Charles](row-19-column-28). Husband of [Gladys](row-40-column-22). Brother in law of [Irene](row-40-column-34).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-40-column-22": { title: "Gladys",
    description: "Gladys Gilbert. Wife of [Bill](row-40-column-23).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-44-column-17": { title: "Richard",
    description: "Richard Gilbert",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-29-column-31": { title: "Amy's bicycle",
    description: "[Amy](row-29-column-30)'s bicycle",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-35-column-24": { title: "Dorothy",
    description: "Dorothy Robson. [Eva](row-17-column-20)'s aunt.",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-29-column-30": { title: "Amy",
    description: "Amy, rides a [bicycle](row-29-column-31).",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-43-column-14": { title: "Stocky",
    description: "Midge Braddock. ",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-30-column-26": { title: "Ann",
    description: "Ann Johnson. Cousin of [Eva](row-17-column-20).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-47-column-08": { title: "Alys",
    description: "Alys",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-39-column-16": { title: "Colin",
    description: "Colin Gilbert. Cousin of [Eva](row-17-column-20).",
    keywords: ['Embroidered by Eva 2000']
  },
  // "row-35-column-20": { title: "Ben",
  //   description: "Ben Gunn?.",
  //   keywords: ['Unknown']
  // },
  "row-40-column-14": { title: "Joan",
    description: "Joan Hird. Cousin of [Eva](row-17-column-20).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-34-column-19": { title: "Andrew",
    description: "Andrew Gunn. Cousin of [Eva](row-17-column-20).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-39-column-12": { title: "Kim",
    description: "Kim Allen. Friend of [Eva](row-17-column-20) since 1981! Partner of [Loz](row-40-column-11).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-40-column-11": { title: "Loz",
    description: "Lorraine Fordham. Long time friend of [Eva](row-17-column-20), and partner of [Kim](row-39-column-12).",
    keywords: ['Embroidered by Eva 2011']
  },
  "row-28-column-22": { title: "Angela",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-31-column-19": { title: "Roger",
    description: "Roger Pritchard",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-19-column-28": { title: "Charles",
    description: "Charles Gilbert. Husband of [Irene](row-40-column-34). Father of [William](row-12-column-16), [Eva](row-17-column-20) and [Harry](row-12-column-27). Nuclear Physicist (E=mc^2).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-37-column-10": {
    title: "Luca",
    description: "Brown cat of [Eva](row-17-column-20). Likes tuna",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-42-column-05": { title: "Rothes",
    description: "Rothes Goodall.",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-26-column-20": { title: "Dino",
    description: "Dino Nikolau. [BMW driver and rider](row-25-column-20). [Eva](row-17-column-20)'s friend and neighbour from Stanmore.",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-31-column-15": { title: "Vicky",
    description: "Vicky Gunn. Cousin of [Eva](row-17-column-20).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-19-column-26": { title: "Alice",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-25-column-20": {title: "Dino's BMW",
    description: "[Dino](row-26-column-20)'s BMW car and motorcycle.",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-33-column-12": { title: "Dorcas",
    description: "Dorcas Gunn. Cousin of [Eva](row-17-column-20).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-41-column-04": { title: "Eva",
    description: "Eva Goodall",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-17-column-27": { title: "Catherine",
    description: "Catherine Dumas. [Orleans](row-18-column-26)",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-18-column-26": { title: "Orleans",
    description: "[Catherine](row-17-column-27) Dumas's Orleans",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-21-column-22": { title: "Jenny",
    description: "Jenny Davies. Daughter of [Ann](row-46-column-19) and [Bill](row-47-column-20). Sister of [Sue](row-13-column-21), [Rosemary](row-12-column-19) and [Hugh](row-10-column-20).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-29-column-13": { title: "Sailing",
    description: "Hiring sail boats at [Horning](row-29-column-14) on the Norfolk broads, was a regular Easter holiday for Irene and her friends.",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-29-column-14": { title: "Horning",
    description: "Village on the Norfolk broads. Irene and her friends hired [yachts](row-29-column-13) and sailed for a week every Easter.",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-40-column-03": {title: "Music of Alison",
    description: "Music of [Alison](row-39-column-02).",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-15-column-27": {
    title: "Jonathan",
    description: "Jonathan Smart. Son of [Eva](row-17-column-20) and [David](row-10-column-29). Father of [Jessie](row-17-column-22) and [Jake](row-16-column-21) with [Jo](row-17-column-25). Brother of [Judith](row-18-column-13) and [Jason](row-06-column-11).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-17-column-25": { title: "Jo",
    description: "Jo Franks. Partner of [Jonathan](row-15-column-27). Mother of [Jessie](row-17-column-22) and [Jake](row-16-column-21).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-39-column-02": { title: "Alison",
    description: "Alison Goodall. See her [Music](row-40-column-03).",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-12-column-28": { title: "Awn",
    description: "Awn Gilbert. Mother of [Holly](row-15-column-25) with [Harry](row-12-column-27).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-15-column-25": { title: "Holly",
    description: "Holly Gilbert. Daughter of [Harry](row-12-column-27) and [Awn](row-12-column-28).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-06-column-33": {
    title: "Victor",
    description: "Victor Gunn. Brother of [Irene](row-01-column-01). Father of [Judith](row-25-column-05) and [Richard](row-26-column-06) (Ben). Fowey Harbour master",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-09-column-30": { title: "George",
    description: "George. Son of [Tim](row-11-column-24) and [Anne](row-07-column-25). Brother of [Viv](row-07-column-29).",
    keywords: ['Embroidered by Eva and Sue 26-04-2018']
  },
  "row-10-column-29": { title: "David",
    description: "David Smart. Husband of [Eva](row-17-column-20). Father of [Judith](row-18-column-13), [Jason](row-06-column-11) and [Jonathan](row-15-column-27).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-12-column-27": { title: "Harry",
    description: "Harry Gilbert. Son of [Irene](row-40-column-34) and [Charles](row-19-column-28). Brother of [Eva](row-17-column-20) and [William](row-12-column-16). Father of [Holly](row-15-column-25) with [Awn](row-12-column-28).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-17-column-22": {title: "Jessie",
    description: "Jessie Smart. Daughter of [Jonathan](row-15-column-27) and [Jo](row-17-column-25). Sister of [Jake](row-16-column-21).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-26-column-12": { title: "Archie",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-30-column-08": { title: "Brian",
    description: "Brian Robson",
    keywords: ['Embroidered by Eva 2000']
  },

  "row-05-column-32": {
    title: "Yola",
    description: "Yola Gunn. Wife of [Victor](row-06-column-33). Mother of [Judith](row-25-column-05) and [Richard](row-26-column-06).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-16-column-21": { title: "Jake",
    description: "Jake Smart. Son of [Jonathan](row-15-column-27) and [Jo](row-17-column-25). Brother of [Jessie](row-17-column-22).",
    keywords: ['Embroidered by Eva 2012']
  },
  "row-17-column-20": { title: "Eva",
    description: "Eva Smart (Gilbert).Daughter of [Irene](row-40-column-34) and [Charles](row-19-column-28). Sister of [Harry](row-12-column-27) and [William](row-12-column-16). Mother of [Judith](row-18-column-13), [Jason](row-06-column-11) and [Jonathan](row-15-column-27) with [David](row-10-column-29)",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-07-column-29": {
    title: "Viv",
    description: "Viv. Daughter of [Tim](row-11-column-24) and [Anne](row-07-column-25). Sister of [George](row-09-column-30).",
    keywords: ['Embroidered by Eva and Sue 26-04-2018']
  },
  "row-11-column-25": { title: "Emily",
    description: "Emily Banks. Daughter of [Sue](row-13-column-21) and [Jonathan](row-01-column-27). Sister of [Tim](row-11-column-24). Mother of [Leila](row-09-column-24), and [Tara](row-10-column-24) with [Raoul](row-09-column-23).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-26-column-10": { title: "Jean",
    description: "Jean Gunn. Aunt of [Eva](row-17-column-20).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-11-column-24": { title: "Tim",
    description: "Tim Banks. Son of [Sue](row-13-column-21) and [Jonathan](row-01-column-27). Brother of [Emily](row-11-column-25). Father of [Viv](row-07-column-29), and [George](row-09-column-30) with [Anne](row-07-column-25).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-19-column-16": { title: "Angela",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-10-column-24": { title: "Tara",
    description: "Tara. Daughter of [Emily](row-11-column-25) and [Raoul](row-09-column-23). Sister of [Leila](row-09-column-24).",
    keywords: ['Embroidered by Eva and Sue 26-04-2018']
  },
  "row-13-column-21": { title: "Sue",
    description: "Sue Banks (Davies). Daughter of [Bill](row-47-column-20) and [Ann](row-46-column-19). Sister of [Jenny](row-21-column-22), [Rosemary](row-12-column-19) and [Hugh](row-10-column-20). Mother of [Emily](row-11-column-25) and [Tim](row-11-column-24).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-04-column-29": {
    title: "David",
    description: "David Robson. Parachutist. [Top of his parachute](row-05-column-24) and [Bottom of his parachute](row-04-column-25)",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-09-column-24": { title: "Leila",
    description: "Leila. Daughter of [Emily](row-11-column-25) and [Raoul](row-09-column-23). Sister of [Tara](row-10-column-24).",
    keywords: ['Embroidered by Eva and Sue 26-04-2018']
  },
  "row-19-column-14": { title: "Rick",
    description: "Rick Short. Previous partner of [Judith](row-18-column-13) Smart.",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-07-column-25": {
    title: "Anne",
    description: "Anne. Partner of [Tim](row-11-column-24). Mother of [George](row-09-column-30) and [Viv](row-07-column-29).",
    keywords: ['Embroidered by Eva and Sue 26-04-2018']
  },
  "row-09-column-23": { title: "Raoul",
    description: "Raoul Cramer. Husband of [Emily](row-11-column-25). Father of [Leila](row-09-column-24), and [Tara](row-10-column-24).",
    keywords: ['Embroidered by Eva and Sue 26-04-2018']
  },
  "row-21-column-12": { title: "Ollie",
    description: "[Eva](row-17-column-20)'s cat. We come in peace.",
    keywords: ['Embroidered by Eva 2011']
  },
  "row-20-column-12": { title: "Len",
    description: "Len Holsgrove. Partner of [Judith](row-18-column-13).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-26-column-06": { title: "Richard",
    description: "Richard Gunn. Son of [Victor](row-06-column-33) and [Yola](row-05-column-32). Brother of [Judith](row-25-column-05).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-12-column-19": { title: "Rosemary",
    description: "Rosemary Davies. Daughter of [Bill](row-47-column-20) and [Ann](row-46-column-19). Sister of [Sue](row-13-column-21), [Jenny](row-21-column-22) and [Hugh](row-10-column-20).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-14-column-17": { title: "Mandy",
    description: "Mandy Gilbert. Daughter of [Ruth](row-02-column-08) and [William](row-12-column-16). Sister of [Peter](row-06-column-17). Mother of [Zac](row-14-column-12) with [Jessie](row-15-column-15).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-18-column-13": { title: "Judith",
    description: "Judith Smart. Partner of [Len](row-20-column-12). Daughter of [Eva](row-17-column-20) and [David](row-10-column-29). Sister of [Jason](row-06-column-11) and [Jonathan](row-15-column-27).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-26-column-05": { title: "University Challenge on TV",
    description: "[Judith Gunn](row-25-column-05) appeared on University Challenge",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-07-column-23": {
    title: "Ronnie",
    description: "Ronnie Savigear. Husband of [Margie](row-06-column-21). Father of [Hilary](row-05-column-20) and [Marianne](row-05-column-19).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-10-column-20": { title: "Hugh",
    description: "Hugh Davies. Son of [Bill](row-47-column-20) and [Ann](row-46-column-19). Brother of [Sue](row-13-column-21), [Jenny](row-21-column-22) and [Rosemary](row-12-column-19).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-15-column-15": { title: "Jesse",
    description: "Jesse Ramirez. Husband of [Mandy](row-14-column-17). Father of [Zac](row-14-column-12).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-22-column-08": { title: "Barb",
    description: "Barbara Maher (Greenbaum). Daughter of [Hilla](row-20-column-08). Sister of [Maria](row-17-column-04). From Longton Ave. Cake baker and author",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-25-column-05": { title: "Judith",
    description: "Judith Taylor (Gunn). Appeared on [University Challenge on TV](row-26-column-05). Daughter of [Victor](row-06-column-33) and [Yola](row-05-column-32).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-04-column-25": {
    title: "David Robson's parachute",
    description: "The bottom of [David Robson](row-04-column-29)'s parachute. See the [Top of his parachute](row-05-column-24)",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-05-column-24": {
    title: "Top of David Robson's Parachute",
    description: "The top of [David Robson](row-04-column-29)'s parachute. See the [Bottom of his parachute](row-04-column-25)",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-11-column-18": { title: "Gavin",
    description: "Gavin Gilbert. Son of [Farida](row-06-column-15) and [Peter](row-06-column-17). Brother of [Ethan](row-10-column-12).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-16-column-13": { title: "Kate",
    description: "Kate Gunn. Cousin of [Eva](row-17-column-20).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-01-column-27": {
    title: "Jonathan",
    description: "Jonathan Banks. Father of [Emily](row-11-column-25) and [Tim](row-11-column-24) with [Sue](row-13-column-21)",
    keywords: ['Embroidered by Eva and Sue 26-04-2018']
  },
  "row-02-column-26": {
    title: "Alan",
    description: "Alan Robson. Eva'sUncle",
    keywords: ['Embroidered by Eva 2011']
  },
  "row-12-column-16": { title: "William",
    description: "William (Will) Gilbert. Son of [Irene](row-40-column-34) and [Charles](row-19-column-28). Brother of [Eva](row-17-column-20) and [Harry](row-12-column-27). Husband of [Ruth](row-02-column-08). Father of [Mandy](row-14-column-17) and [Peter](row-06-column-17).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-20-column-08": { title: "Hilla",
    description: "Hilla Greenbaum. Mother of [Maria](row-17-column-04) and [Barb](row-22-column-08). Friends from Longton Ave.",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-06-column-21": {
    title: "Margie",
    description: "Margie Savigear. Sister of [Irene](row-40-column-34). Mother of [Hilary](row-05-column-20) and [Marianne](row-05-column-19).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-14-column-12": { title: "Zac",
    description: "Zac Ramirez (Gilbert). Son of [Mandy](row-14-column-17) and [Jesse](row-15-column-15).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-05-column-20": {
    title: "Hilary",
    description: "Hilary Savigear. Daughter of [Margie](row-06-column-21) and [Ronnie](row-07-column-23).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-05-column-19": {
    title: "Marianne",
    description: "Marianne Savigear. Daughter of [Margie](row-06-column-21) and [Ronnie](row-07-column-23)",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-06-column-17": {
    title: "Peter Gilbert",
    description: "Peter Gilbert. Husband of [Farida](row-06-column-15). Son of [William](row-12-column-16) and [Ruth](row-02-column-08). Father of [Ethan](row-10-column-12) and [Gavin](row-11-column-18).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-10-column-12": { title: "Ethan",
    description: "Ethan Gilbert. Son of [Farida](row-06-column-15) and [Peter](row-06-column-17). Brother of [Gavin](row-11-column-18).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-06-column-15": {
    title: "Farida",
    description: "Farida Gilbert. Wife of [Peter](row-06-column-17). Mother of [Ethan](row-10-column-12) and [Gavin](row-11-column-18).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-08-column-13": { title: "Maia",
    description: "Maia Rohne. Partner of [Chris](row-08-column-04). Mother of [Alda](row-07-column-13) and Bronte.",
    keywords: ['Embroidered by Eva 2011']
  },
  "row-16-column-05": { title: "Irmgard",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-17-column-04": { title: "Maria",
    description: "Maria Summerscale (Greenbaum). Daughter of [Hilla](row-20-column-08). Sister of [Barb](row-22-column-08). Received a note on solving solitaire from Alan Turing. Friends from Longton Ave.",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-07-column-13": {
    title: "Alda",
    description: "Alda Rohne. [Maia](row-08-column-13)'s daughter.",
    keywords: ['Embroidered by Eva and Sue. Post 2022']
  },
  "row-05-column-12": {
    title: "Ida",
    description: "Ida Rohne. Mother of [Maia](row-08-column-13), [Fabian](row-04-column-03) and [River](row-04-column-07). Owned by [Katie the greyhound](row-05-column-09). Partner of [Jason](row-06-column-11) for many years.",
    keywords: ['Embroidered by Eva 2011']
  },
  "row-06-column-11": {
    title: "Jason",
    description: "Jason Smart. Son of [Eva](row-17-column-20) and [David](row-10-column-29). Brother of [Judith](row-18-column-13) and [Jonathan](row-15-column-27).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-06-column-09": { title: "Harriet",
    keywords: ['Embroidered by Irene and Friends 1974-1976', 'More info wanted']
  },
  "row-05-column-09": {
    title: "Katie",
    description: "Katie the greyhound. [Ida](row-05-column-12)'s greyhound. [Jason](row-06-column-11)'s best friend.",
    keywords: ['Embroidered by Eva post 2021']
  },
  "row-08-column-04": { title: "Chris",
    description: "Chris Thorpe. Partner of [Maia](row-08-column-13), and father of [Alda](row-07-column-13) and Bronte.",
    keywords: ['Embroidered by Eva and Sue. About 2020']
  },
  "row-04-column-07": {
    title: "River",
    description: "Son of [Ida](row-05-column-12). Brother of [Fabian](row-04-column-03) and [Maia](row-08-column-13).",
    keywords: ['Embroidered by Eva 2011']
  },
  "row-02-column-08": {
    title: "Ruth",
    description: "Ruth Gilbert. Mother of [Peter](row-06-column-17) and [Mandy](row-12-column-18) with [William](row-12-column-16)",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-04-column-03": {
    title: "Fabian",
    description: "Fabian Rohne. Son of [Ida](row-05-column-12). Brother of [River](row-04-column-07) and [Maia](row-08-column-13).",
    keywords: ['Embroidered by Eva 2011']
  }
};
