// Add entries using the image filename without ".jpg" as the key.
const squareMetadata = {
  "row-01-column-27": {
    title: "Jonathan",
    description: "Jonathan Smart. Son of [Eva](row-17-column-20) and [David](row-10-column-29). Brother of [Judith](row-18-column-13) and [Jason](row-06-column-11). Father of [Jesse](row-15-column-15) and [Jake](row-16-column-21) with [Jo](row-17-column-25).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-02-column-08": {
    title: "Ruth",
    description: "Ruth Gilbert. Mother of [Peter](row-06-column-17) and [Mandy](row-12-column-18) with [William](row-12-column-16)",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-02-column-26": {
    title: "Alan",
    description: "Alan Robson. Uncle",
    keywords: ['Embroidered by Eva 2011']
  },
  "row-04-column-03": {
    title: "Fabian",
    description: "Fabian Rohne. Son of [Ida](row-05-column-12)",
    keywords: ['Embroidered by Eva 2011']
  },
  "row-04-column-07": {
    title: "River",
    description: "Son of [Ida](row-05-column-12)",
    keywords: ['Embroidered by Eva 2011']
  },
  "row-04-column-25": {
    title: "Bottom of David Robson's parachute",
    description: "The top is at row-05-column-24",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-05-column-24": {
    title: "Top of David Robson's Parachute",
    description: "The bottom is at row-04-column-25",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-04-column-29": {
    title: "David",
    description: "David Robson. Parachutist.",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-05-column-09": {
    title: "Katie",
    description: "Katie the greyhound. Estranged dog of Jason Smart.",
    keywords: ['Embroidered by Eva post 2021']
  },
  "row-05-column-12": {
    title: "Ida",
    description: "Ida Rohne. Jason's partner for many years.",
    keywords: ['Embroidered by Eva 2011']
  },
  "row-05-column-09": {
    title: "Katie",
    description: "Katie the greyhound",
    keywords: []
  },
  "row-05-column-19": {
    title: "Marianne",
    description: "Marianne Savigear. Daughter of Margie and Ronnie",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-05-column-20": {
    title: "Hilary",
    description: "Hilary Savigear. Daughter of Margie and Ronnie.",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-05-column-32": {
    title: "Yola",
    description: "Yola Gunn. Wife of Victor. Mother of Judith and Richard.",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-06-column-11": {
    title: "Jason",
    description: "Jason Smart. Son of [Eva](row-17-column-20) and [David](row-10-column-29). Brother of [Judith](row-18-column-13) and [Jonathan](row-01-column-27).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-06-column-15": {
    title: "Farida",
    description: "Farida Gilbert. Wife of [Peter](row-06-column-17). Mother of [Ethan](row-10-column-12) and [Gavin](row-11-column-18).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-06-column-17": {
    title: "Peter Gilbert",
    description: "Peter Gilbert. Husband of [Farida](row-06-column-15). Son of [William](row-12-column-16) and [Ruth](row-02-column-08). Father of [Ethan](row-10-column-12) and [Gavin](row-11-column-18).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-06-column-21": {
    title: "Margie",
    description: "Margie Savigear. Irene's sister. Mother to Hilary and Marianne.",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-06-column-33": {
    title: "Victor",
    description: "Victor Gunn. Irene's brother. Father of Judith and Richard (Ben). Fowey Harbour master",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-07-column-13": {
    title: "Alda",
    description: "Alda Rohne. Maia's daughter.",
    keywords: ['Embroidered by Eva and Sue. Post 2022']
  },
  "row-07-column-23": {
    title: "Ronnie",
    description: "Ronnie Savigear. Husband of Margie. Father of Hilary and Marianne.",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-07-column-25": {
    title: "Anne",
    description: "Anne Davies. Wife of Bill.",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-07-column-29": {
    title: "Viv",
    description: "Viv Gunn. Wife of Ben",
    keywords: ['Embroidered by Eva 2011']
  },
  "row-06-column-09": { title: "Harriet" },
  "row-08-column-04": { title: "Chris" },
  "row-08-column-13": { title: "Maia" },
  "row-09-column-23": { title: "Raoul" },
  "row-09-column-24": { title: "Leila" },
  "row-09-column-30": { title: "George" },
  "row-10-column-12": { title: "Ethan",
    description: "Ethan Gilbert. Son of [Farida](row-06-column-15) and [Peter](row-06-column-17). Brother of [Gavin](row-11-column-18).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-10-column-20": { title: "Hugh" },
  "row-10-column-24": { title: "Tara" },
  "row-10-column-29": { title: "David",
    description: "David Smart. Husband of [Eva](row-17-column-20). Father of [Judith](row-18-column-13), [Jason](row-06-column-11) and [Jonathan](row-01-column-27).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-11-column-18": { title: "Gavin",
    description: "Gavin Gilbert. Son of [Farida](row-06-column-15) and [Peter](row-06-column-17). Brother of [Ethan](row-10-column-12).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-11-column-24": { title: "Tim" },
  "row-11-column-25": { title: "Emily" },
  "row-12-column-16": { title: "William",
    description: "William Gilbert. Son of [Irene](row-40-column-34) and [Charles](row-19-column-28). Brother of [Eva](row-17-column-20) and [Harry](row-12-column-27). Husband of [Ruth](row-02-column-08). Father of [Mandy](row-14-column-17) and [Peter](row-06-column-17).",
  },
  "row-12-column-19": { title: "Rosemary" },
  "row-12-column-27": { title: "Harry",
    description: "Harry Gilbert. Son of [Irene](row-40-column-34) and [Charles](row-19-column-28). Brother of [Eva](row-17-column-20) and [William](row-12-column-16). Father of [Holly](row-15-column-25) with [Awn](row-12-column-28).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-12-column-28": { title: "Awn",
    description: "Awn Gilbert. Mother of [Holly](row-15-column-25) with [Harry](row-12-column-27).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-13-column-21": { title: "Sue",
    description: "Sue Banks (Davies). Daughter of [Bill](row-12-column-16) and [Anne](row-12-column-19). Sister of [Jenny](row-13-column-22), [Rosemary](row-12-column-19) and [Hugh](row-10-column-20). Mother of [Emily](row-11-column-25) and [Tim](row-11-column-24).",
  },
  "row-14-column-12": { title: "Zac",
    description: "Zac Ramirez (Gilbert). Son of [Mandy](row-14-column-17) and [Jesse](row-15-column-15).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-14-column-17": { title: "Mandy",
    description: "Mandy Gilbert. Daughter of [Ruth](row-02-column-08) and [William](row-12-column-16). Sister of [Peter](row-06-column-17). Mother of [Zac](row-14-column-12) with [Jessie](row-15-column-15).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-15-column-15": { title: "Jesse",
    description: "Jessica (Jessie) Smart. Daughter of [Jonathan](row-01-column-27) and [Jo](row-17-column-25). Sister of [Jake](row-16-column-21).",
  },
  "row-15-column-25": { title: "Holly",
    description: "Holly Gilbert. Daughter of [Harry](row-12-column-27) and [Awn](row-12-column-28).",
  },
  "row-16-column-13": { title: "Kate" },
  "row-16-column-21": { title: "Jake",
    description: "Jake Smart. Son of [Jonathan](row-01-column-27) and [Jo](row-17-column-25). Brother of [Jesse](row-15-column-15).",
  },
  "row-17-column-04": { title: "Maria" },
  "row-17-column-20": { title: "Eva",
    description: "Eva Smart (Gilbert).Daughter of [Irene](row-40-column-34) and [Charles](row-19-column-28). Sister of [Harry](row-12-column-27) and [William](row-12-column-16). Mother of [Judith](row-18-column-13), [Jason](row-06-column-11) and [Jonathan](row-01-column-27) with [David](row-10-column-29)",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-17-column-25": { title: "Jo",
    description: "Jo Smart. Partner of [Jonathan](row-01-column-27). Mother of [Jesse](row-15-column-15) and [Jake](row-16-column-21).",
  },
  "row-18-column-13": { title: "Judith",
    description: "Judith Smart. Partner of [Len](row-20-column-12). Daughter of [Eva](row-17-column-20) and [David](row-10-column-29). Sister of [Jason](row-06-column-11) and [Jonathan](row-01-column-27).",
    keywords: ['Embroidered by Irene and Friends 1974-1976']
  },
  "row-18-column-26": { title: "Richard" },
  "row-19-column-14": { title: "Rick" },
  "row-19-column-16": { title: "Angela" },
  "row-19-column-26": { title: "Alice" },
  "row-19-column-28": { title: "Charles" },
  "row-20-column-08": { title: "Hilla" },
  "row-20-column-12": { title: "Len",
    description: "Len Holsgrove. Partner of [Judith](row-18-column-13).",
    keywords: ['Embroidered by Eva 2000']
  },
  "row-21-column-22": { title: "Jenny" },
  "row-22-column-08": { title: "Barb" },
  "row-25-column-05": { title: "Judith" },
  "row-26-column-06": { title: "Richard" },
  "row-26-column-10": { title: "Jean" },
  "row-26-column-12": { title: "Archie" },
  "row-26-column-20": { title: "Dino" },
  "row-28-column-22": { title: "Angela" },
  "row-29-column-14": { title: "Horning" },
  "row-29-column-30": { title: "Amy" },
  "row-30-column-08": { title: "Brian" },
  "row-30-column-26": { title: "Ann" },
  "row-31-column-15": { title: "Vicky" },
  "row-31-column-19": { title: "Roger" },
  "row-33-column-12": { title: "George" },
  "row-34-column-19": { title: "Andrew" },
  "row-35-column-20": { title: "Ben" },
  "row-37-column-10": {
    title: "Luca",
    description: "Brown cat of [Eva](row-17-column-20). Likes tuna",
    keywords: ['Brown cat', 'Tuna', 'Added by Eva 2000']
  },
  "row-39-column-02": { title: "Alison",
    description: "Alison Goodall. See her [Music](row-40-column-03).",
    keywords: ['Added by Irene and Friends 1974-1976']
  },
  "row-39-column-12": { title: "Kim",
    description: "Kim Allen. Friend of [Eva](row-17-column-20) since 1981!",
    keywords: ['Added by Eva 2000']
  },
  "row-39-column-16": { title: "Colin",
    description: "Colin Gilbert. Cousin of [Eva](row-17-column-20).",
    keywords: ['Added by Eva 2000']
  },
  "row-40-column-03": {title: "Music of Alison",
    description: "Music of [Alison](row-39-column-02).",
    keywords: ['Added by Irene and Friends 1974-1976']
  },
  "row-40-column-11": { title: "Loz" },
  "row-40-column-14": { title: "Joan",
    description: "Joan Hird. Cousin of [Eva](row-17-column-20).",
    keywords: ['Added by Eva 2000']
  },
  "row-40-column-22": { title: "Gladys",
    description: "Gladys Gilbert. Wife of [Bill](row-40-column-23).",
    keywords: ['Added by Irene and Friends 1974-1976']
  },
  "row-40-column-23": { title: "Bill",
    description: "Bill Gilbert. Brother of [Charles](row-19-column-28). Husband of [Gladys](row-40-column-22). Brother in law of [Irene](row-40-column-34).",
    keywords: ['Added by Irene and Friends 1974-1976']
  },
  "row-40-column-34": { title: "Irene Gilbert" },
  "row-41-column-04": { title: "Eva",
    description: "Eva Goodall",
    keywords: ['Added by Irene and Friends 1974-1976']
  },
  "row-42-column-05": { title: "Rothes",
    description: "Rothes Goodall.",
    keywords: ['Added by Irene and Friends 1974-1976']
  },
  "row-43-column-14": { title: "Stocky",
    description: "Midge Braddock. ",
  },
  "row-43-column-24": { title: "Muriel" },
  "row-44-column-17": { title: "Richard" },
  "row-46-column-19": { title: "Ann" },
  "row-47-column-20": { title: "Bill" }
};
