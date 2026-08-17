const date=new Date();
const formattedDate=date.toLocaleDateString('en-US',{
    year: 'numeric',
    month: 'long',
    day: 'numeric'
}).toUpperCase();
document.getElementById('date').innerText="| "+formattedDate;

const stories=[{
            text:"Editorial: The issues fuelling public discontent in AJK will become more severe unless polls are seen to be free and fair",
            img:"https://i.dawn.com/thumbnail/2026/08/13093400f98649c.webp"
            },
            {
                text:"Bilal Maqsood's children's show Pakkay Dost will return for its fourth season on Aug 22",
                img:"https://i.dawn.com/thumbnail/2026/08/122111358d61dbc.webp"
            },{
                text:"In pictures: Spectators watch in wonder as rare total solar eclipse plunges Spain into darkness",
                img:"https://i.dawn.com/thumbnail/2026/08/13093400f98649c.webp"
            },{
                text:"No catch for the day: Pakistan's tuna trade caught in US-Iran crossfire",
                img:"https://i.dawn.com/thumbnail/2026/08/122111358d61dbc.webp"
            },{
                text:"What makes earthquakes so deadly?",
                img:"https://i.dawn.com/thumbnail/2026/08/12191459ff67517.webp"
            },{
                text:"Modi’s Pakistan policy",
                img:"https://i.dawn.com/thumbnail/2026/08/12080358e6fb411.webp"
            },{
                text:"The Makkah defence deal has fundamentally altered the strategic landscape of the region",
                img: "https://i.dawn.com/thumbnail/2026/08/12074709514fe70.webp"
            },{
                text: "Editorial: Why a new regional security architecture that binds the Arabs, Iranians and other states is needed",
                img: "https://i.dawn.com/thumbnail/2026/08/120738022087035.webp"
            }
]
const mustStories=[{
        img: "https://i.dawn.com/large/2026/08/1307331352d959a.webp",
        text:"Why climate resilience and functioning local govts are both fundamentally questions of national security"
},{
    img: "https://i.dawn.com/large/2026/08/1307343604578f9.webp",
    text: "If the demand to restructure the federation is not coming from below, then it should not be pursued"
},{
    img: "https://i.dawn.com/large/2026/08/130718163a9215b.webp",
    text: "Editorial: The issues fuelling public discontent in AJK will become more severe unless polls are seen to be free and fair"
}

]
document.querySelector(".mustReadStories1").innerHTML=mustStories.map((elem)=>{
    return`<div class="mustStory">
        <img src=${elem.img} alt="image">
        <p>${elem.text}</p>
    </div>`;
}).join("");
console.log(document.querySelector(".mustReadStories1"));
console.log(mustStories);   
document.querySelector(".mustReadStories2").innerHTML=stories.map((elem)=>{
    return `<div class="story">
        <p>${elem.text}</p>
        <img src=${elem.img} alt=image>
    </div>
    <span class="line"></span>`;
}).join("");

