import ajio from './ajio.png'
import amazon from './amazon.png'
import apollo from './apollo.png'
import bbqnation from './bbqnation.png'
import bigbasket from './bigbasket.png'
import cinepolis from './cinepolis.png'
import cleartrip from './cleartrip.png'
import cult from './cult.png'
import dominos from './dominos.png'
import flipkart from './flipkart.png'
import goibibo from './goibibo.png'
import googleplay from './googleplay.png'
import jiomart from './jiomart.png'
import kalyan from './kalyan.png'
import lifestyle from './lifestyle.png'
import max from './max.png'
import myntra from './myntra.png'
import nykaa from './Nykaa.png'
import Giftify from './Giftify.png'
import searchicon from './searchicon.png'
import menuicon from './menu_icon.png'
import dropdownicon from './dropdown_icon.png'
import crossicon from './cross_icon.png'
import jewelleryAD from './JewelleryAD.jpg'
import jiomartAD from './JiomartAD.jpg'
import bigbasketAD from './bigbasketAD.jpg'
import Pizzahut from './pizzahut.png'
import valentinsDay from './Valentins_Day.jpg'
import valentines1 from './valentines1.jpg'
import valentines2 from './valentines2.jpg'
import valentines3 from './valentines3.jpg'
import valentines4 from './valentines4.jpg'
import wedding from './Wedding.jpg'
import wedding1 from './Wedding1.jpg'
import wedding2 from './Wedding2.jpg'
import wedding3 from './Wedding3.jpg'
import wedding4 from './Wedding4.jpg'
import bestwishes from './Best_wishes.jpg'
import bestwishes1 from './bestwishes1.jpg'
import bestwishes2 from './bestwishes2.jpg'
import bestwishes3 from './bestwishes3.jpg'
import bestwishes4 from './bestwishes4.png'
import personalGift from './personalGift.jpg'
import secureTick from './secureTick.jpg'
import wallet from './wallet.jpg'
import jiomartdiscount from './jiomartoffer.gif'
import nykaadiscount from './nykaaoffer.gif'
import loadcard from './loadcard.png'


export const assets = {
    ajio,
    amazon,
    apollo,
    bbqnation,
    bigbasket,
    cinepolis,
    cleartrip,
    cult,
    dominos,
    flipkart,
    goibibo,
    googleplay,
    jiomart,
    kalyan,
    lifestyle,
    max,
    myntra,
    nykaa,
    Giftify,
    searchicon,
    menuicon,
    dropdownicon,
    crossicon,
    jiomartAD,
    jewelleryAD,
    bigbasketAD,
    Pizzahut,
    valentinsDay,
    valentines1,
    valentines2,valentines3,valentines4,wedding, wedding1, wedding2, wedding3, wedding4, bestwishes, bestwishes1, bestwishes2, bestwishes3, bestwishes4, personalGift, wallet, secureTick,
    jiomartdiscount, nykaadiscount, loadcard

}

export const gifts = [
    {
        _id: '1',
        name: "AJIO e-gift Voucher",
        validity: "1 Year from Date of Purchase",
        category: "Clothing",
        image: [ajio],
        offer: '25% OFF',
        latest: true
    },

    {
        _id: '2',
        name: "Amazon e-gift Voucher",
        validity: "1 Year from Date of Purchase",
        category: "Shopping",
        image: [amazon],
        latest: true,
        offer: '12% OFF',
    },

        {
        _id: '3',
        name: "Apollo Gift Card",
        validity: "6 Months from Date of Purchase",
        category: "Medicine",
        image: [apollo],
        latest: false,
        offer: 'Rs 100 Back',
    },

        {
        _id: '4',
        name: "BBQ Nation Big Card",
        validity: "1 Year from Date of Purchase",
        category: "Food",
        image: [bbqnation],
        latest: true,
        offer: '25% OFF',
    },

        {
        _id: '5',
        name: "BigBasket e-gift Voucher",
        validity: "1 Year from Date of Purchase",
        category: "Groceries",
        image: [bigbasket],
        latest: false,
        offer: '5% OFF',
    },

        {
        _id: '6',
        name: "Cinepolis Family Voucher",
        validity: "1 Year from Date of Purchase",
        category: "Entertainment",
        image: [cinepolis],
        latest: true,
        offer: '10% OFF',
    },

        {
        _id: '7',
        name: "ClearTrip Travel Voucher",
        validity: "1 Year from Date of Purchase",
        category: "Travel",
        image: [cleartrip],
        latest: true,
        offer: 'Rs 10,000 OFF',
    },

        {
        _id: '8',
        name: "Cult Fitness Gift Card",
        validity: "1 Year from Date of Purchase",
        category: "Fitness",
        image: [cult],
        latest: false,
        offer: '25% OFF',
    },

        {
        _id: '9',
        name: "PizzaHut e-gift Voucher",
        validity: "1 Year from Date of Purchase",
        category: "Food",
        image: [Pizzahut],
        latest: true,
        offer: 'B1G1',
    },

        {
        _id: '10',
        name: "Flipkart e-gift Voucher",
        validity: "1 Year from Date of Purchase",
        category: "Shopping",
        image: [flipkart],
        latest: true,
        offer: '25% OFF',
    },

     {
        _id: '11',
        name: "Nykaa e-gift Voucher",
        validity: "1 Year from Date of Purchase",
        category: "Fashion",
        image: [nykaa],
        latest: true,
        offer: '25% OFF',
    },

     {
        _id: '12',
        name: "Jio Mart e-gift Voucher",
        validity: "1 Year from Date of Purchase",
        category: "Shopping",
        image: [jiomart],
        latest: true,
        offer: '5% OFF',
    },

     {
        _id: '13',
        name: "Kalyan Jewellers Voucher",
        validity: "1 Year from Date of Purchase",
        category: "Shopping",
        image: [kalyan],
        latest: true,
        offer: '25% OFF',
    },

    
]

export const exclusiveOffers = [
    {
        eoID: '1',
        offerName: 'JioMart E-Gift Voucher',
        upiDiscount: '4',
        upiCode: 'JIOMART4',
        cardDiscount: '5',
        cardCode: 'JIOMART5',
        discountImage: [jiomartdiscount]


    },

    {
        eoID: '1',
        offerName: 'Nykaa E-gift Voucher',
        upiDiscount: '6.5',
        upiCode: 'NYKAA65',
        cardDiscount: '5',
        cardCode: 'NYKAA5',
        discountImage: [nykaadiscount]


    },
]