const Lahore=[{
     img:"https://i.dawn.com/thumbnail/2026/08/13082400205f0df.webp",
     text:"Punjab, FAO launch portal to track data on climate, water and crops",
},{
    img:"https://i.dawn.com/thumbnail/2026/08/130836307f0dca9.webp",
    text:"CM Maryam, Natalie Baker discuss education, security, investment",
},{
    img:"https://i.dawn.com/thumbnail/2026/08/13082709a8c5502.webp",
    text:"Rs5bn Safe Jail Project to modernise Punjab’s prisons"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/13083215ebf495c.webp",
    text:"Three deaths in house fire incident in Faisalabad: SNGPL GM, contractor among 13 booked for ‘negligence’"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/13083937ed8b2bc.webp",
    text:"Muzaffargarh Canal incident: Search for missing children continues"
}

]
const Karachi=[{
    img:"https://i.dawn.com/thumbnail/2026/08/131107381580792.webp",
    text:"SHC orders formation of committee to probe HIV outbreak among children at Karachi hospital"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/130804107466913.webp",
    text:"Investigators seek NCCIA’s help to unlock Mir Raza’s digital footprint"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/130807509082a9f.webp",
    text:"Water-starved citizens ‘squeezed’ further for more Karachi Water and Sewerage Corporation revenue"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/13014734f5b0ff1.webp",
    text:"Three additional judges of SHC sworn in",
},{
    img:"https://i.dawn.com/thumbnail/2026/08/130815381a894f0.webp",
    text:"Move to rehire retiring Jinnah Sindh Medical University professor sparks transparency concerns"
}]
const Peshawar=[{
    img:"https://i.dawn.com/thumbnail/2026/08/130747429568c1f.webp",
    text:"KP cabinet okays tax relief for Malakand, ex-Fata"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/130904455bca968.webp",
    text:"Hayatabad Medical Complex sacks director over administrative lapses, procurement delays"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/1309094617d6231.webp",
    text:"BISP agent killed, woman injured in South Waziristan firing"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/13091603a086a14.webp",
    text:"Retired Justice Hilali says she always decided cases on ‘merit’",
},{
    img:"https://i.dawn.com/thumbnail/2026/08/1309203912711eb.webp",
    text:"Rainstorm destroys vegetable farm in Mohmand"
}]
const Quetta=[{
    img:"https://i.dawn.com/thumbnail/2026/08/131205156dabe62.webp",
    text:"Gas supply to parts of Balochistan suspended after main pipeline blown up in Bolan"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/13074442b119784.webp",
    text:"7 miners abducted from Balochistan's Chagai"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/1307550669ca412.webp",
    text:"SC restores Jangiz Marri as Kohlu MPA"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/130757456b03268.webp",
    text:"4.8-magnitude earthquake jolts Balochistan, tremors felt in Zhob, Chaman"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/120815450508927.webp",
    text:"Sui to be turned into modern city, says CM Bugti"
}]
const Islamabad=[{
    img:"https://i.dawn.com/thumbnail/2026/08/130843582b02eb7.webp",
    text:"Govt mulls converting Shaheed-i-Millat Secretariat in Islamabad into five-star hotel"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/1308284820f5753.webp",
    text:"Notices issued in Arshad Chaiwala’s petition seeking renewal of passport"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/1308382629e44c3.webp",
    text:"Woman drowns in Soan River while ‘making TikTok video’"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/13084847a077d98.webp",
    text:"Building with 500 foreign inmates converted into jail in Islamabad"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/13085712633d949.webp",
    text:"Commuters suffer as Attock-Pindi transport strike enters second day"
}]
function display(Name,button){
document.getElementById('content').innerHTML=Name.map((elem)=>{
    return `<div class="contentCss">
        <img src=${elem.img} alt=image>
        <p>${elem.text}</p>
    </div>`;
}).join("");
    document.querySelectorAll('.nav .nav2 button').forEach((elem)=>{
        elem.style.color="black";
    });
button.style.color="red";
}
let lahore=document.getElementById('lahore');
let karachi=document.getElementById('karachi');
let peshawar=document.getElementById('peshawar');
let quetta=document.getElementById('quetta');
let islamabad=document.getElementById('islamabad');
lahore.addEventListener('click',()=>display(Lahore,lahore));
karachi.addEventListener('click',()=>display(Karachi,karachi));
peshawar.addEventListener('click',()=>display(Peshawar,peshawar));
quetta.addEventListener('click',()=>display(Quetta,quetta));
islamabad.addEventListener('click',()=>display(Islamabad,islamabad));
display(Karachi,karachi);

const Cards=[{
    no:1,
    heading:"Bahrain FM congratulates Dar on Makkah defence pact, expresses desire to visit Pakistan",
    detail:'DPM Dar reiterates Pakistan’s "firm commitment to promoting dialogue and diplomacy to achieve peace and stability in the region and beyond"',
    time: "Pakistan, Published 2 days ago",
    img:"https://i.dawn.com/large/2026/08/1316152641f2f7d.webp"
},{
    no:2,
    heading:"Modi’s Pakistan policy",
    detail:"Even if there was a dialogue, it may change little.",
    time:"Newspaper, updated a day ago",
    img:"https://i.dawn.com/large/2026/08/132203223cdbaef.webp"
},
{
    no:3,
    heading:"Mideast outreach",
    detail:"Over the past days, Pakistan has been going the extra mile to assure Iran that the Makkah Joint Defence...",
    time:"Newspaper, updated a day ago",
    img:"https://i.dawn.com/large/2026/08/1308284820f5753.webp"
},
{
    no:4,
    heading:"New regional security order",
    detail:"The Makkah Agreement has fundamentally altered the strategic landscape of the region.",
    time:"Newspaper, updated a day ago",
    img:"https://i.dawn.com/large/2026/08/122211120c4693b.webp"
},
{
    no:5,
    heading:"After death of 3 Pakistani sailors, FO says Islamabad will implement maritime coalition 'in full earnest'",
    detail:"On US-Iran mediation efforts, FO spokesperson says Pakistan will continue to 'offset spoilers using direct and indirect channels.",
    time:"Pakistan, Updated about 22 hours ago",
    img:"https://i.dawn.com/large/2026/08/14063226bc3163c.webp"
},
{
    no:6,
    heading:"3 judges with diverse legal backgrounds join Islamabad High Court",
    detail:"Court’s strength rises to 10; three seats still vacant, expected to be filled through transfers in accordance with Judicial Commission of Pakistan's decision.",
    time:"Pakistan, Updated a day ago",
    img:"https://i.dawn.com/large/2026/08/131031124da2752.webp"
},{
    no:7,
    heading:"We aspire for it to grow': Turkiye's Erdogan eyes expansion of Makkah Joint Defence Agreement",
    detail:'Turkish president says pact emerged out of “new circumstances” in Middle East; warns Israel seeking to "remove Palestine from worlds agenda".',
    time:"World, Updated about 10 hours ago",
    img:"https://i.dawn.com/large/2026/08/132214535f44d3d.webp"
},{
    no:8,
    heading:"3 Pakistanis die as multiple ships attacked in Gulf waters",
    detail:"Six killed as Tanzania-flagged ship attacked in Bab el-Mandeb, says Yemen govt; Houthis claim attack on Saudi ship in Red Sea.",
    time:"World, Updated a day ago",
    img:"https://i.dawn.com/large/2026/08/141236524aba76b.webp"
},{
    no:9,
    heading:"India probes flight plunge as pilot faces drug test scrutiny",
    detail:"The incident is the latest challenge for Air India as it seeks to overhaul its operations following a string of setbacks.",
    time:"World, Published 2 days ago",
    img:"https://i.dawn.com/large/2026/08/12165418c8563f0.webp"
}]
let index=0;
function cardMoving(){
    if(index<0){
        index=Cards.length-1;
    }else if(index>=Cards.length){
        index=0;
    }
document.querySelector('.cards').innerHTML=`<div class="cardDiv">
                                                    <button class="decreamentButton"><</button>
                                                    <div class="firstHalfCard">                                                    
                                                    <h2>${Cards[index].no}</h2>
                                                    <h2>${Cards[index].heading}</h2>
                                                    <span class="line"></span>
                                                    <p style="font-size:14px;">${Cards[index].detail}</p>
                                                    <p style="font-size:11px; color:grey;">${Cards[index].time}</p>
</div>
                                                <div class="secondHalfCard">
                                                    <img src="${Cards[index].img}" alt="image">
                                                </div>
                                                <button class="increamentButton">></button>
</div>`;
 document.querySelector('.decreamentButton').addEventListener('click',()=>{
        index--;
    cardMoving();
});
 document.querySelector('.increamentButton').addEventListener('click',()=>{
        index++;
    cardMoving();
});

}
cardMoving();
setInterval(()=>{
    index++;
    cardMoving();
},4000);

let Reporters=[{
    img:"https://i.dawn.com/thumbnail/2026/08/16031942af88394.webp",
    title:"Women and fintech",
    name:"HADIA MAJID"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/16031919a9d2e28.webp",
    title:"Tired, too tired", 
    name:"MUNA KHAN"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/160318449b59eeb.webp",
    title:"Makkah Agreement",
    name:"AIZAZ AHMED CHAUDHARY"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/1505233837cbafe.webp",
    title:"The Middle East's Nato?",
    name:"SIKANDER AHMED SHAH",
}];

document.querySelector('.opinionChild').innerHTML=Reporters.map((elem)=>{
    return `<div style="display:flex; margin:6px 0px; align-items:flex-start; justify-content:flex-start; width:100%;" >
        <img style="height:60px;" src=${elem.img} alt="image">
        <div>
            <p style="font-weight:bold; margin:4px 0px;">${elem.title}</p>
            <p style="font-size:12px; color:grey; margin:4px 0px;">${elem.name}</p>
        </div>
    </div>
    <span class="line"></span>`
}).join("");

let Editorial=[{
    title:"Balochistan's wounds",
    details:"The state has alienated even those political elements in Baloch society that have been peacefully pursuing their rights."
},{
    title:"Tax scheme",
    details:"THE Hyderabad SITE Association of Trade and Industry has formally endorsed new measures introduced to ease..."
},{
    title:"In choppy waters",
    details:"MORE than three months after Somali pirates captured an oil tanker carrying a multinational crew, including 11..."
}];

document.querySelector('.editorial div').innerHTML=Editorial.map((elem)=>{
    return `<div>
        <p style="margin-bottom:2px; font-weight:bold">${elem.title}</p>
        <p style="margin-top:2px; font-size:14px;">${elem.details}</p>
    </div>
    <span class="line"></span>`
}).join("");

let writers=[{
    title:"Justice (retd) Syed Mansoor Ali Shah",
    subTitle:"The unfinished Independence",
    detail:"How do we raise citizens — and judges — with the strength to say no when power sits across the table offering everything?"
},{
    title:"Aasim Sajjad Akhtar",
    subTitle:"National question",
    details:"Pakistan faces a fundamental paradox."
},{
    title:"Faisal Bari",
    subTitle:"Crime and punishment",
    details:"The use of the stick over the long term will have some unintended consequences."
},{
    title:"Ali Tauqeer Sheikh",
    subTitle:"National Security Odyssey",
    details:"Each course correction adds distance instead of closing it."
},{
    title:"Khurram Husain",
    subTitle:"Democracy and the market",
    details:"Both democracy and the market are designed to harness the worst motivations of individuals — towards the pursuit of the common good of all."
},{
    title:"Touqir Hussain",
    subTitle:"Modi's Pakistan Policy",
    details:"Even if there was a dailogue, it may change little."
}]
document.querySelector('.opedWritersChild').innerHTML=writers.map((elem,index)=>{
    return `
            <div>
            <p style="font-weight:bold; margin-bottom:4px;">${index+1}. ${elem.title}</p>
            <p style="font-weight:bold; font-size:14px; margin:4px 0px;">${elem.subTitle}</p>
            <p style="font-size:14px; margin:2px 0px 16px;">${elem.details}</p>
            </div>
            <span class="line"></span>
    `
}).join("");

let Business=[{
    img:"https://i.dawn.com/thumbnail/2026/08/16084344c6b09e8.webp",
    details:"Work on $2.5bn Karachi-Peshawar ML-1 railway project to begin in January, expected to take up to 3 years to complete"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/16082837aa26a88.webp",
    details:"FPCCI demands rollback of high taxes on hybrid cars"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/16022056fffad3f.webp",
    details:"Growers suffer as tobacco prices crash"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/160833315073c7f.webp",
    details:"Govt mulls package to boost construction"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/16083107b600057.webp",
    details:"33 stockbrokers offer Shariah windows"
}];

let Sport=[{
    img:"https://i.dawn.com/thumbnail/2026/08/161005492910ad4.webp",
    details:"Pakistan make comeback to beat Professional County Club Select XI"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/161009422f306f5.webp",
    details:"India’s Padikkal hits unbeaten ton in first Sri Lanka Test"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/1509593523d94d9.webp",
    details:"Babar advised rest after hand injury in tour match"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/15104654f76aa28.webp",
    details:"Pakistan face England in hockey World Cup opener"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/15105338e97897a.webp",
    details:"Minister directs early start of Port Qasim Authority cricket, hockey stadium projects"
}]

let World=[{
    img:"https://i.dawn.com/thumbnail/2026/08/16084909d6b0d0b.webp",
    details:"Bondi attack spurs Australian state to buy back guns"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/161122098f6c29f.webp",
    details:"Japan mission aims for the moons of Mars"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/161246347ed6e61.webp",
    details:"Thousands await aid after deadly Indonesian quake"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/16085415d80706b.webp",
    details:"Earthquake rocks Spain’s tourist jewel Granada"
},{
    img:"https://i.dawn.com/thumbnail/2026/08/1608581158bc913.webp",
    details:"5 gunned down in Michigan; suspect found dead"
}]

document.querySelector('.businessChild').innerHTML=Business.map((elem)=>{
    return `<div class="children">
        <p>${elem.details}</p>
        <img src=${elem.img} alt="image">
    </div>
        <span class="line"></span>
    `
}).join("");


document.querySelector('.sportChild').innerHTML=Sport.map((elem)=>{
    return `<div class="children">
        <p>${elem.details}</p>
        <img src=${elem.img} alt="image">
    </div>
        <span class="line"></span>
    `
}).join("");

document.querySelector('.worldChild').innerHTML=World.map((elem)=>{
    return `<div class="children">
        <p>${elem.details}</p>
        <img src=${elem.img} alt="image">
    </div>
        <span class="line"></span>
    `
}).join("");