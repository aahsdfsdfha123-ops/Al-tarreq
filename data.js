// بيانات ع الطريق (نسخة 27). كل صف هنا من مصدر رسمي أو من موقع الشركة نفسها.
// المواعيد والأسعار وقت آخر تحديث، وممكن تتغير. التطبيق مش بيحجز ومش بيعرض أسعار لحظية.
window.ALA_DATA = {
 "app": {
  "name": "ع الطريق",
  "tagline": "دليل القطارات والأتوبيسات بين المدن",
  "version": "27",
  "signupEndpoint": "https://api.web3forms.com/submit",
  "signupKey": "3656e6ae-b386-4d4b-9770-b8831b242b18"
 },
 "lastChecked": "2026-12-09",
 "companies": [
  {
   "id": "enr",
   "name": "السكة الحديد",
   "full": "الهيئة القومية لسكك حديد مصر",
   "type": "train",
   "site": "https://www.enr.gov.eg/En/",
   "logo": null,
   "note": "الموقع الرسمي للحجز وجدول القطارات.",
   "source": [
    "s-enr"
   ]
  },
  {
   "id": "gobus",
   "name": "جو باص",
   "full": "Go Bus",
   "type": "bus",
   "site": "https://go-bus.com/en",
   "logo": "logo-gobus.png",
   "note": "شركة خاصة. الرحلات والأسعار من موقع الحجز الرسمي.",
   "source": [
    "s-gobus-site"
   ]
  },
  {
   "id": "bluebus",
   "name": "بلو باص",
   "full": "Blue Bus",
   "type": "bus",
   "site": "https://bluebus.com.eg/ar",
   "logo": "logo-bluebus.png",
   "phones": [
    {
     "label": "الخط الساخن",
     "num": "16128"
    }
   ],
   "note": "شركة خاصة. الرحلات والأسعار من موقع الحجز الرسمي.",
   "source": [
    "s-bluebus-site"
   ]
  },
  {
   "id": "otobeesy",
   "name": "أتوبيسي",
   "full": "Otobeesy",
   "type": "bus",
   "site": "https://otobeesy.com/",
   "logo": "logo-otobeesy.png",
   "note": "شركة خاصة. الرحلات والأسعار من موقع الحجز الرسمي.",
   "source": [
    "s-otobeesy-site"
   ]
  },
  {
   "id": "superjet",
   "name": "سوبر جيت",
   "full": "Super Jet",
   "type": "bus",
   "site": "https://www.superjet.com.eg/en",
   "logo": null,
   "note": "شركة خاصة. الرحلات والأسعار من موقع الشركة الرسمي.",
   "source": [
    "s-superjet-operator"
   ]
  },
  {
   "id": "ontime",
   "name": "أون تايم",
   "full": "On Time Bus",
   "type": "bus",
   "site": "https://ontime-bus.com/",
   "logo": "logo-ontime.png",
   "note": "شركة خاصة. الرحلات والأسعار من موقع الشركة الرسمي.",
   "source": [
    "s-ontime-site"
   ]
  },
  {
   "id": "busmisr",
   "name": "باص مصر",
   "full": "BusMisr",
   "type": "bus",
   "site": "https://busmisr.com/",
   "logo": "logo-busmisr.png",
   "note": "موقع الشركة الرسمي. مفيش عندنا مواعيد مسجلة منها.",
   "source": [
    "s-busmisr"
   ]
  },
  {
   "id": "eastdelta",
   "name": "شرق الدلتا",
   "full": "",
   "type": "bus",
   "site": "https://eastdelta-travel.com",
   "logo": null,
   "note": "موقع الشركة الرسمي. مفيش عندنا مواعيد مسجلة منها.",
   "source": [
    "s-eastdelta-site"
   ]
  },
  {
   "id": "upperegypt",
   "name": "الصعيد للنقل",
   "full": "",
   "type": "bus",
   "site": null,
   "logo": null,
   "note": "مسجلة في غرفة شركات ووكالات السفر والسياحة. مفيش عندنا مواعيد مسجلة منها.",
   "source": [
    "s-etaa"
   ]
  }
 ],
 "sources": {
  "s-enr": {
   "title": "موقع السكة الحديد الرسمي (جدول وحجز)",
   "url": "https://www.enr.gov.eg/En/",
   "date": "2026-12-03"
  },
  "s-gobus-site": {
   "title": "موقع جو باص الرسمي",
   "url": "https://go-bus.com/en",
   "date": "2026-12-03"
  },
  "s-bluebus-site": {
   "title": "موقع بلو باص الرسمي",
   "url": "https://bluebus.com.eg/ar",
   "date": "2026-12-03"
  },
  "s-otobeesy-site": {
   "title": "موقع أتوبيسي الرسمي",
   "url": "https://otobeesy.com/",
   "date": "2026-12-03"
  },
  "s-busmisr": {
   "title": "موقع باص مصر الرسمي",
   "url": "https://busmisr.com/",
   "date": "2026-12-09"
  },
  "s-eastdelta-site": {
   "title": "موقع شرق الدلتا الرسمي",
   "url": "https://eastdelta-travel.com",
   "date": "2026-12-09"
  },
  "s-etaa": {
   "title": "غرفة شركات ووكالات السفر والسياحة (سجل الشركات)",
   "url": "https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=402",
   "date": "2026-12-09"
  },
  "s-superjet-operator": {
   "title": "موقع سوبر جيت الرسمي (بحث وحجز)",
   "url": "https://www.superjet.com.eg/en",
   "date": "2026-12-09"
  },
  "s-ontime-site": {
   "title": "موقع أون تايم الرسمي (بحث وحجز)",
   "url": "https://ontime-bus.com/",
   "date": "2026-12-09"
  }
 },
 "routes": [
  {
   "id": "cairo-alexandria",
   "from": "القاهرة",
   "to": "الإسكندرية",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      },
      {
       "id": "talgo",
       "label": "تالجو"
      }
     ],
     "classes": [
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 65
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 200
        },
        {
         "cls": "أولى مكيفة",
         "egp": 220
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 170
        },
        {
         "cls": "PRI VIP",
         "egp": 300
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة مكيفة بحري",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 90
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "تالجو",
       "prices": [
        {
         "cls": "أولى مكيفة",
         "egp": 500
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 300
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 90
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "04:00",
       "arr": "07:50",
       "dur": "3س 50د",
       "type": "ثالثة تهوية",
       "no": "163",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "04:35",
       "arr": "07:20",
       "dur": "2س 45د",
       "type": "خاص",
       "no": "2007",
       "group": "special",
       "price": "ثانية مكيفة 200"
      },
      {
       "dep": "05:00",
       "arr": "09:45",
       "dur": "4س 45د",
       "type": "ثالثة تهوية",
       "no": "119",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "06:00",
       "arr": "09:30",
       "dur": "3س 30د",
       "type": "خاص",
       "no": "903",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "06:20",
       "arr": "10:15",
       "dur": "3س 55د",
       "type": "ثالثة تهوية",
       "no": "7",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "07:00",
       "arr": "09:55",
       "dur": "2س 55د",
       "type": "ثالثة مكيفة بحري",
       "no": "1131",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "07:20",
       "arr": "10:05",
       "dur": "2س 45د",
       "type": "خاص",
       "no": "1083",
       "group": "special",
       "price": "ثانية مكيفة 200"
      },
      {
       "dep": "08:00",
       "arr": "10:30",
       "dur": "2س 30د",
       "type": "تالجو",
       "no": "2025",
       "group": "talgo",
       "price": "أولى مكيفة 500 / ثانية مكيفة 300"
      },
      {
       "dep": "08:10",
       "arr": "11:15",
       "dur": "3س 05د",
       "type": "خاص",
       "no": "901",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "08:25",
       "arr": "11:40",
       "dur": "3س 15د",
       "type": "ثالثة تهوية",
       "no": "1015",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "08:35",
       "arr": "12:10",
       "dur": "3س 35د",
       "type": "ثالثة مكيفة",
       "no": "1109",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "09:00",
       "arr": "11:30",
       "dur": "2س 30د",
       "type": "خاص",
       "no": "905",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170 / PRI VIP 300"
      },
      {
       "dep": "10:00",
       "arr": "13:05",
       "dur": "3س 05د",
       "type": "خاص",
       "no": "911",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "10:10",
       "arr": "14:25",
       "dur": "4س 15د",
       "type": "ثالثة تهوية",
       "no": "1211",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "11:15",
       "arr": "13:55",
       "dur": "2س 40د",
       "type": "خاص",
       "no": "89",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "12:00",
       "arr": "14:50",
       "dur": "2س 50د",
       "type": "خاص",
       "no": "913",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "12:15",
       "arr": "16:00",
       "dur": "3س 45د",
       "type": "ثالثة تهوية",
       "no": "15",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "14:00",
       "arr": "16:30",
       "dur": "2س 30د",
       "type": "تالجو",
       "no": "2023",
       "group": "talgo",
       "price": "أولى مكيفة 500 / ثانية مكيفة 300"
      },
      {
       "dep": "14:25",
       "arr": "18:05",
       "dur": "3س 40د",
       "type": "خاص",
       "no": "919",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "15:00",
       "arr": "17:30",
       "dur": "2س 30د",
       "type": "خاص",
       "no": "917",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "15:10",
       "arr": "18:15",
       "dur": "3س 05د",
       "type": "خاص",
       "no": "915",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "15:25",
       "arr": "19:15",
       "dur": "3س 50د",
       "type": "ثالثة تهوية",
       "no": "21",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "16:00",
       "arr": "19:25",
       "dur": "3س 25د",
       "type": "خاص",
       "no": "923",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "16:30",
       "arr": "20:50",
       "dur": "4س 20د",
       "type": "ثالثة تهوية",
       "no": "23",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "17:00",
       "arr": "19:55",
       "dur": "2س 55د",
       "type": "ثالثة مكيفة بحري",
       "no": "3023",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "18:00",
       "arr": "20:35",
       "dur": "2س 35د",
       "type": "خاص",
       "no": "921",
       "group": "special",
       "price": "ثانية مكيفة 170"
      },
      {
       "dep": "19:00",
       "arr": "21:30",
       "dur": "2س 30د",
       "type": "تالجو",
       "no": "2027",
       "group": "talgo",
       "price": "أولى مكيفة 500 / ثانية مكيفة 300"
      },
      {
       "dep": "19:10",
       "arr": "21:55",
       "dur": "2س 45د",
       "type": "ثالثة مكيفة بحري",
       "no": "3009",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "19:40",
       "arr": "22:50",
       "dur": "3س 10د",
       "type": "ثالثة تهوية",
       "no": "157",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "20:15",
       "arr": "23:35",
       "dur": "3س 20د",
       "type": "خاص",
       "no": "931",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "20:30",
       "arr": "00:15",
       "dur": "3س 45د",
       "type": "ثالثة تهوية",
       "no": "31",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "21:10",
       "arr": "23:50",
       "dur": "2س 40د",
       "type": "خاص",
       "no": "927",
       "group": "special",
       "price": "ثانية مكيفة 200"
      },
      {
       "dep": "21:20",
       "arr": "00:25",
       "dur": "3س 05د",
       "type": "ثالثة مكيفة بحري",
       "no": "17",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "21:30",
       "arr": "01:35",
       "dur": "4س 05د",
       "type": "ثالثة تهوية",
       "no": "29",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "22:30",
       "arr": "01:05",
       "dur": "2س 35د",
       "type": "خاص",
       "no": "935",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "23:00",
       "arr": "01:40",
       "dur": "2س 40د",
       "type": "ثالثة مكيفة",
       "no": "3007",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      }
     ]
    },
    {
     "id": "gobus-official",
     "companyId": "gobus",
     "mode": "bus",
     "label": "جو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص الرسمي. وقت الوصول تقريبي زي ما هو مكتوب في الموقع.",
     "source": [
      "s-gobus-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      },
      {
       "id": "mini",
       "label": "جو ميني"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "01:30",
       "arr": "05:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من مكتب نادي السكة إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "01:30",
       "arr": "05:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "380 ج",
       "note": "من مكتب نادي السكة إلى ميامى"
      },
      {
       "dep": "02:00",
       "arr": "05:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "02:00",
       "arr": "05:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من عبد المنعم رياض إلى ميامى"
      },
      {
       "dep": "04:30",
       "arr": "08:00",
       "dur": "3س 30د",
       "type": "Business Class DD",
       "group": "bus",
       "price": "320 ج",
       "note": "من عبد المنعم رياض إلى محرم بك"
      },
      {
       "dep": "05:30",
       "arr": "09:00",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محطة مدينه نصر إلى محرم بك"
      },
      {
       "dep": "05:30",
       "arr": "09:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "410 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "05:30",
       "arr": "09:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "425 ج",
       "note": "من مدينتي إلى ميامى"
      },
      {
       "dep": "06:00",
       "arr": "09:30",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى محرم بك"
      },
      {
       "dep": "06:00",
       "arr": "09:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من مكتب نادي السكة إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "06:00",
       "arr": "09:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "380 ج",
       "note": "من مكتب نادي السكة إلى ميامى"
      },
      {
       "dep": "06:00",
       "arr": "09:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "06:00",
       "arr": "09:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "385 ج",
       "note": "من مدينة الرحاب إلى ميامى"
      },
      {
       "dep": "06:25",
       "arr": "09:55",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من السادس من اكتوبر إلى محرم بك"
      },
      {
       "dep": "06:25",
       "arr": "09:55",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من السادس من اكتوبر إلى الكيلو 21"
      },
      {
       "dep": "06:30",
       "arr": "10:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "06:30",
       "arr": "10:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من عبد المنعم رياض إلى ميامى"
      },
      {
       "dep": "06:30",
       "arr": "10:00",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من الجيزة إلى محرم بك"
      },
      {
       "dep": "06:30",
       "arr": "10:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "06:30",
       "arr": "10:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "385 ج",
       "note": "من التجمع الخامس إلى ميامى"
      },
      {
       "dep": "06:30",
       "arr": "10:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "410 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "06:30",
       "arr": "10:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "425 ج",
       "note": "من مدينتي إلى ميامى"
      },
      {
       "dep": "06:45",
       "arr": "10:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "07:00",
       "arr": "10:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "07:00",
       "arr": "10:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "385 ج",
       "note": "من مدينة الرحاب إلى ميامى"
      },
      {
       "dep": "07:01",
       "arr": "10:31",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من ستودا إلى محرم بك"
      },
      {
       "dep": "07:01",
       "arr": "10:31",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من ستودا إلى الكيلو 21"
      },
      {
       "dep": "07:15",
       "arr": "10:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "07:15",
       "arr": "10:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "07:30",
       "arr": "11:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "07:30",
       "arr": "11:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "385 ج",
       "note": "من التجمع الخامس إلى ميامى"
      },
      {
       "dep": "07:45",
       "arr": "11:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من محطة مدينه نصر إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "07:45",
       "arr": "11:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "07:45",
       "arr": "11:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "285 ج",
       "note": "من السادس من اكتوبر إلى ميامى"
      },
      {
       "dep": "07:46",
       "arr": "11:16",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محطة مدينه نصر إلى محرم بك"
      },
      {
       "dep": "07:46",
       "arr": "11:16",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محطة مدينه نصر إلى الكيلو 21"
      },
      {
       "dep": "08:00",
       "arr": "11:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "355 ج",
       "note": "من مكتب نادي السكة إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "08:00",
       "arr": "11:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "370 ج",
       "note": "من مكتب نادي السكة إلى ميامى"
      },
      {
       "dep": "08:15",
       "arr": "11:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "08:26",
       "arr": "11:56",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من السادس من اكتوبر إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "08:30",
       "arr": "12:00",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "340 ج",
       "note": "من عبد المنعم رياض إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "08:30",
       "arr": "12:00",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "355 ج",
       "note": "من عبد المنعم رياض إلى ميامى"
      },
      {
       "dep": "08:31",
       "arr": "12:01",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى محرم بك"
      },
      {
       "dep": "08:31",
       "arr": "12:01",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى الكيلو 21"
      },
      {
       "dep": "09:00",
       "arr": "12:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محطة مدينه نصر إلى محرم بك"
      },
      {
       "dep": "09:00",
       "arr": "12:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محطة مدينه نصر إلى الكيلو 21"
      },
      {
       "dep": "09:45",
       "arr": "13:15",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من عبد المنعم رياض إلى محرم بك"
      },
      {
       "dep": "09:45",
       "arr": "13:15",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من عبد المنعم رياض إلى الكيلو 21"
      },
      {
       "dep": "09:50",
       "arr": "13:20",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "10:00",
       "arr": "13:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "10:20",
       "arr": "13:50",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "10:30",
       "arr": "14:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "10:45",
       "arr": "14:15",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من السادس من اكتوبر إلى محرم بك"
      },
      {
       "dep": "10:45",
       "arr": "14:15",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من السادس من اكتوبر إلى الكيلو 21"
      },
      {
       "dep": "10:50",
       "arr": "14:20",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من محطة مدينه نصر إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "11:00",
       "arr": "14:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "11:00",
       "arr": "14:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من التجمع الخامس إلى محرم بك"
      },
      {
       "dep": "11:00",
       "arr": "14:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من التجمع الخامس إلى الكيلو 21"
      },
      {
       "dep": "11:00",
       "arr": "14:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "11:30",
       "arr": "15:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "11:30",
       "arr": "15:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "11:45",
       "arr": "15:15",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محطة مدينه نصر إلى محرم بك"
      },
      {
       "dep": "11:45",
       "arr": "15:15",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محطة مدينه نصر إلى الكيلو 21"
      },
      {
       "dep": "11:45",
       "arr": "15:15",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "365 ج",
       "note": "من مكتب نادي السكة إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "11:45",
       "arr": "15:15",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "380 ج",
       "note": "من مكتب نادي السكة إلى ميامى"
      },
      {
       "dep": "12:00",
       "arr": "15:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "12:00",
       "arr": "15:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "12:15",
       "arr": "15:45",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "12:15",
       "arr": "15:45",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "365 ج",
       "note": "من عبد المنعم رياض إلى ميامى"
      },
      {
       "dep": "12:30",
       "arr": "16:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من عبد المنعم رياض إلى محرم بك"
      },
      {
       "dep": "12:30",
       "arr": "16:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من عبد المنعم رياض إلى الكيلو 21"
      },
      {
       "dep": "12:30",
       "arr": "16:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "13:30",
       "arr": "17:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "14:00",
       "arr": "17:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من رمسيس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "14:00",
       "arr": "17:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من رمسيس إلى ميامى"
      },
      {
       "dep": "14:00",
       "arr": "17:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "14:15",
       "arr": "17:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "14:15",
       "arr": "17:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من عبد المنعم رياض إلى ميامى"
      },
      {
       "dep": "14:30",
       "arr": "18:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "14:30",
       "arr": "18:00",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من التجمع الخامس إلى محرم بك"
      },
      {
       "dep": "14:30",
       "arr": "18:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "15:00",
       "arr": "18:30",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محطة مدينه نصر إلى محرم بك"
      },
      {
       "dep": "15:00",
       "arr": "18:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "15:30",
       "arr": "19:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "15:45",
       "arr": "19:15",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من الجيزة إلى محرم بك"
      },
      {
       "dep": "16:30",
       "arr": "20:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "16:45",
       "arr": "20:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:00",
       "arr": "20:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من مكتب نادي السكة إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:00",
       "arr": "20:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "380 ج",
       "note": "من مكتب نادي السكة إلى ميامى"
      },
      {
       "dep": "17:00",
       "arr": "20:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:00",
       "arr": "20:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:05",
       "arr": "20:35",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من ستودا إلى محرم بك"
      },
      {
       "dep": "17:15",
       "arr": "20:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:26",
       "arr": "20:56",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من السادس من اكتوبر إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:30",
       "arr": "21:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:30",
       "arr": "21:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من عبد المنعم رياض إلى ميامى"
      },
      {
       "dep": "17:30",
       "arr": "21:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:30",
       "arr": "21:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:30",
       "arr": "21:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:45",
       "arr": "21:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من محطة مدينه نصر إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:45",
       "arr": "21:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "17:45",
       "arr": "21:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "285 ج",
       "note": "من السادس من اكتوبر إلى ميامى"
      },
      {
       "dep": "17:50",
       "arr": "21:20",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محطة مدينه نصر إلى محرم بك"
      },
      {
       "dep": "18:00",
       "arr": "21:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "18:00",
       "arr": "21:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "18:15",
       "arr": "21:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "18:30",
       "arr": "22:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "18:30",
       "arr": "22:00",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "355 ج",
       "note": "من مكتب نادي السكة إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "18:30",
       "arr": "22:00",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "370 ج",
       "note": "من مكتب نادي السكة إلى ميامى"
      },
      {
       "dep": "18:30",
       "arr": "22:00",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "360 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "18:35",
       "arr": "22:05",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى محرم بك"
      },
      {
       "dep": "18:45",
       "arr": "22:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "19:00",
       "arr": "22:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "340 ج",
       "note": "من عبد المنعم رياض إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "19:00",
       "arr": "22:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "355 ج",
       "note": "من عبد المنعم رياض إلى ميامى"
      },
      {
       "dep": "19:00",
       "arr": "22:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "360 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "19:30",
       "arr": "23:00",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "340 ج",
       "note": "من محطة مدينه نصر إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "19:30",
       "arr": "23:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "19:30",
       "arr": "23:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "385 ج",
       "note": "من مدينة الرحاب إلى ميامى"
      },
      {
       "dep": "20:00",
       "arr": "23:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "20:00",
       "arr": "23:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من التجمع الخامس إلى محرم بك"
      },
      {
       "dep": "20:00",
       "arr": "23:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من التجمع الخامس إلى الكيلو 21"
      },
      {
       "dep": "20:00",
       "arr": "23:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "385 ج",
       "note": "من التجمع الخامس إلى ميامى"
      },
      {
       "dep": "20:30",
       "arr": "00:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من محطة مدينه نصر إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "20:30",
       "arr": "00:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من محطة مدينه نصر إلى ميامى"
      },
      {
       "dep": "20:30",
       "arr": "00:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "410 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "20:30",
       "arr": "00:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "425 ج",
       "note": "من مدينتي إلى ميامى"
      },
      {
       "dep": "20:45",
       "arr": "00:15",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محطة مدينه نصر إلى محرم بك"
      },
      {
       "dep": "20:45",
       "arr": "00:15",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محطة مدينه نصر إلى الكيلو 21"
      },
      {
       "dep": "21:00",
       "arr": "00:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "21:00",
       "arr": "00:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "385 ج",
       "note": "من مدينة الرحاب إلى ميامى"
      },
      {
       "dep": "21:30",
       "arr": "01:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من عبد المنعم رياض إلى محرم بك"
      },
      {
       "dep": "21:30",
       "arr": "01:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من عبد المنعم رياض إلى الكيلو 21"
      },
      {
       "dep": "21:30",
       "arr": "01:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "21:30",
       "arr": "01:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "385 ج",
       "note": "من التجمع الخامس إلى ميامى"
      },
      {
       "dep": "21:30",
       "arr": "01:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من رمسيس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "21:30",
       "arr": "01:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من رمسيس إلى ميامى"
      },
      {
       "dep": "21:30",
       "arr": "01:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "410 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "21:30",
       "arr": "01:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "425 ج",
       "note": "من مدينتي إلى ميامى"
      },
      {
       "dep": "22:00",
       "arr": "01:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "22:00",
       "arr": "01:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من عبد المنعم رياض إلى ميامى"
      },
      {
       "dep": "22:00",
       "arr": "01:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "22:00",
       "arr": "01:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "385 ج",
       "note": "من مدينة الرحاب إلى ميامى"
      },
      {
       "dep": "22:30",
       "arr": "02:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "22:30",
       "arr": "02:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "385 ج",
       "note": "من التجمع الخامس إلى ميامى"
      },
      {
       "dep": "22:30",
       "arr": "02:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من رمسيس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "22:30",
       "arr": "02:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من رمسيس إلى ميامى"
      },
      {
       "dep": "22:30",
       "arr": "02:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مدينتي إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "23:00",
       "arr": "02:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "23:00",
       "arr": "02:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من عبد المنعم رياض إلى ميامى"
      },
      {
       "dep": "23:00",
       "arr": "02:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من مدينة الرحاب إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "23:30",
       "arr": "03:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من التجمع الخامس إلى سيدي جابر _ سموحة"
      },
      {
       "dep": "23:41",
       "arr": "03:11",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "300 ج",
       "note": "من السادس من اكتوبر إلى سيدي جابر _ سموحة"
      }
     ]
    },
    {
     "id": "superjet-official",
     "companyId": "superjet",
     "mode": "bus",
     "label": "رحلات سوبر جيت (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من موقع سوبر جيت الرسمي. المواعيد ممكن تتغير.",
     "source": [
      "s-superjet-operator"
     ],
     "groups": [
      {
       "id": "s1",
       "label": "5 نجوم"
      },
      {
       "id": "s2",
       "label": "رويال ستارز"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "07:00",
       "arr": "09:45",
       "dur": "2س 45د",
       "type": "5 نجوم",
       "price": "323.68 ج",
       "note": "من موقف الترجمان إلى محرم بك",
       "group": "s1"
      },
      {
       "dep": "07:15",
       "arr": "09:45",
       "dur": "2س 30د",
       "type": "5 نجوم",
       "price": "323.68 ج",
       "note": "من عبد المنعم رياض إلى محرم بك",
       "group": "s1"
      },
      {
       "dep": "07:30",
       "arr": "09:45",
       "dur": "2س 15د",
       "type": "5 نجوم",
       "price": "323.68 ج",
       "note": "من مراد إلى محرم بك",
       "group": "s1"
      },
      {
       "dep": "08:00",
       "arr": "11:30",
       "dur": "3س 30د",
       "type": "رويال ستارز",
       "price": "431.57 ج",
       "note": "من الطريق الدائري (القاهرة) إلى محرم بك",
       "group": "s2"
      },
      {
       "dep": "09:00",
       "arr": "11:30",
       "dur": "2س 30د",
       "type": "رويال ستارز",
       "price": "431.57 ج",
       "note": "من موقف الترجمان إلى محرم بك",
       "group": "s2"
      },
      {
       "dep": "09:00",
       "arr": "12:30",
       "dur": "3س 30د",
       "type": "5 نجوم",
       "price": "323.68 ج",
       "note": "من الطريق الدائري (القاهرة) إلى محرم بك",
       "group": "s1"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-assiut",
   "from": "القاهرة",
   "to": "أسيوط",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      }
     ],
     "classes": [
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 160
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 90
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 250
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 210
        },
        {
         "cls": "أولى مكيفة",
         "egp": 290
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "00:05",
       "arr": "05:30",
       "dur": "5س 25د",
       "type": "ثالثة مكيفة",
       "no": "1010",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "00:50",
       "arr": "06:55",
       "dur": "6س 05د",
       "type": "ثالثة مكيفة",
       "no": "3006",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "01:30",
       "arr": "07:25",
       "dur": "5س 55د",
       "type": "ثالثة مكيفة",
       "no": "3502",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "05:20",
       "arr": "12:30",
       "dur": "7س 10د",
       "type": "ثالثة تهوية",
       "no": "974",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "06:00",
       "arr": "11:20",
       "dur": "5س 20د",
       "type": "ثالثة تهوية",
       "no": "1006",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "06:30",
       "arr": "11:35",
       "dur": "5س 05د",
       "type": "خاص",
       "no": "930",
       "group": "special",
       "price": "ثانية مكيفة 250"
      },
      {
       "dep": "06:45",
       "arr": "12:55",
       "dur": "6س 10د",
       "type": "ثالثة مكيفة",
       "no": "978",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "07:25",
       "arr": "12:15",
       "dur": "4س 50د",
       "type": "خاص",
       "no": "926",
       "group": "special",
       "price": "ثانية مكيفة 250"
      },
      {
       "dep": "08:00",
       "arr": "13:10",
       "dur": "5س 10د",
       "type": "خاص",
       "no": "980",
       "group": "special",
       "price": "ثانية مكيفة 210"
      },
      {
       "dep": "08:40",
       "arr": "14:10",
       "dur": "5س 30د",
       "type": "ثالثة مكيفة",
       "no": "3008",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "09:00",
       "arr": "16:25",
       "dur": "7س 25د",
       "type": "ثالثة تهوية",
       "no": "80",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "09:30",
       "arr": "14:40",
       "dur": "5س 10د",
       "type": "ثالثة مكيفة",
       "no": "1004",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "10:00",
       "arr": "14:55",
       "dur": "4س 55د",
       "type": "خاص",
       "no": "2010",
       "group": "special",
       "price": "ثانية مكيفة 210"
      },
      {
       "dep": "10:35",
       "arr": "16:50",
       "dur": "6س 15د",
       "type": "ثالثة تهوية",
       "no": "158",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "12:00",
       "arr": "17:15",
       "dur": "5س 15د",
       "type": "خاص",
       "no": "982",
       "group": "special",
       "price": "أولى مكيفة 290"
      },
      {
       "dep": "12:15",
       "arr": "18:50",
       "dur": "6س 35د",
       "type": "ثالثة مكيفة",
       "no": "160",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "13:00",
       "arr": "18:35",
       "dur": "5س 35د",
       "type": "خاص",
       "no": "998",
       "group": "special",
       "price": "أولى مكيفة 290"
      },
      {
       "dep": "13:30",
       "arr": "19:45",
       "dur": "6س 15د",
       "type": "ثالثة مكيفة",
       "no": "186",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "14:15",
       "arr": "21:35",
       "dur": "7س 20د",
       "type": "ثالثة تهوية",
       "no": "162",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "16:20",
       "arr": "23:25",
       "dur": "7س 05د",
       "type": "ثالثة تهوية",
       "no": "972",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "17:30",
       "arr": "22:30",
       "dur": "5س 00د",
       "type": "ثالثة مكيفة",
       "no": "2012",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "17:45",
       "arr": "23:55",
       "dur": "6س 10د",
       "type": "ثالثة مكيفة",
       "no": "872",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "18:00",
       "arr": "00:30",
       "dur": "6س 30د",
       "type": "ثالثة تهوية",
       "no": "188",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "18:50",
       "arr": "00:15",
       "dur": "5س 25د",
       "type": "ثالثة تهوية",
       "no": "1014",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "19:10",
       "arr": "00:05",
       "dur": "4س 55د",
       "type": "ثالثة مكيفة",
       "no": "988",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "20:20",
       "arr": "02:30",
       "dur": "6س 10د",
       "type": "ثالثة مكيفة",
       "no": "1012",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "22:00",
       "arr": "03:10",
       "dur": "5س 10د",
       "type": "ثالثة مكيفة",
       "no": "890",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "22:10",
       "arr": "04:00",
       "dur": "5س 50د",
       "type": "ثالثة تهوية",
       "no": "90",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "23:15",
       "arr": "04:25",
       "dur": "5س 10د",
       "type": "ثالثة تهوية",
       "no": "1008",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "23:25",
       "arr": "04:45",
       "dur": "5س 20د",
       "type": "خاص",
       "no": "996",
       "group": "special",
       "price": "ثانية مكيفة 210"
      }
     ]
    },
    {
     "id": "gobus-official",
     "companyId": "gobus",
     "mode": "bus",
     "label": "جو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص الرسمي. وقت الوصول تقريبي زي ما هو مكتوب في الموقع.",
     "source": [
      "s-gobus-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      },
      {
       "id": "mini",
       "label": "جو ميني"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "00:15",
       "arr": "06:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من رمسيس إلى اسيوط الهلالي"
      },
      {
       "dep": "00:30",
       "arr": "06:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من القللى إلى اسيوط الهلالي"
      },
      {
       "dep": "00:45",
       "arr": "06:45",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "01:15",
       "arr": "07:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من رمسيس إلى اسيوط الهلالي"
      },
      {
       "dep": "01:15",
       "arr": "07:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "01:30",
       "arr": "07:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من القللى إلى اسيوط الهلالي"
      },
      {
       "dep": "01:45",
       "arr": "07:45",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "01:45",
       "arr": "07:45",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من الجيزة إلى اسيوط المعلمين"
      },
      {
       "dep": "02:15",
       "arr": "08:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "02:30",
       "arr": "08:30",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من عبد المنعم رياض إلى اسيوط المعلمين"
      },
      {
       "dep": "02:30",
       "arr": "08:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من رمسيس إلى اسيوط الهلالي"
      },
      {
       "dep": "02:45",
       "arr": "08:45",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من القللى إلى اسيوط الهلالي"
      },
      {
       "dep": "03:00",
       "arr": "09:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "03:15",
       "arr": "09:15",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من محطة مدينه نصر إلى اسيوط المعلمين"
      },
      {
       "dep": "03:30",
       "arr": "09:30",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من محطة مدينه نصر إلى اسيوط المعلمين"
      },
      {
       "dep": "03:30",
       "arr": "09:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "04:00",
       "arr": "10:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من رمسيس إلى اسيوط الهلالي"
      },
      {
       "dep": "04:15",
       "arr": "10:15",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من عبد المنعم رياض إلى اسيوط المعلمين"
      },
      {
       "dep": "04:15",
       "arr": "10:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من القللى إلى اسيوط الهلالي"
      },
      {
       "dep": "04:30",
       "arr": "10:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "05:00",
       "arr": "11:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "05:15",
       "arr": "11:15",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من السادس من اكتوبر إلى اسيوط المعلمين"
      },
      {
       "dep": "06:15",
       "arr": "12:15",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من الجيزة إلى اسيوط المعلمين"
      },
      {
       "dep": "06:45",
       "arr": "12:45",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من عبد المنعم رياض إلى اسيوط المعلمين"
      },
      {
       "dep": "07:00",
       "arr": "13:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من الجيزة إلى اسيوط الهلالي"
      },
      {
       "dep": "07:30",
       "arr": "13:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "07:30",
       "arr": "13:30",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من محطة مدينه نصر إلى اسيوط المعلمين"
      },
      {
       "dep": "08:00",
       "arr": "14:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "09:00",
       "arr": "15:00",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من رمسيس إلى اسيوط الهلالي"
      },
      {
       "dep": "09:15",
       "arr": "15:15",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من القللى إلى اسيوط الهلالي"
      },
      {
       "dep": "09:30",
       "arr": "15:30",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "10:00",
       "arr": "16:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من رمسيس إلى اسيوط الهلالي"
      },
      {
       "dep": "10:00",
       "arr": "16:00",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "10:15",
       "arr": "16:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من القللى إلى اسيوط الهلالي"
      },
      {
       "dep": "10:30",
       "arr": "16:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "10:40",
       "arr": "16:40",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من الجيزة إلى اسيوط المعلمين"
      },
      {
       "dep": "11:00",
       "arr": "17:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "11:10",
       "arr": "17:10",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من عبد المنعم رياض إلى اسيوط المعلمين"
      },
      {
       "dep": "11:40",
       "arr": "17:40",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من محطة مدينه نصر إلى اسيوط المعلمين"
      },
      {
       "dep": "12:15",
       "arr": "18:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من الجيزة إلى اسيوط الهلالي"
      },
      {
       "dep": "12:45",
       "arr": "18:45",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "13:15",
       "arr": "19:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "13:30",
       "arr": "19:30",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من محطة مدينه نصر إلى اسيوط المعلمين"
      },
      {
       "dep": "13:35",
       "arr": "19:35",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من السادس من اكتوبر إلى اسيوط المعلمين"
      },
      {
       "dep": "14:00",
       "arr": "20:00",
       "dur": "6س",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "600 ج",
       "note": "من الجيزة إلى اسيوط المعلمين"
      },
      {
       "dep": "14:15",
       "arr": "20:15",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من عبد المنعم رياض إلى اسيوط المعلمين"
      },
      {
       "dep": "14:45",
       "arr": "20:45",
       "dur": "6س",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "600 ج",
       "note": "من عبد المنعم رياض إلى اسيوط المعلمين"
      },
      {
       "dep": "14:45",
       "arr": "20:45",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من القللى إلى اسيوط الهلالي"
      },
      {
       "dep": "15:00",
       "arr": "21:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "15:15",
       "arr": "21:15",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من السادس من اكتوبر إلى اسيوط المعلمين"
      },
      {
       "dep": "15:30",
       "arr": "21:30",
       "dur": "6س",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "600 ج",
       "note": "من محطة مدينه نصر إلى اسيوط المعلمين"
      },
      {
       "dep": "15:30",
       "arr": "21:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "16:30",
       "arr": "22:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من رمسيس إلى اسيوط الهلالي"
      },
      {
       "dep": "16:45",
       "arr": "22:45",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من الجيزة إلى اسيوط المعلمين"
      },
      {
       "dep": "16:45",
       "arr": "22:45",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من القللى إلى اسيوط الهلالي"
      },
      {
       "dep": "17:00",
       "arr": "23:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "17:30",
       "arr": "23:30",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من عبد المنعم رياض إلى اسيوط المعلمين"
      },
      {
       "dep": "17:30",
       "arr": "23:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "18:00",
       "arr": "00:00",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من عبد المنعم رياض إلى اسيوط المعلمين"
      },
      {
       "dep": "18:15",
       "arr": "00:15",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من محطة مدينه نصر إلى اسيوط المعلمين"
      },
      {
       "dep": "18:45",
       "arr": "00:45",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من محطة مدينه نصر إلى اسيوط المعلمين"
      },
      {
       "dep": "19:15",
       "arr": "01:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من رمسيس إلى اسيوط الهلالي"
      },
      {
       "dep": "19:15",
       "arr": "01:15",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من جسر السويس إلى اسيوط المعلمين"
      },
      {
       "dep": "19:30",
       "arr": "01:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من القللى إلى اسيوط الهلالي"
      },
      {
       "dep": "19:45",
       "arr": "01:45",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "20:15",
       "arr": "02:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "21:15",
       "arr": "03:15",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من الجيزة إلى اسيوط الهلالي"
      },
      {
       "dep": "21:45",
       "arr": "03:45",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "22:00",
       "arr": "04:00",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من محطة مدينه نصر إلى اسيوط المعلمين"
      },
      {
       "dep": "22:00",
       "arr": "04:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من القللى إلى اسيوط الهلالي"
      },
      {
       "dep": "22:15",
       "arr": "04:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من عبد المنعم رياض إلى اسيوط الهلالي"
      },
      {
       "dep": "22:15",
       "arr": "04:15",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "22:45",
       "arr": "04:45",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من عبد المنعم رياض إلى اسيوط المعلمين"
      },
      {
       "dep": "22:45",
       "arr": "04:45",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من مكتب نادي السكة إلى اسيوط الهلالي"
      },
      {
       "dep": "23:45",
       "arr": "05:45",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من السادس من اكتوبر إلى اسيوط المعلمين"
      }
     ]
    },
    {
     "id": "bluebus-official",
     "companyId": "bluebus",
     "mode": "bus",
     "label": "بلو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من موقع بلو باص الرسمي.",
     "source": [
      "s-bluebus-site"
     ],
     "groups": [
      {
       "id": "c5",
       "label": "Comfort Class"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "19:00",
       "arr": "01:15 (اليوم التالي)",
       "dur": "6س 15د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "439 ج",
       "note": "من رمسيس الجديدة إلى أسيوط (المعلمين)"
      },
      {
       "dep": "19:30",
       "arr": "01:15 (اليوم التالي)",
       "dur": "5س 45د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "439 ج",
       "note": "من نادي السكة إلى أسيوط (المعلمين)"
      }
     ]
    },
    {
     "id": "otobeesy-official",
     "companyId": "otobeesy",
     "mode": "bus",
     "label": "أتوبيسي (من الموقع الرسمي)",
     "note": "الرحلات والأسعار من موقع أتوبيسي الرسمي.",
     "source": [
      "s-otobeesy-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "00:00",
       "arr": "06:00",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مجمع رمسيس إلى اسيوط (الموقف)"
      },
      {
       "dep": "00:20",
       "arr": "06:20",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من أحمد حلمي إلى اسيوط (الموقف)"
      },
      {
       "dep": "00:35",
       "arr": "06:35",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من القللى إلى اسيوط (الموقف)"
      },
      {
       "dep": "01:05",
       "arr": "07:05",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مدينة نصر إلى اسيوط (الموقف)"
      },
      {
       "dep": "01:20",
       "arr": "07:20",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من صقر قريش إلى اسيوط (الموقف)"
      },
      {
       "dep": "01:30",
       "arr": "07:30",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مجمع رمسيس إلى اسيوط (الموقف)"
      },
      {
       "dep": "01:50",
       "arr": "07:50",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من أحمد حلمي إلى اسيوط (الموقف)"
      },
      {
       "dep": "02:05",
       "arr": "08:05",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من القللى إلى اسيوط (الموقف)"
      },
      {
       "dep": "02:35",
       "arr": "08:35",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مدينة نصر إلى اسيوط (الموقف)"
      },
      {
       "dep": "02:50",
       "arr": "08:50",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من صقر قريش إلى اسيوط (الموقف)"
      },
      {
       "dep": "10:00",
       "arr": "16:00",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مجمع رمسيس إلى اسيوط (الموقف)"
      },
      {
       "dep": "10:20",
       "arr": "16:20",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من أحمد حلمي إلى اسيوط (الموقف)"
      },
      {
       "dep": "10:35",
       "arr": "16:35",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من القللى إلى اسيوط (الموقف)"
      },
      {
       "dep": "11:05",
       "arr": "17:05",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مدينة نصر إلى اسيوط (الموقف)"
      },
      {
       "dep": "11:20",
       "arr": "17:20",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من صقر قريش إلى اسيوط (الموقف)"
      },
      {
       "dep": "12:30",
       "arr": "18:30",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مجمع رمسيس إلى اسيوط (الموقف)"
      },
      {
       "dep": "12:50",
       "arr": "18:50",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من أحمد حلمي إلى اسيوط (الموقف)"
      },
      {
       "dep": "13:05",
       "arr": "19:05",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من القللى إلى اسيوط (الموقف)"
      },
      {
       "dep": "13:35",
       "arr": "19:35",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مدينة نصر إلى اسيوط (الموقف)"
      },
      {
       "dep": "13:50",
       "arr": "19:50",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من صقر قريش إلى اسيوط (الموقف)"
      },
      {
       "dep": "14:30",
       "arr": "20:30",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مجمع رمسيس إلى اسيوط (الموقف)"
      },
      {
       "dep": "14:50",
       "arr": "20:50",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من أحمد حلمي إلى اسيوط (الموقف)"
      },
      {
       "dep": "15:05",
       "arr": "21:05",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من القللى إلى اسيوط (الموقف)"
      },
      {
       "dep": "15:35",
       "arr": "21:35",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مدينة نصر إلى اسيوط (الموقف)"
      },
      {
       "dep": "15:50",
       "arr": "21:50",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من صقر قريش إلى اسيوط (الموقف)"
      },
      {
       "dep": "17:30",
       "arr": "23:30",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من مجمع رمسيس إلى اسيوط (الموقف)"
      },
      {
       "dep": "17:50",
       "arr": "23:50",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من أحمد حلمي إلى اسيوط (الموقف)"
      },
      {
       "dep": "18:05",
       "arr": "00:05 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من القللى إلى اسيوط (الموقف)"
      },
      {
       "dep": "18:35",
       "arr": "00:35 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من مدينة نصر إلى اسيوط (الموقف)"
      },
      {
       "dep": "18:50",
       "arr": "00:50 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من صقر قريش إلى اسيوط (الموقف)"
      },
      {
       "dep": "20:30",
       "arr": "02:30 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مجمع رمسيس إلى اسيوط (الموقف)"
      },
      {
       "dep": "20:50",
       "arr": "02:50 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من أحمد حلمي إلى اسيوط (الموقف)"
      },
      {
       "dep": "21:05",
       "arr": "03:05 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من القللى إلى اسيوط (الموقف)"
      },
      {
       "dep": "21:35",
       "arr": "03:35 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مدينة نصر إلى اسيوط (الموقف)"
      },
      {
       "dep": "21:50",
       "arr": "03:50 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من صقر قريش إلى اسيوط (الموقف)"
      },
      {
       "dep": "22:30",
       "arr": "04:30 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مجمع رمسيس إلى اسيوط (الموقف)"
      },
      {
       "dep": "22:50",
       "arr": "04:50 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من أحمد حلمي إلى اسيوط (الموقف)"
      },
      {
       "dep": "23:05",
       "arr": "05:05 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من القللى إلى اسيوط (الموقف)"
      },
      {
       "dep": "23:35",
       "arr": "05:35 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من مدينة نصر إلى اسيوط (الموقف)"
      },
      {
       "dep": "23:50",
       "arr": "05:50 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من صقر قريش إلى اسيوط (الموقف)"
      }
     ]
    },
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "11:45",
       "price": "250 ج",
       "note": "من العتبة - اسيوط (المعلمين)"
      },
      {
       "dep": "12:00",
       "price": "250 ج",
       "note": "من رمسيس (المجمع الخدمي) - اسيوط (المعلمين)"
      },
      {
       "dep": "12:30",
       "price": "250 ج",
       "note": "من مدينة نصر - اسيوط (المعلمين)"
      },
      {
       "dep": "13:00",
       "price": "250 ج",
       "note": "من صقر قريش - اسيوط (المعلمين)"
      }
     ]
    },
    {
     "id": "superjet-official",
     "companyId": "superjet",
     "mode": "bus",
     "label": "رحلات سوبر جيت (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من موقع سوبر جيت الرسمي. المواعيد ممكن تتغير.",
     "source": [
      "s-superjet-operator"
     ],
     "groups": [
      {
       "id": "s1",
       "label": "5 نجوم"
      },
      {
       "id": "s2",
       "label": "رويال ستارز"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "11:30",
       "arr": "15:15",
       "dur": "3س 45د",
       "type": "5 نجوم",
       "price": "377.62 ج",
       "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)",
       "group": "s1"
      },
      {
       "dep": "13:30",
       "arr": "17:15",
       "dur": "3س 45د",
       "type": "5 نجوم",
       "price": "377.62 ج",
       "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)",
       "group": "s1"
      },
      {
       "dep": "15:15",
       "arr": "19:15",
       "dur": "4س",
       "type": "5 نجوم",
       "price": "377.62 ج",
       "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)",
       "group": "s1"
      },
      {
       "dep": "19:30",
       "arr": "23:15",
       "dur": "3س 45د",
       "type": "5 نجوم",
       "price": "377.62 ج",
       "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)",
       "group": "s1"
      },
      {
       "dep": "21:30",
       "arr": "01:15",
       "dur": "3س 45د",
       "type": "5 نجوم",
       "price": "377.62 ج",
       "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)",
       "group": "s1"
      },
      {
       "dep": "23:15",
       "arr": "04:15",
       "dur": "5س",
       "type": "5 نجوم",
       "price": "377.62 ج",
       "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)",
       "group": "s1"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-minya",
   "from": "القاهرة",
   "to": "المنيا",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      }
     ],
     "classes": [
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 140
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 170
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 225
        },
        {
         "cls": "أولى مكيفة",
         "egp": 230
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 75
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "00:05",
       "arr": "03:15",
       "dur": "3س 10د",
       "type": "ثالثة مكيفة",
       "no": "1010",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "00:50",
       "arr": "04:05",
       "dur": "3س 15د",
       "type": "ثالثة مكيفة",
       "no": "3006",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "01:10",
       "arr": "04:25",
       "dur": "3س 15د",
       "type": "خاص",
       "no": "934",
       "group": "special",
       "price": "ثانية مكيفة 170"
      },
      {
       "dep": "01:30",
       "arr": "05:14",
       "dur": "3س 44د",
       "type": "ثالثة مكيفة",
       "no": "3502",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "05:20",
       "arr": "10:05",
       "dur": "4س 45د",
       "type": "ثالثة تهوية",
       "no": "974",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "06:00",
       "arr": "09:20",
       "dur": "3س 20د",
       "type": "ثالثة تهوية",
       "no": "1006",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "06:30",
       "arr": "09:45",
       "dur": "3س 15د",
       "type": "خاص",
       "no": "930",
       "group": "special",
       "price": "ثانية مكيفة 225"
      },
      {
       "dep": "06:45",
       "arr": "10:45",
       "dur": "4س 00د",
       "type": "ثالثة مكيفة",
       "no": "978",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "07:15",
       "arr": "11:00",
       "dur": "3س 45د",
       "type": "خاص",
       "no": "936",
       "group": "special",
       "price": "أولى مكيفة 230 / ثانية مكيفة 170"
      },
      {
       "dep": "07:25",
       "arr": "10:30",
       "dur": "3س 05د",
       "type": "خاص",
       "no": "926",
       "group": "special",
       "price": "ثانية مكيفة 225"
      },
      {
       "dep": "08:00",
       "arr": "11:15",
       "dur": "3س 15د",
       "type": "خاص",
       "no": "980",
       "group": "special",
       "price": "ثانية مكيفة 170"
      },
      {
       "dep": "08:40",
       "arr": "12:05",
       "dur": "3س 25د",
       "type": "ثالثة مكيفة",
       "no": "3008",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "09:00",
       "arr": "13:55",
       "dur": "4س 55د",
       "type": "ثالثة تهوية",
       "no": "80",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "09:30",
       "arr": "12:50",
       "dur": "3س 20د",
       "type": "ثالثة مكيفة",
       "no": "1004",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "10:35",
       "arr": "14:25",
       "dur": "3س 50د",
       "type": "ثالثة تهوية",
       "no": "158",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "12:15",
       "arr": "16:15",
       "dur": "4س 00د",
       "type": "ثالثة مكيفة",
       "no": "160",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "13:30",
       "arr": "17:45",
       "dur": "4س 15د",
       "type": "ثالثة مكيفة",
       "no": "186",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "14:15",
       "arr": "18:50",
       "dur": "4س 35د",
       "type": "ثالثة تهوية",
       "no": "162",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "16:20",
       "arr": "21:00",
       "dur": "4س 40د",
       "type": "ثالثة تهوية",
       "no": "972",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "17:30",
       "arr": "20:40",
       "dur": "3س 10د",
       "type": "ثالثة مكيفة",
       "no": "2012",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "17:45",
       "arr": "21:25",
       "dur": "3س 40د",
       "type": "ثالثة مكيفة",
       "no": "872",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "18:00",
       "arr": "21:50",
       "dur": "3س 50د",
       "type": "ثالثة تهوية",
       "no": "188",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "18:50",
       "arr": "22:28",
       "dur": "3س 38د",
       "type": "ثالثة تهوية",
       "no": "1014",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "19:10",
       "arr": "22:20",
       "dur": "3س 10د",
       "type": "ثالثة مكيفة",
       "no": "988",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "20:20",
       "arr": "23:50",
       "dur": "3س 30د",
       "type": "ثالثة مكيفة",
       "no": "1012",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "21:00",
       "arr": "00:00",
       "dur": "3س 00د",
       "type": "خاص",
       "no": "2014",
       "group": "special",
       "price": "ثانية مكيفة 225"
      },
      {
       "dep": "22:00",
       "arr": "01:10",
       "dur": "3س 10د",
       "type": "ثالثة مكيفة",
       "no": "890",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "22:10",
       "arr": "01:45",
       "dur": "3س 35د",
       "type": "ثالثة تهوية",
       "no": "90",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "23:15",
       "arr": "02:25",
       "dur": "3س 10د",
       "type": "ثالثة تهوية",
       "no": "1008",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "23:25",
       "arr": "02:45",
       "dur": "3س 20د",
       "type": "خاص",
       "no": "996",
       "group": "special",
       "price": "أولى مكيفة 230 / ثانية مكيفة 170"
      }
     ]
    },
    {
     "id": "gobus-official",
     "companyId": "gobus",
     "mode": "bus",
     "label": "جو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص الرسمي. وقت الوصول تقريبي زي ما هو مكتوب في الموقع.",
     "source": [
      "s-gobus-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "04:00",
       "arr": "08:30",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "300 ج",
       "note": "من محطة مدينه نصر إلى المنيا"
      },
      {
       "dep": "04:30",
       "arr": "09:00",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "300 ج",
       "note": "من عبد المنعم رياض إلى المنيا"
      },
      {
       "dep": "05:15",
       "arr": "09:45",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "300 ج",
       "note": "من السادس من اكتوبر إلى المنيا"
      },
      {
       "dep": "11:30",
       "arr": "16:00",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "250 ج",
       "note": "من جسر السويس إلى المنيا"
      },
      {
       "dep": "12:05",
       "arr": "16:35",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "250 ج",
       "note": "من محطة مدينه نصر إلى المنيا"
      },
      {
       "dep": "12:50",
       "arr": "17:20",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "250 ج",
       "note": "من السادس من اكتوبر إلى المنيا"
      },
      {
       "dep": "13:35",
       "arr": "18:05",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "250 ج",
       "note": "من السادس من اكتوبر إلى المنيا"
      },
      {
       "dep": "16:00",
       "arr": "20:30",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "300 ج",
       "note": "من محطة مدينه نصر إلى المنيا"
      },
      {
       "dep": "16:30",
       "arr": "21:00",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "300 ج",
       "note": "من عبد المنعم رياض إلى المنيا"
      },
      {
       "dep": "17:15",
       "arr": "21:45",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "300 ج",
       "note": "من السادس من اكتوبر إلى المنيا"
      },
      {
       "dep": "21:00",
       "arr": "01:30",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "250 ج",
       "note": "من محطة مدينه نصر إلى المنيا"
      },
      {
       "dep": "21:30",
       "arr": "02:00",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "250 ج",
       "note": "من عبد المنعم رياض إلى المنيا"
      },
      {
       "dep": "22:15",
       "arr": "02:45",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "250 ج",
       "note": "من السادس من اكتوبر إلى المنيا"
      }
     ]
    },
    {
     "id": "superjet-official",
     "companyId": "superjet",
     "mode": "bus",
     "label": "رحلات سوبر جيت (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من موقع سوبر جيت الرسمي. المواعيد ممكن تتغير.",
     "source": [
      "s-superjet-operator"
     ],
     "groups": [
      {
       "id": "s1",
       "label": "5 نجوم"
      },
      {
       "id": "s2",
       "label": "رويال ستارز"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "09:00",
       "arr": "13:30",
       "dur": "4س 30د",
       "type": "5 نجوم",
       "price": "323.68 ج",
       "note": "من ميدان رمسيس إلى سمالوط",
       "group": "s1"
      },
      {
       "dep": "09:15",
       "arr": "13:30",
       "dur": "4س 15د",
       "type": "5 نجوم",
       "price": "323.68 ج",
       "note": "من عبد المنعم رياض إلى سمالوط",
       "group": "s1"
      },
      {
       "dep": "09:30",
       "arr": "13:30",
       "dur": "4س",
       "type": "5 نجوم",
       "price": "323.68 ج",
       "note": "من مراد إلى سمالوط",
       "group": "s1"
      },
      {
       "dep": "11:00",
       "arr": "15:30",
       "dur": "4س 30د",
       "type": "5 نجوم",
       "price": "323.68 ج",
       "note": "من ميدان رمسيس إلى سمالوط",
       "group": "s1"
      },
      {
       "dep": "11:15",
       "arr": "15:30",
       "dur": "4س 15د",
       "type": "5 نجوم",
       "price": "323.68 ج",
       "note": "من عبد المنعم رياض إلى سمالوط",
       "group": "s1"
      },
      {
       "dep": "11:30",
       "arr": "15:30",
       "dur": "4س",
       "type": "5 نجوم",
       "price": "323.68 ج",
       "note": "من مراد إلى سمالوط",
       "group": "s1"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-said",
   "from": "القاهرة",
   "to": "صعيد مصر",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      }
     ],
     "classes": [
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 50
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 100
        },
        {
         "cls": "أولى مكيفة",
         "egp": 110
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 110
        },
        {
         "cls": "PRI VIP",
         "egp": 150
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 15
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "00:05",
       "arr": "00:18",
       "dur": "0س 13د",
       "type": "ثالثة مكيفة",
       "no": "1010",
       "group": "ac",
       "price": "ثالثة مكيفة 50"
      },
      {
       "dep": "06:30",
       "arr": "06:43",
       "dur": "0س 13د",
       "type": "خاص",
       "no": "930",
       "group": "special",
       "price": "ثانية مكيفة 100"
      },
      {
       "dep": "06:45",
       "arr": "06:58",
       "dur": "0س 13د",
       "type": "ثالثة مكيفة",
       "no": "978",
       "group": "ac",
       "price": "ثالثة مكيفة 50"
      },
      {
       "dep": "09:00",
       "arr": "09:13",
       "dur": "0س 13د",
       "type": "ثالثة تهوية",
       "no": "80",
       "group": "vent",
       "price": "ثالثة تهوية 15"
      },
      {
       "dep": "09:30",
       "arr": "09:43",
       "dur": "0س 13د",
       "type": "ثالثة مكيفة",
       "no": "1004",
       "group": "ac",
       "price": "ثالثة مكيفة 50"
      },
      {
       "dep": "10:00",
       "arr": "10:13",
       "dur": "0س 13د",
       "type": "خاص",
       "no": "2010",
       "group": "special",
       "price": "أولى مكيفة 110 / ثانية مكيفة 110 / PRI VIP 150"
      },
      {
       "dep": "15:45",
       "arr": "15:58",
       "dur": "0س 13د",
       "type": "ثالثة تهوية",
       "no": "1110",
       "group": "vent",
       "price": "ثالثة تهوية 15"
      },
      {
       "dep": "22:10",
       "arr": "22:23",
       "dur": "0س 13د",
       "type": "ثالثة تهوية",
       "no": "90",
       "group": "vent",
       "price": "ثالثة تهوية 15"
      },
      {
       "dep": "23:25",
       "arr": "23:38",
       "dur": "0س 13د",
       "type": "خاص",
       "no": "996",
       "group": "special",
       "price": "أولى مكيفة 110 / ثانية مكيفة 110 / PRI VIP 150"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-benisuef",
   "from": "القاهرة",
   "to": "بني سويف",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      }
     ],
     "classes": [
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 90
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "أولى مكيفة",
         "egp": 150
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 120
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 125
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 50
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "00:05",
       "arr": "01:43",
       "dur": "1س 38د",
       "type": "ثالثة مكيفة",
       "no": "1010",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "00:50",
       "arr": "02:28",
       "dur": "1س 38د",
       "type": "ثالثة مكيفة",
       "no": "3006",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "01:10",
       "arr": "02:53",
       "dur": "1س 43د",
       "type": "خاص",
       "no": "934",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "01:30",
       "arr": "03:22",
       "dur": "1س 52د",
       "type": "ثالثة مكيفة",
       "no": "3502",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "05:20",
       "arr": "07:54",
       "dur": "2س 34د",
       "type": "ثالثة تهوية",
       "no": "974",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "06:00",
       "arr": "07:45",
       "dur": "1س 45د",
       "type": "ثالثة تهوية",
       "no": "1006",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "06:30",
       "arr": "08:13",
       "dur": "1س 43د",
       "type": "خاص",
       "no": "930",
       "group": "special",
       "price": "ثانية مكيفة 125"
      },
      {
       "dep": "06:45",
       "arr": "08:34",
       "dur": "1س 49د",
       "type": "ثالثة مكيفة",
       "no": "978",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "07:15",
       "arr": "09:20",
       "dur": "2س 05د",
       "type": "خاص",
       "no": "936",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "08:40",
       "arr": "10:25",
       "dur": "1س 45د",
       "type": "ثالثة مكيفة",
       "no": "3008",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "09:00",
       "arr": "11:07",
       "dur": "2س 07د",
       "type": "ثالثة تهوية",
       "no": "80",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "09:30",
       "arr": "11:13",
       "dur": "1س 43د",
       "type": "ثالثة مكيفة",
       "no": "1004",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "10:35",
       "arr": "12:30",
       "dur": "1س 55د",
       "type": "ثالثة تهوية",
       "no": "158",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "12:00",
       "arr": "13:50",
       "dur": "1س 50د",
       "type": "خاص",
       "no": "982",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "12:15",
       "arr": "14:10",
       "dur": "1س 55د",
       "type": "ثالثة مكيفة",
       "no": "160",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "13:00",
       "arr": "14:51",
       "dur": "1س 51د",
       "type": "خاص",
       "no": "998",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "13:30",
       "arr": "15:54",
       "dur": "2س 24د",
       "type": "ثالثة مكيفة",
       "no": "186",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "14:15",
       "arr": "16:41",
       "dur": "2س 26د",
       "type": "ثالثة تهوية",
       "no": "162",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "16:00",
       "arr": "17:59",
       "dur": "1س 59د",
       "type": "خاص",
       "no": "990",
       "group": "special",
       "price": "ثانية مكيفة 120"
      },
      {
       "dep": "16:20",
       "arr": "18:30",
       "dur": "2س 10د",
       "type": "ثالثة تهوية",
       "no": "972",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "17:45",
       "arr": "19:34",
       "dur": "1س 49د",
       "type": "ثالثة مكيفة",
       "no": "872",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "18:00",
       "arr": "20:00",
       "dur": "2س 00د",
       "type": "ثالثة تهوية",
       "no": "188",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "18:50",
       "arr": "20:28",
       "dur": "1س 38د",
       "type": "ثالثة تهوية",
       "no": "1014",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "19:10",
       "arr": "20:48",
       "dur": "1س 38د",
       "type": "ثالثة مكيفة",
       "no": "988",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "20:20",
       "arr": "22:06",
       "dur": "1س 46د",
       "type": "ثالثة مكيفة",
       "no": "1012",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "22:00",
       "arr": "23:38",
       "dur": "1س 38د",
       "type": "ثالثة مكيفة",
       "no": "890",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "22:10",
       "arr": "00:01",
       "dur": "1س 51د",
       "type": "ثالثة تهوية",
       "no": "90",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "23:15",
       "arr": "00:53",
       "dur": "1س 38د",
       "type": "ثالثة تهوية",
       "no": "1008",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "23:25",
       "arr": "01:07",
       "dur": "1س 42د",
       "type": "خاص",
       "no": "996",
       "group": "special",
       "price": "ثانية مكيفة 120"
      }
     ]
    }
   ]
  },
  {
   "id": "benisuef-cairo",
   "from": "بني سويف",
   "to": "القاهرة",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      }
     ],
     "classes": [
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 50
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 90
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "أولى مكيفة",
         "egp": 150
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 120
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 125
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "00:48",
       "arr": "02:35",
       "dur": "1س 47د",
       "type": "ثالثة تهوية",
       "no": "1007",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "01:24",
       "arr": "03:10",
       "dur": "1س 46د",
       "type": "ثالثة مكيفة",
       "no": "2013",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "02:08",
       "arr": "04:00",
       "dur": "1س 52د",
       "type": "ثالثة تهوية",
       "no": "1013",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "03:19",
       "arr": "05:05",
       "dur": "1س 46د",
       "type": "خاص",
       "no": "977",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "03:32",
       "arr": "05:25",
       "dur": "1س 53د",
       "type": "خاص",
       "no": "999",
       "group": "special",
       "price": "ثانية مكيفة 120"
      },
      {
       "dep": "06:24",
       "arr": "08:10",
       "dur": "1س 46د",
       "type": "ثالثة مكيفة",
       "no": "1009",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "06:52",
       "arr": "09:15",
       "dur": "2س 23د",
       "type": "ثالثة تهوية",
       "no": "973",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "07:30",
       "arr": "09:25",
       "dur": "1س 55د",
       "type": "ثالثة مكيفة",
       "no": "871",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "08:56",
       "arr": "10:55",
       "dur": "1س 59د",
       "type": "ثالثة تهوية",
       "no": "187",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "09:53",
       "arr": "11:40",
       "dur": "1س 47د",
       "type": "خاص",
       "no": "989",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "10:49",
       "arr": "13:30",
       "dur": "2س 41د",
       "type": "ثالثة تهوية",
       "no": "165",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "11:20",
       "arr": "13:40",
       "dur": "2س 20د",
       "type": "خاص",
       "no": "971",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "11:34",
       "arr": "13:20",
       "dur": "1س 46د",
       "type": "ثالثة مكيفة",
       "no": "1011",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "12:47",
       "arr": "14:55",
       "dur": "2س 08د",
       "type": "ثالثة تهوية",
       "no": "91",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "13:53",
       "arr": "15:40",
       "dur": "1س 47د",
       "type": "خاص",
       "no": "987",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "14:37",
       "arr": "17:15",
       "dur": "2س 38د",
       "type": "ثالثة تهوية",
       "no": "833",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "14:59",
       "arr": "16:45",
       "dur": "1س 46د",
       "type": "ثالثة مكيفة",
       "no": "3025",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "15:35",
       "arr": "17:35",
       "dur": "2س 00د",
       "type": "خاص",
       "no": "937",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "15:53",
       "arr": "17:45",
       "dur": "1س 52د",
       "type": "ثالثة مكيفة",
       "no": "891",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "16:09",
       "arr": "18:30",
       "dur": "2س 21د",
       "type": "ثالثة مكيفة",
       "no": "159",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "16:19",
       "arr": "18:05",
       "dur": "1س 46د",
       "type": "خاص",
       "no": "2011",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "16:35",
       "arr": "18:40",
       "dur": "2س 05د",
       "type": "ثالثة مكيفة",
       "no": "3503",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "17:54",
       "arr": "19:40",
       "dur": "1س 46د",
       "type": "خاص",
       "no": "981",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "18:46",
       "arr": "21:05",
       "dur": "2س 19د",
       "type": "ثالثة تهوية",
       "no": "975",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "18:58",
       "arr": "21:20",
       "dur": "2س 22د",
       "type": "ثالثة مكيفة",
       "no": "81",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "19:30",
       "arr": "21:30",
       "dur": "2س 00د",
       "type": "ثالثة مكيفة",
       "no": "979",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "19:49",
       "arr": "21:46",
       "dur": "1س 57د",
       "type": "خاص",
       "no": "983",
       "group": "special",
       "price": "أولى مكيفة 150 / ثانية مكيفة 120"
      },
      {
       "dep": "20:08",
       "arr": "21:55",
       "dur": "1س 47د",
       "type": "خاص",
       "no": "929",
       "group": "special",
       "price": "ثانية مكيفة 125"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-mansoura",
   "from": "القاهرة",
   "to": "المنصورة",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      }
     ],
     "classes": [
      {
       "name": "ثالثة مكيفة بحري",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 50
        },
        {
         "cls": "ثالثة مكيفة",
         "egp": 70
        },
        {
         "cls": "ثالثة مكيفة",
         "egp": 60
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 120
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 50
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "05:15",
       "arr": "08:40",
       "dur": "3س 25د",
       "type": "ثالثة مكيفة بحري",
       "no": "941",
       "group": "ac",
       "price": "ثالثة تهوية 50 / ثالثة مكيفة 70"
      },
      {
       "dep": "07:15",
       "arr": "09:55",
       "dur": "2س 40د",
       "type": "خاص",
       "no": "965",
       "group": "special",
       "price": "ثانية مكيفة 120"
      },
      {
       "dep": "09:30",
       "arr": "12:15",
       "dur": "2س 45د",
       "type": "ثالثة تهوية",
       "no": "967",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "13:10",
       "arr": "16:10",
       "dur": "3س 00د",
       "type": "ثالثة مكيفة بحري",
       "no": "949",
       "group": "ac",
       "price": "ثالثة مكيفة 60"
      },
      {
       "dep": "14:15",
       "arr": "16:25",
       "dur": "2س 10د",
       "type": "ثالثة مكيفة بحري",
       "no": "3017",
       "group": "ac",
       "price": "ثالثة مكيفة 60"
      },
      {
       "dep": "16:20",
       "arr": "19:10",
       "dur": "2س 50د",
       "type": "ثالثة تهوية",
       "no": "807",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "19:20",
       "arr": "22:20",
       "dur": "3س 00د",
       "type": "ثالثة مكيفة بحري",
       "no": "969",
       "group": "ac",
       "price": "ثالثة مكيفة 60"
      }
     ]
    },
    {
     "id": "gobus-official",
     "companyId": "gobus",
     "mode": "bus",
     "label": "جو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص الرسمي. وقت الوصول تقريبي زي ما هو مكتوب في الموقع.",
     "source": [
      "s-gobus-site"
     ],
     "groups": [
      {
       "id": "mini",
       "label": "جو ميني"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "06:30",
       "arr": "09:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "06:35",
       "arr": "09:35",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من محطة مدينه نصر إلى المنصورة"
      },
      {
       "dep": "06:45",
       "arr": "09:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "06:50",
       "arr": "09:50",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "265 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      },
      {
       "dep": "07:15",
       "arr": "10:15",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "08:30",
       "arr": "11:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "08:40",
       "arr": "11:40",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "265 ج",
       "note": "من السادس من اكتوبر إلى المنصورة"
      },
      {
       "dep": "09:00",
       "arr": "12:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "265 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      },
      {
       "dep": "09:30",
       "arr": "12:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "09:45",
       "arr": "12:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "10:15",
       "arr": "13:15",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "260 ج",
       "note": "من محطة مدينه نصر إلى المنصورة"
      },
      {
       "dep": "10:15",
       "arr": "13:15",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "10:30",
       "arr": "13:30",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "255 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      },
      {
       "dep": "10:45",
       "arr": "13:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "11:00",
       "arr": "14:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "11:15",
       "arr": "14:15",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "260 ج",
       "note": "من محطة مدينه نصر إلى المنصورة"
      },
      {
       "dep": "11:30",
       "arr": "14:30",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "255 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      },
      {
       "dep": "11:30",
       "arr": "14:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "11:45",
       "arr": "14:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "12:00",
       "arr": "15:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "12:15",
       "arr": "15:15",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "260 ج",
       "note": "من محطة مدينه نصر إلى المنصورة"
      },
      {
       "dep": "12:30",
       "arr": "15:30",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "255 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      },
      {
       "dep": "12:30",
       "arr": "15:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "12:45",
       "arr": "15:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "13:00",
       "arr": "16:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "13:30",
       "arr": "16:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "13:45",
       "arr": "16:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "14:00",
       "arr": "17:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "14:30",
       "arr": "17:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "15:00",
       "arr": "18:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "15:15",
       "arr": "18:15",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "15:45",
       "arr": "18:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "16:30",
       "arr": "19:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "16:45",
       "arr": "19:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "17:00",
       "arr": "20:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "260 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "17:05",
       "arr": "20:05",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "260 ج",
       "note": "من محطة مدينه نصر إلى المنصورة"
      },
      {
       "dep": "17:10",
       "arr": "20:10",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "265 ج",
       "note": "من السادس من اكتوبر إلى المنصورة"
      },
      {
       "dep": "17:15",
       "arr": "20:15",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "17:20",
       "arr": "20:20",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "255 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      },
      {
       "dep": "17:30",
       "arr": "20:30",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "260 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "17:30",
       "arr": "20:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "255 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      },
      {
       "dep": "17:35",
       "arr": "20:35",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "260 ج",
       "note": "من محطة مدينه نصر إلى المنصورة"
      },
      {
       "dep": "17:45",
       "arr": "20:45",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "265 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "17:50",
       "arr": "20:50",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "255 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      },
      {
       "dep": "18:05",
       "arr": "21:05",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من محطة مدينه نصر إلى المنصورة"
      },
      {
       "dep": "18:15",
       "arr": "21:15",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "270 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "18:20",
       "arr": "21:20",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "265 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      },
      {
       "dep": "18:30",
       "arr": "21:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "18:45",
       "arr": "21:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "19:05",
       "arr": "22:05",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "260 ج",
       "note": "من محطة مدينه نصر إلى المنصورة"
      },
      {
       "dep": "19:15",
       "arr": "22:15",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "19:20",
       "arr": "22:20",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "255 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      },
      {
       "dep": "19:30",
       "arr": "22:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "19:45",
       "arr": "22:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "20:05",
       "arr": "23:05",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "260 ج",
       "note": "من محطة مدينه نصر إلى المنصورة"
      },
      {
       "dep": "20:15",
       "arr": "23:15",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "20:20",
       "arr": "23:20",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "255 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      },
      {
       "dep": "20:45",
       "arr": "23:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "260 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "21:00",
       "arr": "00:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "265 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "21:30",
       "arr": "00:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "21:30",
       "arr": "00:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "21:45",
       "arr": "00:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "22:15",
       "arr": "01:15",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "22:30",
       "arr": "01:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من التجمع الخامس إلى المنصورة"
      },
      {
       "dep": "22:45",
       "arr": "01:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من مدينة الرحاب إلى المنصورة"
      },
      {
       "dep": "23:05",
       "arr": "02:05",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "260 ج",
       "note": "من محطة مدينه نصر إلى المنصورة"
      },
      {
       "dep": "23:15",
       "arr": "02:15",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من مدينتي إلى المنصورة"
      },
      {
       "dep": "23:20",
       "arr": "02:20",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "255 ج",
       "note": "من مكتب نادي السكة إلى المنصورة"
      }
     ]
    }
   ]
  },
  {
   "id": "mansoura-cairo",
   "from": "المنصورة",
   "to": "القاهرة",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      }
     ],
     "classes": [
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 50
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة مكيفة بحري",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 60
        },
        {
         "cls": "ثالثة تهوية",
         "egp": 50
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "أولى مكيفة",
         "egp": 140
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 120
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "03:40",
       "arr": "06:45",
       "dur": "3س 05د",
       "type": "ثالثة تهوية",
       "no": "808",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "05:00",
       "arr": "07:35",
       "dur": "2س 35د",
       "type": "ثالثة مكيفة بحري",
       "no": "3018",
       "group": "ac",
       "price": "ثالثة مكيفة 60"
      },
      {
       "dep": "05:35",
       "arr": "08:45",
       "dur": "3س 10د",
       "type": "ثالثة مكيفة بحري",
       "no": "948",
       "group": "ac",
       "price": "ثالثة مكيفة 60"
      },
      {
       "dep": "06:35",
       "arr": "08:55",
       "dur": "2س 20د",
       "type": "خاص",
       "no": "1914",
       "group": "special",
       "price": "أولى مكيفة 140 / ثانية مكيفة 120"
      },
      {
       "dep": "07:35",
       "arr": "10:15",
       "dur": "2س 40د",
       "type": "ثالثة مكيفة بحري",
       "no": "964",
       "group": "ac",
       "price": "ثالثة مكيفة 60"
      },
      {
       "dep": "15:05",
       "arr": "18:10",
       "dur": "3س 05د",
       "type": "ثالثة مكيفة بحري",
       "no": "966",
       "group": "ac",
       "price": "ثالثة تهوية 50"
      },
      {
       "dep": "17:45",
       "arr": "20:25",
       "dur": "2س 40د",
       "type": "خاص",
       "no": "994",
       "group": "special",
       "price": "ثانية مكيفة 120"
      },
      {
       "dep": "20:55",
       "arr": "23:50",
       "dur": "2س 55د",
       "type": "ثالثة تهوية",
       "no": "968",
       "group": "vent",
       "price": "ثالثة تهوية 50"
      }
     ]
    },
    {
     "id": "gobus-official",
     "companyId": "gobus",
     "mode": "bus",
     "label": "جو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص الرسمي. وقت الوصول تقريبي زي ما هو مكتوب في الموقع.",
     "source": [
      "s-gobus-site"
     ],
     "groups": [
      {
       "id": "mini",
       "label": "جو ميني"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "06:30",
       "arr": "09:30",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى محطة مدينه نصر"
      },
      {
       "dep": "06:30",
       "arr": "09:30",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى مكتب نادي السكة"
      },
      {
       "dep": "06:45",
       "arr": "09:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "06:45",
       "arr": "09:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "06:45",
       "arr": "09:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "07:15",
       "arr": "10:15",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى محطة مدينه نصر"
      },
      {
       "dep": "07:15",
       "arr": "10:15",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى مكتب نادي السكة"
      },
      {
       "dep": "07:45",
       "arr": "10:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "07:45",
       "arr": "10:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "07:45",
       "arr": "10:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "08:15",
       "arr": "11:15",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى محطة مدينه نصر"
      },
      {
       "dep": "08:15",
       "arr": "11:15",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى مكتب نادي السكة"
      },
      {
       "dep": "08:45",
       "arr": "11:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "08:45",
       "arr": "11:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "08:45",
       "arr": "11:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "09:45",
       "arr": "12:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "09:45",
       "arr": "12:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "09:45",
       "arr": "12:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "10:30",
       "arr": "13:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "10:30",
       "arr": "13:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "10:30",
       "arr": "13:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "10:35",
       "arr": "13:35",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "260 ج",
       "note": "من المنصورة إلى محطة مدينه نصر"
      },
      {
       "dep": "10:35",
       "arr": "13:35",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "260 ج",
       "note": "من المنصورة إلى مكتب نادي السكة"
      },
      {
       "dep": "12:15",
       "arr": "15:15",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "265 ج",
       "note": "من المنصورة إلى السادس من اكتوبر"
      },
      {
       "dep": "12:30",
       "arr": "15:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "12:30",
       "arr": "15:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "12:30",
       "arr": "15:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "13:05",
       "arr": "16:05",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "13:05",
       "arr": "16:05",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "265 ج",
       "note": "من المنصورة إلى مكتب نادي السكة"
      },
      {
       "dep": "13:30",
       "arr": "16:30",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "260 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "13:30",
       "arr": "16:30",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "265 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "13:30",
       "arr": "16:30",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "14:05",
       "arr": "17:05",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "260 ج",
       "note": "من المنصورة إلى محطة مدينه نصر"
      },
      {
       "dep": "14:05",
       "arr": "17:05",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "260 ج",
       "note": "من المنصورة إلى مكتب نادي السكة"
      },
      {
       "dep": "15:05",
       "arr": "18:05",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى محطة مدينه نصر"
      },
      {
       "dep": "15:05",
       "arr": "18:05",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى مكتب نادي السكة"
      },
      {
       "dep": "16:15",
       "arr": "19:15",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى محطة مدينه نصر"
      },
      {
       "dep": "16:15",
       "arr": "19:15",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى مكتب نادي السكة"
      },
      {
       "dep": "16:45",
       "arr": "19:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "16:45",
       "arr": "19:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "16:45",
       "arr": "19:45",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "17:30",
       "arr": "20:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "17:30",
       "arr": "20:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "17:30",
       "arr": "20:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "18:30",
       "arr": "21:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "18:30",
       "arr": "21:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "18:30",
       "arr": "21:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "19:00",
       "arr": "22:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "19:00",
       "arr": "22:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "19:00",
       "arr": "22:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "19:35",
       "arr": "22:35",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى محطة مدينه نصر"
      },
      {
       "dep": "19:35",
       "arr": "22:35",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى مكتب نادي السكة"
      },
      {
       "dep": "20:30",
       "arr": "23:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "20:30",
       "arr": "23:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "20:30",
       "arr": "23:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "21:00",
       "arr": "00:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "260 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "21:00",
       "arr": "00:00",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "265 ج",
       "note": "من المنصورة إلى السادس من اكتوبر"
      },
      {
       "dep": "21:05",
       "arr": "00:05",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى محطة مدينه نصر"
      },
      {
       "dep": "21:05",
       "arr": "00:05",
       "dur": "3س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى مكتب نادي السكة"
      },
      {
       "dep": "21:35",
       "arr": "00:35",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى محطة مدينه نصر"
      },
      {
       "dep": "21:35",
       "arr": "00:35",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "250 ج",
       "note": "من المنصورة إلى مكتب نادي السكة"
      },
      {
       "dep": "22:30",
       "arr": "01:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "22:30",
       "arr": "01:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "22:30",
       "arr": "01:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      },
      {
       "dep": "23:30",
       "arr": "02:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "270 ج",
       "note": "من المنصورة إلى التجمع الخامس"
      },
      {
       "dep": "23:30",
       "arr": "02:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "275 ج",
       "note": "من المنصورة إلى مدينة الرحاب"
      },
      {
       "dep": "23:30",
       "arr": "02:30",
       "dur": "3س",
       "type": "GoMini",
       "group": "mini",
       "price": "280 ج",
       "note": "من المنصورة إلى مدينتي"
      }
     ]
    }
   ]
  },
  {
   "id": "assiut-cairo",
   "from": "أسيوط",
   "to": "القاهرة",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      }
     ],
     "classes": [
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 90
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 160
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 210
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 250
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "02:30",
       "arr": "09:15",
       "dur": "6س 45د",
       "type": "ثالثة تهوية",
       "no": "973",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "02:55",
       "arr": "08:10",
       "dur": "5س 15د",
       "type": "ثالثة مكيفة",
       "no": "1009",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "03:20",
       "arr": "09:25",
       "dur": "6س 05د",
       "type": "ثالثة مكيفة",
       "no": "871",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "04:40",
       "arr": "09:55",
       "dur": "5س 15د",
       "type": "خاص",
       "no": "997",
       "group": "special",
       "price": "ثانية مكيفة 210"
      },
      {
       "dep": "05:00",
       "arr": "10:20",
       "dur": "5س 20د",
       "type": "خاص",
       "no": "993",
       "group": "special",
       "price": "ثانية مكيفة 210"
      },
      {
       "dep": "05:10",
       "arr": "10:55",
       "dur": "5س 45د",
       "type": "ثالثة تهوية",
       "no": "187",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "06:00",
       "arr": "13:30",
       "dur": "7س 30د",
       "type": "ثالثة تهوية",
       "no": "165",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "07:05",
       "arr": "13:40",
       "dur": "6س 35د",
       "type": "خاص",
       "no": "971",
       "group": "special",
       "price": "ثانية مكيفة 210"
      },
      {
       "dep": "07:35",
       "arr": "13:20",
       "dur": "5س 45د",
       "type": "ثالثة مكيفة",
       "no": "1011",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "08:45",
       "arr": "14:55",
       "dur": "6س 10د",
       "type": "ثالثة تهوية",
       "no": "91",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "09:30",
       "arr": "17:15",
       "dur": "7س 45د",
       "type": "ثالثة تهوية",
       "no": "833",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "11:30",
       "arr": "18:30",
       "dur": "7س 00د",
       "type": "ثالثة مكيفة",
       "no": "159",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "11:45",
       "arr": "16:45",
       "dur": "5س 00د",
       "type": "ثالثة مكيفة",
       "no": "3025",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "12:15",
       "arr": "18:40",
       "dur": "6س 25د",
       "type": "ثالثة مكيفة",
       "no": "3503",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "12:35",
       "arr": "17:46",
       "dur": "5س 11د",
       "type": "ثالثة مكيفة",
       "no": "891",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "13:10",
       "arr": "19:25",
       "dur": "6س 15د",
       "type": "ثالثة تهوية",
       "no": "157",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "13:50",
       "arr": "21:05",
       "dur": "7س 15د",
       "type": "ثالثة تهوية",
       "no": "975",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "14:10",
       "arr": "21:20",
       "dur": "7س 10د",
       "type": "ثالثة مكيفة",
       "no": "81",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "15:00",
       "arr": "21:30",
       "dur": "6س 30د",
       "type": "ثالثة مكيفة",
       "no": "979",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "16:00",
       "arr": "20:50",
       "dur": "4س 50د",
       "type": "خاص",
       "no": "927",
       "group": "special",
       "price": "ثانية مكيفة 250"
      },
      {
       "dep": "16:30",
       "arr": "21:45",
       "dur": "5س 15د",
       "type": "خاص",
       "no": "983",
       "group": "special",
       "price": "ثانية مكيفة 210"
      },
      {
       "dep": "16:50",
       "arr": "21:55",
       "dur": "5س 05د",
       "type": "خاص",
       "no": "929",
       "group": "special",
       "price": "ثانية مكيفة 250"
      },
      {
       "dep": "21:10",
       "arr": "02:35",
       "dur": "5س 25د",
       "type": "ثالثة تهوية",
       "no": "1007",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "21:55",
       "arr": "03:45",
       "dur": "5س 50د",
       "type": "ثالثة تهوية",
       "no": "163",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "22:10",
       "arr": "03:10",
       "dur": "5س 00د",
       "type": "ثالثة مكيفة",
       "no": "2013",
       "group": "ac",
       "price": "ثالثة مكيفة 160"
      },
      {
       "dep": "22:30",
       "arr": "04:00",
       "dur": "5س 30د",
       "type": "ثالثة تهوية",
       "no": "1013",
       "group": "vent",
       "price": "ثالثة تهوية 90"
      },
      {
       "dep": "23:30",
       "arr": "04:25",
       "dur": "4س 55د",
       "type": "خاص",
       "no": "2015",
       "group": "special",
       "price": "ثانية مكيفة 250"
      },
      {
       "dep": "23:45",
       "arr": "05:25",
       "dur": "5س 40د",
       "type": "خاص",
       "no": "999",
       "group": "special",
       "price": "ثانية مكيفة 210"
      }
     ]
    },
    {
     "id": "gobus-official",
     "companyId": "gobus",
     "mode": "bus",
     "label": "جو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص الرسمي. وقت الوصول تقريبي زي ما هو مكتوب في الموقع.",
     "source": [
      "s-gobus-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      },
      {
       "id": "mini",
       "label": "جو ميني"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "00:01",
       "arr": "06:01",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى عبد المنعم رياض"
      },
      {
       "dep": "00:01",
       "arr": "06:01",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى محطة مدينه نصر"
      },
      {
       "dep": "00:01",
       "arr": "06:01",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى السادس من اكتوبر"
      },
      {
       "dep": "01:30",
       "arr": "07:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "01:30",
       "arr": "07:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى رمسيس"
      },
      {
       "dep": "01:30",
       "arr": "07:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "02:00",
       "arr": "08:00",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من اسيوط المعلمين إلى عبد المنعم رياض"
      },
      {
       "dep": "02:00",
       "arr": "08:00",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من اسيوط المعلمين إلى الجيزة"
      },
      {
       "dep": "02:00",
       "arr": "08:00",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من اسيوط المعلمين إلى محطة مدينه نصر"
      },
      {
       "dep": "03:00",
       "arr": "09:00",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى عبد المنعم رياض"
      },
      {
       "dep": "03:00",
       "arr": "09:00",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى الجيزة"
      },
      {
       "dep": "03:00",
       "arr": "09:00",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى محطة مدينه نصر"
      },
      {
       "dep": "03:15",
       "arr": "09:15",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "03:15",
       "arr": "09:15",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى رمسيس"
      },
      {
       "dep": "03:15",
       "arr": "09:15",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "04:15",
       "arr": "10:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "04:15",
       "arr": "10:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى رمسيس"
      },
      {
       "dep": "04:15",
       "arr": "10:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "06:15",
       "arr": "12:15",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى عبد المنعم رياض"
      },
      {
       "dep": "06:15",
       "arr": "12:15",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى محطة مدينه نصر"
      },
      {
       "dep": "06:15",
       "arr": "12:15",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى جسر السويس"
      },
      {
       "dep": "06:15",
       "arr": "12:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "06:15",
       "arr": "12:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى الجيزة"
      },
      {
       "dep": "06:15",
       "arr": "12:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "08:30",
       "arr": "14:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "08:30",
       "arr": "14:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "08:30",
       "arr": "14:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى القللى"
      },
      {
       "dep": "10:30",
       "arr": "16:30",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من اسيوط المعلمين إلى عبد المنعم رياض"
      },
      {
       "dep": "10:30",
       "arr": "16:30",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من اسيوط المعلمين إلى الجيزة"
      },
      {
       "dep": "10:30",
       "arr": "16:30",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من اسيوط المعلمين إلى محطة مدينه نصر"
      },
      {
       "dep": "10:30",
       "arr": "16:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "10:30",
       "arr": "16:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى رمسيس"
      },
      {
       "dep": "10:30",
       "arr": "16:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "13:00",
       "arr": "19:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "13:00",
       "arr": "19:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى رمسيس"
      },
      {
       "dep": "13:00",
       "arr": "19:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "14:30",
       "arr": "20:30",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من اسيوط المعلمين إلى عبد المنعم رياض"
      },
      {
       "dep": "14:30",
       "arr": "20:30",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من اسيوط المعلمين إلى الجيزة"
      },
      {
       "dep": "14:30",
       "arr": "20:30",
       "dur": "6س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "550 ج",
       "note": "من اسيوط المعلمين إلى محطة مدينه نصر"
      },
      {
       "dep": "15:15",
       "arr": "21:15",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "15:15",
       "arr": "21:15",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى الجيزة"
      },
      {
       "dep": "15:15",
       "arr": "21:15",
       "dur": "6س",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "16:30",
       "arr": "22:30",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى عبد المنعم رياض"
      },
      {
       "dep": "16:30",
       "arr": "22:30",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى محطة مدينه نصر"
      },
      {
       "dep": "16:30",
       "arr": "22:30",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى السادس من اكتوبر"
      },
      {
       "dep": "16:30",
       "arr": "22:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "16:30",
       "arr": "22:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "16:30",
       "arr": "22:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى القللى"
      },
      {
       "dep": "18:15",
       "arr": "00:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "18:15",
       "arr": "00:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى رمسيس"
      },
      {
       "dep": "18:15",
       "arr": "00:15",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "19:00",
       "arr": "01:00",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى عبد المنعم رياض"
      },
      {
       "dep": "19:00",
       "arr": "01:00",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى الجيزة"
      },
      {
       "dep": "19:00",
       "arr": "01:00",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى محطة مدينه نصر"
      },
      {
       "dep": "19:00",
       "arr": "01:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "19:00",
       "arr": "01:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى رمسيس"
      },
      {
       "dep": "19:00",
       "arr": "01:00",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "20:30",
       "arr": "02:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "20:30",
       "arr": "02:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى رمسيس"
      },
      {
       "dep": "20:30",
       "arr": "02:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "22:30",
       "arr": "04:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى عبد المنعم رياض"
      },
      {
       "dep": "22:30",
       "arr": "04:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى رمسيس"
      },
      {
       "dep": "22:30",
       "arr": "04:30",
       "dur": "6س",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من اسيوط الهلالي إلى مكتب نادي السكة"
      },
      {
       "dep": "23:00",
       "arr": "05:00",
       "dur": "6س",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "600 ج",
       "note": "من اسيوط المعلمين إلى عبد المنعم رياض"
      },
      {
       "dep": "23:00",
       "arr": "05:00",
       "dur": "6س",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "600 ج",
       "note": "من اسيوط المعلمين إلى الجيزة"
      },
      {
       "dep": "23:00",
       "arr": "05:00",
       "dur": "6س",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "600 ج",
       "note": "من اسيوط المعلمين إلى محطة مدينه نصر"
      },
      {
       "dep": "23:30",
       "arr": "05:30",
       "dur": "6س",
       "type": "Super Go D",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط المعلمين إلى السادس من اكتوبر"
      }
     ]
    },
    {
     "id": "otobeesy-official",
     "companyId": "otobeesy",
     "mode": "bus",
     "label": "أتوبيسي (من الموقع الرسمي)",
     "note": "الرحلات والأسعار من موقع أتوبيسي الرسمي.",
     "source": [
      "s-otobeesy-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "00:10",
       "arr": "06:10",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى القللى"
      },
      {
       "dep": "00:10",
       "arr": "06:10",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى صقر قريش"
      },
      {
       "dep": "00:10",
       "arr": "06:10",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى أحمد حلمي"
      },
      {
       "dep": "00:10",
       "arr": "06:10",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى مدينة نصر"
      },
      {
       "dep": "01:45",
       "arr": "07:45",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من اسيوط (الموقف) إلى القللى"
      },
      {
       "dep": "01:45",
       "arr": "07:45",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من اسيوط (الموقف) إلى صقر قريش"
      },
      {
       "dep": "01:45",
       "arr": "07:45",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من اسيوط (الموقف) إلى أحمد حلمي"
      },
      {
       "dep": "01:45",
       "arr": "07:45",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من اسيوط (الموقف) إلى مدينة نصر"
      },
      {
       "dep": "03:00",
       "arr": "09:00",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى القللى"
      },
      {
       "dep": "03:00",
       "arr": "09:00",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى صقر قريش"
      },
      {
       "dep": "03:00",
       "arr": "09:00",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى أحمد حلمي"
      },
      {
       "dep": "03:00",
       "arr": "09:00",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى مدينة نصر"
      },
      {
       "dep": "13:00",
       "arr": "19:00",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى القللى"
      },
      {
       "dep": "13:00",
       "arr": "19:00",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى صقر قريش"
      },
      {
       "dep": "13:00",
       "arr": "19:00",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى أحمد حلمي"
      },
      {
       "dep": "13:00",
       "arr": "19:00",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى مدينة نصر"
      },
      {
       "dep": "17:15",
       "arr": "23:15",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى القللى"
      },
      {
       "dep": "17:15",
       "arr": "23:15",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى صقر قريش"
      },
      {
       "dep": "17:15",
       "arr": "23:15",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى أحمد حلمي"
      },
      {
       "dep": "17:15",
       "arr": "23:15",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى مدينة نصر"
      },
      {
       "dep": "20:18",
       "arr": "02:18 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من اسيوط (الموقف) إلى القللى"
      },
      {
       "dep": "20:18",
       "arr": "02:18 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من اسيوط (الموقف) إلى صقر قريش"
      },
      {
       "dep": "20:18",
       "arr": "02:18 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من اسيوط (الموقف) إلى أحمد حلمي"
      },
      {
       "dep": "20:18",
       "arr": "02:18 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "365 ج",
       "note": "من اسيوط (الموقف) إلى مدينة نصر"
      },
      {
       "dep": "22:15",
       "arr": "04:15 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى القللى"
      },
      {
       "dep": "22:15",
       "arr": "04:15 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى صقر قريش"
      },
      {
       "dep": "22:15",
       "arr": "04:15 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى أحمد حلمي"
      },
      {
       "dep": "22:15",
       "arr": "04:15 (اليوم التالي)",
       "dur": "6س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "320 ج",
       "note": "من اسيوط (الموقف) إلى مدينة نصر"
      }
     ]
    },
    {
     "id": "superjet-official",
     "companyId": "superjet",
     "mode": "bus",
     "label": "رحلات سوبر جيت (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من موقع سوبر جيت الرسمي. المواعيد ممكن تتغير.",
     "source": [
      "s-superjet-operator"
     ],
     "groups": [
      {
       "id": "s1",
       "label": "5 نجوم"
      },
      {
       "id": "s2",
       "label": "رويال ستارز"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "08:45",
       "arr": "13:15",
       "dur": "4س 30د",
       "type": "5 نجوم",
       "price": "431.57 ج",
       "note": "من الطريق الدائري (أسيوط) إلى مراد",
       "group": "s1"
      },
      {
       "dep": "08:45",
       "arr": "13:45",
       "dur": "5س",
       "type": "5 نجوم",
       "price": "431.57 ج",
       "note": "من الطريق الدائري (أسيوط) إلى ميدان رمسيس",
       "group": "s1"
      },
      {
       "dep": "12:15",
       "arr": "16:45",
       "dur": "4س 30د",
       "type": "5 نجوم",
       "price": "431.57 ج",
       "note": "من الطريق الدائري (أسيوط) إلى مراد",
       "group": "s1"
      },
      {
       "dep": "12:15",
       "arr": "17:15",
       "dur": "5س",
       "type": "5 نجوم",
       "price": "431.57 ج",
       "note": "من الطريق الدائري (أسيوط) إلى ميدان رمسيس",
       "group": "s1"
      },
      {
       "dep": "14:45",
       "arr": "19:30",
       "dur": "4س 45د",
       "type": "5 نجوم",
       "price": "431.57 ج",
       "note": "من الطريق الدائري (أسيوط) إلى مراد",
       "group": "s1"
      },
      {
       "dep": "14:45",
       "arr": "20:00",
       "dur": "5س 15د",
       "type": "5 نجوم",
       "price": "431.57 ج",
       "note": "من الطريق الدائري (أسيوط) إلى ميدان رمسيس",
       "group": "s1"
      }
     ]
    }
   ]
  },
  {
   "id": "minya-cairo",
   "from": "المنيا",
   "to": "القاهرة",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      }
     ],
     "classes": [
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 75
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 225
        },
        {
         "cls": "أولى مكيفة",
         "egp": 230
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 170
        },
        {
         "cls": "PRI VIP",
         "egp": 320
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 140
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "00:35",
       "arr": "04:00",
       "dur": "3س 25د",
       "type": "ثالثة تهوية",
       "no": "1013",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "01:20",
       "arr": "04:25",
       "dur": "3س 05د",
       "type": "خاص",
       "no": "2015",
       "group": "special",
       "price": "ثانية مكيفة 225"
      },
      {
       "dep": "01:45",
       "arr": "05:25",
       "dur": "3س 40د",
       "type": "خاص",
       "no": "999",
       "group": "special",
       "price": "أولى مكيفة 230 / ثانية مكيفة 170"
      },
      {
       "dep": "01:55",
       "arr": "05:05",
       "dur": "3س 10د",
       "type": "خاص",
       "no": "977",
       "group": "special",
       "price": "أولى مكيفة 230 / ثانية مكيفة 170"
      },
      {
       "dep": "04:37",
       "arr": "09:15",
       "dur": "4س 38د",
       "type": "ثالثة تهوية",
       "no": "973",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "04:55",
       "arr": "08:10",
       "dur": "3س 15د",
       "type": "ثالثة مكيفة",
       "no": "1009",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "05:50",
       "arr": "09:25",
       "dur": "3س 35د",
       "type": "ثالثة مكيفة",
       "no": "871",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "06:30",
       "arr": "09:55",
       "dur": "3س 25د",
       "type": "خاص",
       "no": "997",
       "group": "special",
       "price": "ثانية مكيفة 170"
      },
      {
       "dep": "06:55",
       "arr": "10:20",
       "dur": "3س 25د",
       "type": "خاص",
       "no": "993",
       "group": "special",
       "price": "ثانية مكيفة 170"
      },
      {
       "dep": "07:22",
       "arr": "10:55",
       "dur": "3س 33د",
       "type": "ثالثة تهوية",
       "no": "187",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "08:50",
       "arr": "13:30",
       "dur": "4س 40د",
       "type": "ثالثة تهوية",
       "no": "165",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "09:25",
       "arr": "13:40",
       "dur": "4س 15د",
       "type": "خاص",
       "no": "971",
       "group": "special",
       "price": "ثانية مكيفة 170"
      },
      {
       "dep": "09:55",
       "arr": "13:20",
       "dur": "3س 25د",
       "type": "ثالثة مكيفة",
       "no": "1011",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "11:00",
       "arr": "14:55",
       "dur": "3س 55د",
       "type": "ثالثة تهوية",
       "no": "91",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "12:20",
       "arr": "15:40",
       "dur": "3س 20د",
       "type": "خاص",
       "no": "987",
       "group": "special",
       "price": "ثانية مكيفة 170"
      },
      {
       "dep": "12:30",
       "arr": "17:15",
       "dur": "4س 45د",
       "type": "ثالثة تهوية",
       "no": "833",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "13:35",
       "arr": "16:45",
       "dur": "3س 10د",
       "type": "ثالثة مكيفة",
       "no": "3025",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "14:00",
       "arr": "17:35",
       "dur": "3س 35د",
       "type": "خاص",
       "no": "937",
       "group": "special",
       "price": "أولى مكيفة 230 / ثانية مكيفة 170"
      },
      {
       "dep": "14:10",
       "arr": "18:30",
       "dur": "4س 20د",
       "type": "ثالثة مكيفة",
       "no": "159",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "14:25",
       "arr": "18:40",
       "dur": "4س 15د",
       "type": "ثالثة مكيفة",
       "no": "3503",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "14:30",
       "arr": "17:45",
       "dur": "3س 15د",
       "type": "ثالثة مكيفة",
       "no": "891",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "14:55",
       "arr": "18:05",
       "dur": "3س 10د",
       "type": "خاص",
       "no": "2011",
       "group": "special",
       "price": "أولى مكيفة 230 / ثانية مكيفة 170 / PRI VIP 320"
      },
      {
       "dep": "16:45",
       "arr": "21:05",
       "dur": "4س 20د",
       "type": "ثالثة تهوية",
       "no": "975",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "17:00",
       "arr": "21:20",
       "dur": "4س 20د",
       "type": "ثالثة مكيفة",
       "no": "81",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "17:20",
       "arr": "21:30",
       "dur": "4س 10د",
       "type": "ثالثة مكيفة",
       "no": "979",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      },
      {
       "dep": "17:45",
       "arr": "20:50",
       "dur": "3س 05د",
       "type": "خاص",
       "no": "927",
       "group": "special",
       "price": "ثانية مكيفة 225"
      },
      {
       "dep": "18:25",
       "arr": "21:45",
       "dur": "3س 20د",
       "type": "خاص",
       "no": "983",
       "group": "special",
       "price": "ثانية مكيفة 170"
      },
      {
       "dep": "18:45",
       "arr": "21:55",
       "dur": "3س 10د",
       "type": "خاص",
       "no": "929",
       "group": "special",
       "price": "ثانية مكيفة 225"
      },
      {
       "dep": "23:20",
       "arr": "02:35",
       "dur": "3س 15د",
       "type": "ثالثة تهوية",
       "no": "1007",
       "group": "vent",
       "price": "ثالثة تهوية 75"
      },
      {
       "dep": "23:59",
       "arr": "03:10",
       "dur": "3س 11د",
       "type": "ثالثة مكيفة",
       "no": "2013",
       "group": "ac",
       "price": "ثالثة مكيفة 140"
      }
     ]
    },
    {
     "id": "gobus-official",
     "companyId": "gobus",
     "mode": "bus",
     "label": "جو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص الرسمي. وقت الوصول تقريبي زي ما هو مكتوب في الموقع.",
     "source": [
      "s-gobus-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "02:00",
       "arr": "06:30",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من المنيا إلى السادس من اكتوبر"
      },
      {
       "dep": "05:45",
       "arr": "10:15",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "320 ج",
       "note": "من المنيا إلى محطة مدينه نصر"
      },
      {
       "dep": "05:45",
       "arr": "10:15",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "320 ج",
       "note": "من المنيا إلى جسر السويس"
      },
      {
       "dep": "05:45",
       "arr": "10:15",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "320 ج",
       "note": "من المنيا إلى السادس من اكتوبر"
      },
      {
       "dep": "11:45",
       "arr": "16:15",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من المنيا إلى عبد المنعم رياض"
      },
      {
       "dep": "11:45",
       "arr": "16:15",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من المنيا إلى محطة مدينه نصر"
      },
      {
       "dep": "11:45",
       "arr": "16:15",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من المنيا إلى السادس من اكتوبر"
      },
      {
       "dep": "15:30",
       "arr": "20:00",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "320 ج",
       "note": "من المنيا إلى عبد المنعم رياض"
      },
      {
       "dep": "15:30",
       "arr": "20:00",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "320 ج",
       "note": "من المنيا إلى محطة مدينه نصر"
      },
      {
       "dep": "15:30",
       "arr": "20:00",
       "dur": "4س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "320 ج",
       "note": "من المنيا إلى السادس من اكتوبر"
      },
      {
       "dep": "20:15",
       "arr": "00:45",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من المنيا إلى عبد المنعم رياض"
      },
      {
       "dep": "20:15",
       "arr": "00:45",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من المنيا إلى محطة مدينه نصر"
      },
      {
       "dep": "20:15",
       "arr": "00:45",
       "dur": "4س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من المنيا إلى السادس من اكتوبر"
      }
     ]
    },
    {
     "id": "superjet-official",
     "companyId": "superjet",
     "mode": "bus",
     "label": "رحلات سوبر جيت (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من موقع سوبر جيت الرسمي. المواعيد ممكن تتغير.",
     "source": [
      "s-superjet-operator"
     ],
     "groups": [
      {
       "id": "s1",
       "label": "5 نجوم"
      },
      {
       "id": "s2",
       "label": "رويال ستارز"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "07:00",
       "arr": "09:45",
       "dur": "2س 45د",
       "type": "5 نجوم",
       "price": "269.73 ج",
       "note": "من سمالوط إلى ميدان رمسيس",
       "group": "s1"
      },
      {
       "dep": "07:00",
       "arr": "11:00",
       "dur": "4س",
       "type": "5 نجوم",
       "price": "269.73 ج",
       "note": "من ملوي - شارع العرفاني إلى مراد",
       "group": "s1"
      },
      {
       "dep": "07:00",
       "arr": "11:30",
       "dur": "4س 30د",
       "type": "5 نجوم",
       "price": "269.73 ج",
       "note": "من ملوي - شارع العرفاني إلى ميدان رمسيس",
       "group": "s1"
      },
      {
       "dep": "07:30",
       "arr": "11:00",
       "dur": "3س 30د",
       "type": "5 نجوم",
       "price": "269.73 ج",
       "note": "من أبو قرقاص إلى مراد",
       "group": "s1"
      },
      {
       "dep": "07:30",
       "arr": "11:30",
       "dur": "4س",
       "type": "5 نجوم",
       "price": "269.73 ج",
       "note": "من أبو قرقاص إلى ميدان رمسيس",
       "group": "s1"
      },
      {
       "dep": "08:15",
       "arr": "11:00",
       "dur": "2س 45د",
       "type": "5 نجوم",
       "price": "323.68 ج",
       "note": "من المنيا إلى مراد",
       "group": "s1"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-luxor",
   "from": "القاهرة",
   "to": "الأقصر",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      },
      {
       "id": "talgo",
       "label": "تالجو"
      }
     ],
     "classes": [
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 230
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "أولى مكيفة",
         "egp": 410
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 290
        },
        {
         "cls": "PRI VIP",
         "egp": 580
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 400
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 120
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "تالجو",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 550
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "00:05",
       "arr": "10:50",
       "dur": "10س 45د",
       "type": "ثالثة مكيفة",
       "no": "1010",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "00:50",
       "arr": "10:20",
       "dur": "9س 30د",
       "type": "ثالثة مكيفة",
       "no": "3006",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "01:10",
       "arr": "11:00",
       "dur": "9س 50د",
       "type": "خاص",
       "no": "934",
       "group": "special",
       "price": "أولى مكيفة 410"
      },
      {
       "dep": "05:20",
       "arr": "17:55",
       "dur": "12س 35د",
       "type": "ثالثة تهوية",
       "no": "974",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "08:00",
       "arr": "18:40",
       "dur": "10س 40د",
       "type": "خاص",
       "no": "980",
       "group": "special",
       "price": "ثانية مكيفة 290"
      },
      {
       "dep": "08:40",
       "arr": "19:00",
       "dur": "10س 20د",
       "type": "ثالثة مكيفة",
       "no": "3008",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "09:00",
       "arr": "22:10",
       "dur": "13س 10د",
       "type": "ثالثة تهوية",
       "no": "80",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "09:30",
       "arr": "19:35",
       "dur": "10س 05د",
       "type": "ثالثة مكيفة",
       "no": "1004",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "10:00",
       "arr": "19:10",
       "dur": "9س 10د",
       "type": "خاص",
       "no": "2010",
       "group": "special",
       "price": "أولى مكيفة 410 / ثانية مكيفة 290 / PRI VIP 580"
      },
      {
       "dep": "10:35",
       "arr": "22:25",
       "dur": "11س 50د",
       "type": "ثالثة تهوية",
       "no": "158",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "12:00",
       "arr": "22:55",
       "dur": "10س 55د",
       "type": "خاص",
       "no": "982",
       "group": "special",
       "price": "ثانية مكيفة 290"
      },
      {
       "dep": "12:15",
       "arr": "00:10",
       "dur": "11س 55د",
       "type": "ثالثة مكيفة",
       "no": "160",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "14:00",
       "arr": "00:45",
       "dur": "10س 45د",
       "type": "خاص",
       "no": "986",
       "group": "special",
       "price": "أولى مكيفة 410 / ثانية مكيفة 290"
      },
      {
       "dep": "15:30",
       "arr": "03:25",
       "dur": "11س 55د",
       "type": "ثالثة تهوية",
       "no": "164",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "17:15",
       "arr": "02:50",
       "dur": "9س 35د",
       "type": "خاص",
       "no": "2006",
       "group": "special",
       "price": "ثانية مكيفة 400"
      },
      {
       "dep": "17:30",
       "arr": "03:10",
       "dur": "9س 40د",
       "type": "ثالثة مكيفة",
       "no": "2012",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "18:00",
       "arr": "06:45",
       "dur": "12س 45د",
       "type": "ثالثة تهوية",
       "no": "188",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "18:50",
       "arr": "05:05",
       "dur": "10س 15د",
       "type": "ثالثة تهوية",
       "no": "1014",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "19:00",
       "arr": "03:40",
       "dur": "8س 40د",
       "type": "تالجو",
       "no": "2030",
       "group": "talgo",
       "price": "ثانية مكيفة 550"
      },
      {
       "dep": "19:10",
       "arr": "04:35",
       "dur": "9س 25د",
       "type": "ثالثة مكيفة",
       "no": "988",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "20:00",
       "arr": "06:15",
       "dur": "10س 15د",
       "type": "خاص",
       "no": "976",
       "group": "special",
       "price": "ثانية مكيفة 290"
      },
      {
       "dep": "20:20",
       "arr": "07:40",
       "dur": "11س 20د",
       "type": "ثالثة مكيفة",
       "no": "1012",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "21:00",
       "arr": "06:30",
       "dur": "9س 30د",
       "type": "خاص",
       "no": "2014",
       "group": "special",
       "price": "ثانية مكيفة 400"
      },
      {
       "dep": "22:10",
       "arr": "09:50",
       "dur": "11س 40د",
       "type": "ثالثة تهوية",
       "no": "90",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "23:15",
       "arr": "09:05",
       "dur": "9س 50د",
       "type": "ثالثة تهوية",
       "no": "1008",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      }
     ]
    },
    {
     "id": "gobus-official",
     "companyId": "gobus",
     "mode": "bus",
     "label": "جو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص الرسمي. وقت الوصول تقريبي زي ما هو مكتوب في الموقع.",
     "source": [
      "s-gobus-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "00:15",
       "arr": "09:15",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من محطة مدينه نصر إلى الاقصر"
      },
      {
       "dep": "00:28",
       "arr": "09:28",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من عبد المنعم رياض إلى الاقصر"
      },
      {
       "dep": "00:30",
       "arr": "09:30",
       "dur": "9س",
       "type": "Royal",
       "group": "bus",
       "price": "1100 ج",
       "note": "من الجيزة إلى الاقصر"
      },
      {
       "dep": "01:00",
       "arr": "10:00",
       "dur": "9س",
       "type": "Royal",
       "group": "bus",
       "price": "1100 ج",
       "note": "من عبد المنعم رياض إلى الاقصر"
      },
      {
       "dep": "01:13",
       "arr": "10:13",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من محطة مدينه نصر إلى الاقصر"
      },
      {
       "dep": "01:20",
       "arr": "10:20",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الجيزة إلى الاقصر"
      },
      {
       "dep": "01:45",
       "arr": "10:45",
       "dur": "9س",
       "type": "Royal",
       "group": "bus",
       "price": "1100 ج",
       "note": "من محطة مدينه نصر إلى الاقصر"
      },
      {
       "dep": "02:05",
       "arr": "11:05",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من عبد المنعم رياض إلى الاقصر"
      },
      {
       "dep": "02:50",
       "arr": "11:50",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من محطة مدينه نصر إلى الاقصر"
      },
      {
       "dep": "09:30",
       "arr": "18:30",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الجيزة إلى الاقصر"
      },
      {
       "dep": "10:00",
       "arr": "19:00",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من عبد المنعم رياض إلى الاقصر"
      },
      {
       "dep": "10:45",
       "arr": "19:45",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من محطة مدينه نصر إلى الاقصر"
      },
      {
       "dep": "13:00",
       "arr": "22:00",
       "dur": "9س",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الجيزة إلى الاقصر"
      },
      {
       "dep": "13:30",
       "arr": "22:30",
       "dur": "9س",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "1000 ج",
       "note": "من عبد المنعم رياض إلى الاقصر"
      },
      {
       "dep": "14:15",
       "arr": "23:15",
       "dur": "9س",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "1000 ج",
       "note": "من محطة مدينه نصر إلى الاقصر"
      },
      {
       "dep": "17:30",
       "arr": "02:30",
       "dur": "9س",
       "type": "Elite Business Class V",
       "group": "bus",
       "price": "1000 ج",
       "note": "من عبد المنعم رياض إلى الاقصر"
      },
      {
       "dep": "18:15",
       "arr": "03:15",
       "dur": "9س",
       "type": "Elite Business Class V",
       "group": "bus",
       "price": "1000 ج",
       "note": "من محطة مدينه نصر إلى الاقصر"
      },
      {
       "dep": "19:00",
       "arr": "04:00",
       "dur": "9س",
       "type": "Elite Business Class V",
       "group": "bus",
       "price": "1000 ج",
       "note": "من ستودا إلى الاقصر"
      },
      {
       "dep": "20:15",
       "arr": "05:15",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من محطة مدينه نصر إلى الاقصر"
      },
      {
       "dep": "21:00",
       "arr": "06:00",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من عبد المنعم رياض إلى الاقصر"
      },
      {
       "dep": "22:00",
       "arr": "07:00",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من عبد المنعم رياض إلى الاقصر"
      },
      {
       "dep": "22:00",
       "arr": "07:00",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الجيزة إلى الاقصر"
      },
      {
       "dep": "22:00",
       "arr": "07:00",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من السادس من اكتوبر إلى الاقصر"
      },
      {
       "dep": "22:30",
       "arr": "07:30",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من عبد المنعم رياض إلى الاقصر"
      },
      {
       "dep": "23:00",
       "arr": "08:00",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الجيزة إلى الاقصر"
      },
      {
       "dep": "23:15",
       "arr": "08:15",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من محطة مدينه نصر إلى الاقصر"
      },
      {
       "dep": "23:30",
       "arr": "08:30",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من عبد المنعم رياض إلى الاقصر"
      },
      {
       "dep": "23:58",
       "arr": "08:58",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من القللى إلى الاقصر"
      }
     ]
    },
    {
     "id": "bluebus-official",
     "companyId": "bluebus",
     "mode": "bus",
     "label": "بلو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من موقع بلو باص الرسمي.",
     "source": [
      "s-bluebus-site"
     ],
     "groups": [
      {
       "id": "c3",
       "label": "First Class"
      },
      {
       "id": "c4",
       "label": "Business Class"
      },
      {
       "id": "c5",
       "label": "Comfort Class"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "01:15",
       "arr": "10:30",
       "dur": "9س 15د",
       "type": "First Class",
       "group": "c3",
       "price": "1262 ج",
       "note": "من رمسيس الجديدة إلى محطة قطار الأقصر"
      },
      {
       "dep": "01:15",
       "arr": "10:30",
       "dur": "9س 15د",
       "type": "Business Class",
       "group": "c4",
       "price": "998 ج",
       "note": "من رمسيس الجديدة إلى محطة قطار الأقصر"
      },
      {
       "dep": "19:30",
       "arr": "09:00 (اليوم التالي)",
       "dur": "13س 30د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من رمسيس الجديدة إلى الأقصر (المحاميد)"
      },
      {
       "dep": "19:30",
       "arr": "07:00 (اليوم التالي)",
       "dur": "11س 30د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من رمسيس الجديدة إلى محطة قطار الأقصر"
      },
      {
       "dep": "19:30",
       "arr": "08:30 (اليوم التالي)",
       "dur": "13س",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من رمسيس الجديدة إلى الأقصر (أرمنت)"
      },
      {
       "dep": "19:30",
       "arr": "09:30 (اليوم التالي)",
       "dur": "14س",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من رمسيس الجديدة إلى الأقصر (إسنا)"
      },
      {
       "dep": "20:00",
       "arr": "09:00 (اليوم التالي)",
       "dur": "13س",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من نادي السكة إلى الأقصر (المحاميد)"
      },
      {
       "dep": "20:00",
       "arr": "08:30 (اليوم التالي)",
       "dur": "12س 30د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من نادي السكة إلى الأقصر (أرمنت)"
      },
      {
       "dep": "20:00",
       "arr": "09:30 (اليوم التالي)",
       "dur": "13س 30د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من نادي السكة إلى الأقصر (إسنا)"
      },
      {
       "dep": "20:45",
       "arr": "07:00 (اليوم التالي)",
       "dur": "10س 15د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من رمسيس الجديدة إلى الأقصر (أرمنت)"
      },
      {
       "dep": "20:45",
       "arr": "06:30 (اليوم التالي)",
       "dur": "9س 45د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من رمسيس الجديدة إلى محطة قطار الأقصر"
      },
      {
       "dep": "21:15",
       "arr": "07:00 (اليوم التالي)",
       "dur": "9س 45د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من نادي السكة إلى الأقصر (أرمنت)"
      }
     ]
    },
    {
     "id": "otobeesy-official",
     "companyId": "otobeesy",
     "mode": "bus",
     "label": "أتوبيسي (من الموقع الرسمي)",
     "note": "الرحلات والأسعار من موقع أتوبيسي الرسمي.",
     "source": [
      "s-otobeesy-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "00:05",
       "arr": "09:05",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من مدينة نصر إلى الاقصر"
      },
      {
       "dep": "00:20",
       "arr": "09:20",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من صقر قريش إلى الاقصر"
      },
      {
       "dep": "11:30",
       "arr": "20:30",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من مجمع رمسيس إلى الاقصر"
      },
      {
       "dep": "11:50",
       "arr": "20:50",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من أحمد حلمي إلى الاقصر"
      },
      {
       "dep": "12:05",
       "arr": "21:05",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من القللى إلى الاقصر"
      },
      {
       "dep": "12:35",
       "arr": "21:35",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من مدينة نصر إلى الاقصر"
      },
      {
       "dep": "12:50",
       "arr": "21:50",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من صقر قريش إلى الاقصر"
      },
      {
       "dep": "20:30",
       "arr": "05:30 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من مجمع رمسيس إلى الاقصر"
      },
      {
       "dep": "20:50",
       "arr": "05:50 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من أحمد حلمي إلى الاقصر"
      },
      {
       "dep": "21:05",
       "arr": "06:05 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من القللى إلى الاقصر"
      },
      {
       "dep": "21:35",
       "arr": "06:35 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من مدينة نصر إلى الاقصر"
      },
      {
       "dep": "21:50",
       "arr": "06:50 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من صقر قريش إلى الاقصر"
      },
      {
       "dep": "23:00",
       "arr": "08:00 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من مجمع رمسيس إلى الاقصر"
      },
      {
       "dep": "23:20",
       "arr": "08:20 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من أحمد حلمي إلى الاقصر"
      },
      {
       "dep": "23:35",
       "arr": "08:35 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من القللى إلى الاقصر"
      }
     ]
    },
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "22:15",
       "price": "350 ج",
       "note": "من العتبة - الاقصر"
      },
      {
       "dep": "22:30",
       "price": "350 ج",
       "note": "من رمسيس (المجمع الخدمي) - الاقصر"
      },
      {
       "dep": "23:00",
       "price": "350 ج",
       "note": "من مدينة نصر - الاقصر"
      },
      {
       "dep": "23:30",
       "price": "350 ج",
       "note": "من صقر قريش - الاقصر"
      }
     ]
    }
   ]
  },
  {
   "id": "luxor-cairo",
   "from": "الأقصر",
   "to": "القاهرة",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      },
      {
       "id": "talgo",
       "label": "تالجو"
      }
     ],
     "classes": [
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 290
        },
        {
         "cls": "أولى مكيفة",
         "egp": 410
        },
        {
         "cls": "PRI VIP",
         "egp": 580
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 400
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 230
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 120
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "تالجو",
       "prices": [
        {
         "cls": "أولى مكيفة",
         "egp": 880
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 550
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "00:05",
       "arr": "09:55",
       "dur": "9س 50د",
       "type": "خاص",
       "no": "997",
       "group": "special",
       "price": "ثانية مكيفة 290"
      },
      {
       "dep": "02:15",
       "arr": "11:40",
       "dur": "9س 25د",
       "type": "خاص",
       "no": "989",
       "group": "special",
       "price": "أولى مكيفة 410 / ثانية مكيفة 290"
      },
      {
       "dep": "02:30",
       "arr": "13:20",
       "dur": "10س 50د",
       "type": "ثالثة مكيفة",
       "no": "1011",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "03:15",
       "arr": "14:55",
       "dur": "11س 40د",
       "type": "ثالثة تهوية",
       "no": "91",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "03:55",
       "arr": "17:15",
       "dur": "13س 20د",
       "type": "ثالثة تهوية",
       "no": "833",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "04:50",
       "arr": "15:40",
       "dur": "10س 50د",
       "type": "خاص",
       "no": "987",
       "group": "special",
       "price": "أولى مكيفة 410 / ثانية مكيفة 290"
      },
      {
       "dep": "06:00",
       "arr": "18:30",
       "dur": "12س 30د",
       "type": "ثالثة مكيفة",
       "no": "159",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "07:20",
       "arr": "16:45",
       "dur": "9س 25د",
       "type": "ثالثة مكيفة",
       "no": "3025",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "07:30",
       "arr": "19:25",
       "dur": "11س 55د",
       "type": "ثالثة تهوية",
       "no": "157",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "08:00",
       "arr": "21:05",
       "dur": "13س 05د",
       "type": "ثالثة تهوية",
       "no": "975",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "08:15",
       "arr": "21:20",
       "dur": "13س 05د",
       "type": "ثالثة مكيفة",
       "no": "81",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "08:40",
       "arr": "18:05",
       "dur": "9س 25د",
       "type": "خاص",
       "no": "2011",
       "group": "special",
       "price": "ثانية مكيفة 290 / PRI VIP 580"
      },
      {
       "dep": "09:10",
       "arr": "19:40",
       "dur": "10س 30د",
       "type": "خاص",
       "no": "981",
       "group": "special",
       "price": "أولى مكيفة 410"
      },
      {
       "dep": "10:55",
       "arr": "21:45",
       "dur": "10س 50د",
       "type": "خاص",
       "no": "983",
       "group": "special",
       "price": "أولى مكيفة 410 / ثانية مكيفة 290"
      },
      {
       "dep": "12:40",
       "arr": "22:10",
       "dur": "9س 30د",
       "type": "خاص",
       "no": "935",
       "group": "special",
       "price": "أولى مكيفة 410 / ثانية مكيفة 290"
      },
      {
       "dep": "13:05",
       "arr": "22:35",
       "dur": "9س 30د",
       "type": "ثالثة مكيفة",
       "no": "3007",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "17:10",
       "arr": "04:00",
       "dur": "10س 50د",
       "type": "ثالثة تهوية",
       "no": "1013",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      },
      {
       "dep": "17:50",
       "arr": "03:10",
       "dur": "9س 20د",
       "type": "ثالثة مكيفة",
       "no": "2013",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "19:10",
       "arr": "04:25",
       "dur": "9س 15د",
       "type": "خاص",
       "no": "2015",
       "group": "special",
       "price": "ثانية مكيفة 400"
      },
      {
       "dep": "19:25",
       "arr": "05:05",
       "dur": "9س 40د",
       "type": "خاص",
       "no": "977",
       "group": "special",
       "price": "ثانية مكيفة 290"
      },
      {
       "dep": "20:00",
       "arr": "04:50",
       "dur": "8س 50د",
       "type": "خاص",
       "no": "1091",
       "group": "special",
       "price": "PRI VIP 580"
      },
      {
       "dep": "20:10",
       "arr": "05:55",
       "dur": "9س 45د",
       "type": "ثالثة مكيفة",
       "no": "1903",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "22:00",
       "arr": "07:05",
       "dur": "9س 05د",
       "type": "تالجو",
       "no": "2031",
       "group": "talgo",
       "price": "أولى مكيفة 880 / ثانية مكيفة 550"
      },
      {
       "dep": "22:30",
       "arr": "08:10",
       "dur": "9س 40د",
       "type": "ثالثة مكيفة",
       "no": "1009",
       "group": "ac",
       "price": "ثالثة مكيفة 230"
      },
      {
       "dep": "23:10",
       "arr": "10:55",
       "dur": "11س 45د",
       "type": "ثالثة تهوية",
       "no": "187",
       "group": "vent",
       "price": "ثالثة تهوية 120"
      }
     ]
    },
    {
     "id": "gobus-official",
     "companyId": "gobus",
     "mode": "bus",
     "label": "جو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص الرسمي. وقت الوصول تقريبي زي ما هو مكتوب في الموقع.",
     "source": [
      "s-gobus-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "00:00",
       "arr": "09:00",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الاقصر إلى عبد المنعم رياض"
      },
      {
       "dep": "00:00",
       "arr": "09:00",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الاقصر إلى محطة مدينه نصر"
      },
      {
       "dep": "01:00",
       "arr": "10:00",
       "dur": "9س",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الاقصر إلى عبد المنعم رياض"
      },
      {
       "dep": "01:00",
       "arr": "10:00",
       "dur": "9س",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الاقصر إلى محطة مدينه نصر"
      },
      {
       "dep": "11:00",
       "arr": "20:00",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الاقصر إلى عبد المنعم رياض"
      },
      {
       "dep": "11:00",
       "arr": "20:00",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الاقصر إلى محطة مدينه نصر"
      },
      {
       "dep": "11:00",
       "arr": "20:00",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الاقصر إلى جسر السويس"
      },
      {
       "dep": "13:00",
       "arr": "22:00",
       "dur": "9س",
       "type": "Elite Business Class V",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الاقصر إلى عبد المنعم رياض"
      },
      {
       "dep": "13:00",
       "arr": "22:00",
       "dur": "9س",
       "type": "Elite Business Class V",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الاقصر إلى محطة مدينه نصر"
      },
      {
       "dep": "19:00",
       "arr": "04:00",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الاقصر إلى عبد المنعم رياض"
      },
      {
       "dep": "21:00",
       "arr": "06:00",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الاقصر إلى عبد المنعم رياض"
      },
      {
       "dep": "21:00",
       "arr": "06:00",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الاقصر إلى الجيزة"
      },
      {
       "dep": "21:00",
       "arr": "06:00",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الاقصر إلى محطة مدينه نصر"
      },
      {
       "dep": "21:30",
       "arr": "06:30",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الاقصر إلى عبد المنعم رياض"
      },
      {
       "dep": "21:30",
       "arr": "06:30",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الاقصر إلى محطة مدينه نصر"
      },
      {
       "dep": "21:30",
       "arr": "06:30",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الاقصر إلى السادس من اكتوبر"
      },
      {
       "dep": "22:30",
       "arr": "07:30",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الاقصر إلى عبد المنعم رياض"
      },
      {
       "dep": "22:30",
       "arr": "07:30",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الاقصر إلى الجيزة"
      },
      {
       "dep": "22:30",
       "arr": "07:30",
       "dur": "9س",
       "type": "Business Class DD",
       "group": "bus",
       "price": "1000 ج",
       "note": "من الاقصر إلى محطة مدينه نصر"
      },
      {
       "dep": "23:00",
       "arr": "08:00",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الاقصر إلى عبد المنعم رياض"
      },
      {
       "dep": "23:00",
       "arr": "08:00",
       "dur": "9س",
       "type": "Super Go D",
       "group": "bus",
       "price": "575 ج",
       "note": "من الاقصر إلى محطة مدينه نصر"
      },
      {
       "dep": "23:30",
       "arr": "08:30",
       "dur": "9س",
       "type": "Royal",
       "group": "bus",
       "price": "1100 ج",
       "note": "من الاقصر إلى عبد المنعم رياض"
      },
      {
       "dep": "23:30",
       "arr": "08:30",
       "dur": "9س",
       "type": "Royal",
       "group": "bus",
       "price": "1100 ج",
       "note": "من الاقصر إلى الجيزة"
      },
      {
       "dep": "23:30",
       "arr": "08:30",
       "dur": "9س",
       "type": "Royal",
       "group": "bus",
       "price": "1100 ج",
       "note": "من الاقصر إلى محطة مدينه نصر"
      }
     ]
    },
    {
     "id": "bluebus-official",
     "companyId": "bluebus",
     "mode": "bus",
     "label": "بلو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من موقع بلو باص الرسمي.",
     "source": [
      "s-bluebus-site"
     ],
     "groups": [
      {
       "id": "c3",
       "label": "First Class"
      },
      {
       "id": "c4",
       "label": "Business Class"
      },
      {
       "id": "c5",
       "label": "Comfort Class"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "21:00",
       "arr": "06:30 (اليوم التالي)",
       "dur": "9س 30د",
       "type": "First Class",
       "group": "c3",
       "price": "1262 ج",
       "note": "من محطة قطار الأقصر إلى نادي السكة"
      },
      {
       "dep": "21:00",
       "arr": "06:30 (اليوم التالي)",
       "dur": "9س 30د",
       "type": "Business Class",
       "group": "c4",
       "price": "998 ج",
       "note": "من محطة قطار الأقصر إلى نادي السكة"
      },
      {
       "dep": "22:15",
       "arr": "06:30 (اليوم التالي)",
       "dur": "8س 15د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من محطة قطار الأقصر إلى نادي السكة"
      },
      {
       "dep": "23:30",
       "arr": "08:00 (اليوم التالي)",
       "dur": "8س 30د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "613 ج",
       "note": "من محطة قطار الأقصر إلى نادي السكة"
      }
     ]
    },
    {
     "id": "otobeesy-official",
     "companyId": "otobeesy",
     "mode": "bus",
     "label": "أتوبيسي (من الموقع الرسمي)",
     "note": "الرحلات والأسعار من موقع أتوبيسي الرسمي.",
     "source": [
      "s-otobeesy-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "15:00",
       "arr": "00:00 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى القللى"
      },
      {
       "dep": "15:00",
       "arr": "00:00 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى صقر قريش"
      },
      {
       "dep": "15:00",
       "arr": "00:00 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى أحمد حلمي"
      },
      {
       "dep": "15:00",
       "arr": "00:00 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى مدينة نصر"
      },
      {
       "dep": "20:00",
       "arr": "05:00 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى القللى"
      },
      {
       "dep": "20:00",
       "arr": "05:00 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى صقر قريش"
      },
      {
       "dep": "20:00",
       "arr": "05:00 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى أحمد حلمي"
      },
      {
       "dep": "20:00",
       "arr": "05:00 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى مدينة نصر"
      },
      {
       "dep": "23:30",
       "arr": "08:30 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى القللى"
      },
      {
       "dep": "23:30",
       "arr": "08:30 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى صقر قريش"
      },
      {
       "dep": "23:30",
       "arr": "08:30 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى أحمد حلمي"
      },
      {
       "dep": "23:30",
       "arr": "08:30 (اليوم التالي)",
       "dur": "9س",
       "type": "اتوبيس",
       "group": "bus",
       "price": "520 ج",
       "note": "من الاقصر إلى مدينة نصر"
      }
     ]
    },
    {
     "id": "superjet-official",
     "companyId": "superjet",
     "mode": "bus",
     "label": "رحلات سوبر جيت (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من موقع سوبر جيت الرسمي. المواعيد ممكن تتغير.",
     "source": [
      "s-superjet-operator"
     ],
     "groups": [
      {
       "id": "s1",
       "label": "5 نجوم"
      },
      {
       "id": "s2",
       "label": "رويال ستارز"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "23:15",
       "arr": "03:45",
       "dur": "4س 30د",
       "type": "5 نجوم",
       "price": "647.36 ج",
       "note": "من محطة سكة حديد الأقصر إلى مراد",
       "group": "s1"
      },
      {
       "dep": "23:15",
       "arr": "04:15",
       "dur": "5س",
       "type": "5 نجوم",
       "price": "647.36 ج",
       "note": "من محطة سكة حديد الأقصر إلى ميدان رمسيس",
       "group": "s1"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-aswan",
   "from": "القاهرة",
   "to": "أسوان",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      },
      {
       "id": "talgo",
       "label": "تالجو"
      }
     ],
     "classes": [
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 250
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 320
        },
        {
         "cls": "أولى مكيفة",
         "egp": 490
        },
        {
         "cls": "PRI VIP",
         "egp": 700
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 550
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 150
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "تالجو",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 750
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "00:05",
       "arr": "14:20",
       "dur": "14س 15د",
       "type": "ثالثة مكيفة",
       "no": "1010",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "00:20",
       "arr": "13:20",
       "dur": "13س 00د",
       "type": "خاص",
       "no": "1902",
       "group": "special",
       "price": "ثانية مكيفة 320"
      },
      {
       "dep": "00:50",
       "arr": "13:30",
       "dur": "12س 40د",
       "type": "ثالثة مكيفة",
       "no": "3006",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "08:00",
       "arr": "22:25",
       "dur": "14س 25د",
       "type": "خاص",
       "no": "980",
       "group": "special",
       "price": "أولى مكيفة 490 / ثانية مكيفة 320"
      },
      {
       "dep": "08:40",
       "arr": "22:35",
       "dur": "13س 55د",
       "type": "ثالثة مكيفة",
       "no": "3008",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "09:00",
       "arr": "02:05",
       "dur": "17س 05د",
       "type": "ثالثة تهوية",
       "no": "80",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      },
      {
       "dep": "09:30",
       "arr": "23:10",
       "dur": "13س 40د",
       "type": "ثالثة مكيفة",
       "no": "1004",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "10:00",
       "arr": "22:55",
       "dur": "12س 55د",
       "type": "خاص",
       "no": "2010",
       "group": "special",
       "price": "أولى مكيفة 490 / ثانية مكيفة 320 / PRI VIP 700"
      },
      {
       "dep": "12:00",
       "arr": "02:25",
       "dur": "14س 25د",
       "type": "خاص",
       "no": "982",
       "group": "special",
       "price": "أولى مكيفة 490 / ثانية مكيفة 320"
      },
      {
       "dep": "15:30",
       "arr": "07:40",
       "dur": "16س 10د",
       "type": "ثالثة تهوية",
       "no": "164",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      },
      {
       "dep": "17:15",
       "arr": "06:00",
       "dur": "12س 45د",
       "type": "خاص",
       "no": "2006",
       "group": "special",
       "price": "ثانية مكيفة 550"
      },
      {
       "dep": "17:30",
       "arr": "06:20",
       "dur": "12س 50د",
       "type": "ثالثة مكيفة",
       "no": "2012",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "18:00",
       "arr": "10:45",
       "dur": "16س 45د",
       "type": "ثالثة تهوية",
       "no": "188",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      },
      {
       "dep": "18:50",
       "arr": "08:35",
       "dur": "13س 45د",
       "type": "ثالثة تهوية",
       "no": "1014",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      },
      {
       "dep": "19:00",
       "arr": "06:40",
       "dur": "11س 40د",
       "type": "تالجو",
       "no": "2030",
       "group": "talgo",
       "price": "ثانية مكيفة 750"
      },
      {
       "dep": "19:10",
       "arr": "07:50",
       "dur": "12س 40د",
       "type": "ثالثة مكيفة",
       "no": "988",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "20:20",
       "arr": "11:15",
       "dur": "14س 55د",
       "type": "ثالثة مكيفة",
       "no": "1012",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "21:00",
       "arr": "09:40",
       "dur": "12س 40د",
       "type": "خاص",
       "no": "2014",
       "group": "special",
       "price": "ثانية مكيفة 550"
      },
      {
       "dep": "22:10",
       "arr": "13:50",
       "dur": "15س 40د",
       "type": "ثالثة تهوية",
       "no": "90",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      },
      {
       "dep": "22:20",
       "arr": "12:00",
       "dur": "13س 40د",
       "type": "خاص",
       "no": "1088",
       "group": "special",
       "price": "ثانية مكيفة 550"
      },
      {
       "dep": "23:15",
       "arr": "12:30",
       "dur": "13س 15د",
       "type": "ثالثة تهوية",
       "no": "1008",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      }
     ]
    }
   ]
  },
  {
   "id": "aswan-cairo",
   "from": "أسوان",
   "to": "القاهرة",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      },
      {
       "id": "talgo",
       "label": "تالجو"
      }
     ],
     "classes": [
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 150
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 250
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "أولى مكيفة",
         "egp": 490
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 320
        },
        {
         "cls": "PRI VIP",
         "egp": 700
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 550
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "تالجو",
       "prices": [
        {
         "cls": "أولى مكيفة",
         "egp": 1000
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 750
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "00:10",
       "arr": "17:15",
       "dur": "17س 05د",
       "type": "ثالثة تهوية",
       "no": "833",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      },
      {
       "dep": "04:10",
       "arr": "16:45",
       "dur": "12س 35د",
       "type": "ثالثة مكيفة",
       "no": "3025",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "04:30",
       "arr": "21:20",
       "dur": "16س 50د",
       "type": "ثالثة مكيفة",
       "no": "81",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "05:15",
       "arr": "18:05",
       "dur": "12س 50د",
       "type": "خاص",
       "no": "2011",
       "group": "special",
       "price": "أولى مكيفة 490 / ثانية مكيفة 320 / PRI VIP 700"
      },
      {
       "dep": "05:30",
       "arr": "19:40",
       "dur": "14س 10د",
       "type": "خاص",
       "no": "981",
       "group": "special",
       "price": "أولى مكيفة 490 / ثانية مكيفة 320"
      },
      {
       "dep": "07:30",
       "arr": "21:45",
       "dur": "14س 15د",
       "type": "خاص",
       "no": "983",
       "group": "special",
       "price": "أولى مكيفة 490 / ثانية مكيفة 320"
      },
      {
       "dep": "10:00",
       "arr": "22:35",
       "dur": "12س 35د",
       "type": "ثالثة مكيفة",
       "no": "3007",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "12:30",
       "arr": "03:45",
       "dur": "15س 15د",
       "type": "ثالثة تهوية",
       "no": "163",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      },
      {
       "dep": "13:30",
       "arr": "04:00",
       "dur": "14س 30د",
       "type": "ثالثة تهوية",
       "no": "1013",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      },
      {
       "dep": "14:05",
       "arr": "03:10",
       "dur": "13س 05د",
       "type": "ثالثة مكيفة",
       "no": "2013",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "15:15",
       "arr": "04:10",
       "dur": "12س 55د",
       "type": "خاص",
       "no": "2007",
       "group": "special",
       "price": "ثانية مكيفة 550"
      },
      {
       "dep": "16:00",
       "arr": "04:25",
       "dur": "12س 25د",
       "type": "خاص",
       "no": "2015",
       "group": "special",
       "price": "ثانية مكيفة 550"
      },
      {
       "dep": "16:50",
       "arr": "04:50",
       "dur": "12س 00د",
       "type": "خاص",
       "no": "1091",
       "group": "special",
       "price": "PRI VIP 700"
      },
      {
       "dep": "17:00",
       "arr": "05:55",
       "dur": "12س 55د",
       "type": "ثالثة مكيفة",
       "no": "1903",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "17:30",
       "arr": "08:00",
       "dur": "14س 30د",
       "type": "ثالثة تهوية",
       "no": "1015",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      },
      {
       "dep": "18:10",
       "arr": "06:40",
       "dur": "12س 30د",
       "type": "خاص",
       "no": "2009",
       "group": "special",
       "price": "ثانية مكيفة 320"
      },
      {
       "dep": "19:00",
       "arr": "07:05",
       "dur": "12س 05د",
       "type": "تالجو",
       "no": "2031",
       "group": "talgo",
       "price": "أولى مكيفة 1000 / ثانية مكيفة 750"
      },
      {
       "dep": "19:20",
       "arr": "08:10",
       "dur": "12س 50د",
       "type": "ثالثة مكيفة",
       "no": "1009",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "19:30",
       "arr": "10:55",
       "dur": "15س 25د",
       "type": "ثالثة تهوية",
       "no": "187",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      },
      {
       "dep": "20:45",
       "arr": "09:55",
       "dur": "13س 10د",
       "type": "خاص",
       "no": "997",
       "group": "special",
       "price": "ثانية مكيفة 320 / PRI VIP 700"
      },
      {
       "dep": "21:05",
       "arr": "11:05",
       "dur": "14س 00د",
       "type": "خاص",
       "no": "89",
       "group": "special",
       "price": "ثانية مكيفة 320"
      },
      {
       "dep": "23:00",
       "arr": "11:40",
       "dur": "12س 40د",
       "type": "خاص",
       "no": "989",
       "group": "special",
       "price": "أولى مكيفة 490 / ثانية مكيفة 320"
      },
      {
       "dep": "23:20",
       "arr": "13:20",
       "dur": "14س 00د",
       "type": "ثالثة مكيفة",
       "no": "1011",
       "group": "ac",
       "price": "ثالثة مكيفة 250"
      },
      {
       "dep": "23:30",
       "arr": "14:55",
       "dur": "15س 25د",
       "type": "ثالثة تهوية",
       "no": "91",
       "group": "vent",
       "price": "ثالثة تهوية 150"
      }
     ]
    },
    {
     "id": "superjet-official",
     "companyId": "superjet",
     "mode": "bus",
     "label": "رحلات سوبر جيت (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من موقع سوبر جيت الرسمي. المواعيد ممكن تتغير.",
     "source": [
      "s-superjet-operator"
     ],
     "groups": [
      {
       "id": "s1",
       "label": "5 نجوم"
      },
      {
       "id": "s2",
       "label": "رويال ستارز"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "17:30",
       "arr": "03:45",
       "dur": "10س 15د",
       "type": "5 نجوم",
       "price": "809.19 ج",
       "note": "من أسوان - سعد زغلول إلى مراد",
       "group": "s1"
      },
      {
       "dep": "17:30",
       "arr": "04:15",
       "dur": "10س 45د",
       "type": "5 نجوم",
       "price": "809.19 ج",
       "note": "من أسوان - سعد زغلول إلى ميدان رمسيس",
       "group": "s1"
      }
     ]
    }
   ]
  },
  {
   "id": "alex-cairo",
   "from": "الإسكندرية",
   "to": "القاهرة",
   "offers": [
    {
     "id": "enr-official",
     "companyId": "enr",
     "mode": "train",
     "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
     "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي. المواعيد ممكن تتغير من يوم لتاني.",
     "source": [
      "s-enr"
     ],
     "groups": [
      {
       "id": "ac",
       "label": "مكيف"
      },
      {
       "id": "vent",
       "label": "تهوية"
      },
      {
       "id": "special",
       "label": "خاص"
      },
      {
       "id": "talgo",
       "label": "تالجو"
      }
     ],
     "classes": [
      {
       "name": "ثالثة تهوية",
       "prices": [
        {
         "cls": "ثالثة تهوية",
         "egp": 65
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "خاص",
       "prices": [
        {
         "cls": "ثانية مكيفة",
         "egp": 200
        },
        {
         "cls": "أولى مكيفة",
         "egp": 220
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 170
        },
        {
         "cls": "PRI VIP",
         "egp": 300
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة مكيفة",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 90
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "تالجو",
       "prices": [
        {
         "cls": "أولى مكيفة",
         "egp": 500
        },
        {
         "cls": "ثانية مكيفة",
         "egp": 300
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      },
      {
       "name": "ثالثة مكيفة بحري",
       "prices": [
        {
         "cls": "ثالثة مكيفة",
         "egp": 90
        }
       ],
       "note": "نوع القطار زي ما هو مكتوب في موقع الحجز"
      }
     ],
     "trips": [
      {
       "dep": "02:20",
       "arr": "06:30",
       "dur": "4س 10د",
       "type": "ثالثة تهوية",
       "no": "2",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "03:05",
       "arr": "06:55",
       "dur": "3س 50د",
       "type": "ثالثة تهوية",
       "no": "1108",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "04:45",
       "arr": "07:15",
       "dur": "2س 30د",
       "type": "خاص",
       "no": "926",
       "group": "special",
       "price": "ثانية مكيفة 200"
      },
      {
       "dep": "05:00",
       "arr": "08:20",
       "dur": "3س 20د",
       "type": "خاص",
       "no": "1904",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "05:10",
       "arr": "09:15",
       "dur": "4س 05د",
       "type": "ثالثة تهوية",
       "no": "8",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "05:45",
       "arr": "08:30",
       "dur": "2س 45د",
       "type": "ثالثة مكيفة",
       "no": "3008",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "06:00",
       "arr": "09:25",
       "dur": "3س 25د",
       "type": "خاص",
       "no": "902",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "07:00",
       "arr": "09:35",
       "dur": "2س 35د",
       "type": "تالجو",
       "no": "2022",
       "group": "talgo",
       "price": "أولى مكيفة 500 / ثانية مكيفة 300"
      },
      {
       "dep": "07:15",
       "arr": "09:45",
       "dur": "2س 30د",
       "type": "خاص",
       "no": "906",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "07:25",
       "arr": "10:25",
       "dur": "3س 00د",
       "type": "ثالثة تهوية",
       "no": "158",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "08:00",
       "arr": "11:00",
       "dur": "3س 00د",
       "type": "ثالثة مكيفة بحري",
       "no": "14",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "08:15",
       "arr": "11:20",
       "dur": "3س 05د",
       "type": "خاص",
       "no": "900",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "09:15",
       "arr": "12:10",
       "dur": "2س 55د",
       "type": "ثالثة مكيفة بحري",
       "no": "3024",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "09:25",
       "arr": "13:35",
       "dur": "4س 10د",
       "type": "ثالثة تهوية",
       "no": "1212",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "10:00",
       "arr": "12:40",
       "dur": "2س 40د",
       "type": "خاص",
       "no": "910",
       "group": "special",
       "price": "ثانية مكيفة 200"
      },
      {
       "dep": "10:20",
       "arr": "14:20",
       "dur": "4س 00د",
       "type": "ثالثة تهوية",
       "no": "132",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "11:00",
       "arr": "13:55",
       "dur": "2س 55د",
       "type": "خاص",
       "no": "912",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "12:00",
       "arr": "15:15",
       "dur": "3س 15د",
       "type": "ثالثة تهوية",
       "no": "164",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "13:00",
       "arr": "16:20",
       "dur": "3س 20د",
       "type": "خاص",
       "no": "914",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "14:00",
       "arr": "16:30",
       "dur": "2س 30د",
       "type": "تالجو",
       "no": "2024",
       "group": "talgo",
       "price": "أولى مكيفة 500 / ثانية مكيفة 300"
      },
      {
       "dep": "14:30",
       "arr": "18:40",
       "dur": "4س 10د",
       "type": "ثالثة تهوية",
       "no": "24",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "15:00",
       "arr": "17:30",
       "dur": "2س 30د",
       "type": "خاص",
       "no": "916",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170 / PRI VIP 300"
      },
      {
       "dep": "15:30",
       "arr": "18:50",
       "dur": "3س 20د",
       "type": "خاص",
       "no": "922",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "15:40",
       "arr": "19:00",
       "dur": "3س 20د",
       "type": "ثالثة مكيفة",
       "no": "196",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "17:10",
       "arr": "22:20",
       "dur": "5س 10د",
       "type": "ثالثة تهوية",
       "no": "118",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "17:50",
       "arr": "20:35",
       "dur": "2س 45د",
       "type": "خاص",
       "no": "88",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "18:20",
       "arr": "22:25",
       "dur": "4س 05د",
       "type": "ثالثة تهوية",
       "no": "32",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "18:50",
       "arr": "21:20",
       "dur": "2س 30د",
       "type": "تالجو",
       "no": "2026",
       "group": "talgo",
       "price": "أولى مكيفة 500 / ثانية مكيفة 300"
      },
      {
       "dep": "19:00",
       "arr": "21:50",
       "dur": "2س 50د",
       "type": "خاص",
       "no": "928",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "19:20",
       "arr": "22:00",
       "dur": "2س 40د",
       "type": "خاص",
       "no": "1088",
       "group": "special",
       "price": "ثانية مكيفة 200"
      },
      {
       "dep": "19:30",
       "arr": "22:15",
       "dur": "2س 45د",
       "type": "ثالثة مكيفة بحري",
       "no": "1130",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "19:50",
       "arr": "22:55",
       "dur": "3س 05د",
       "type": "ثالثة تهوية",
       "no": "1008",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "20:00",
       "arr": "22:40",
       "dur": "2س 40د",
       "type": "خاص",
       "no": "2008",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "20:10",
       "arr": "23:35",
       "dur": "3س 25د",
       "type": "خاص",
       "no": "1902",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      },
      {
       "dep": "20:20",
       "arr": "00:15",
       "dur": "3س 55د",
       "type": "ثالثة تهوية",
       "no": "28",
       "group": "vent",
       "price": "ثالثة تهوية 65"
      },
      {
       "dep": "21:45",
       "arr": "00:25",
       "dur": "2س 40د",
       "type": "ثالثة مكيفة",
       "no": "3006",
       "group": "ac",
       "price": "ثالثة مكيفة 90"
      },
      {
       "dep": "22:15",
       "arr": "00:50",
       "dur": "2س 35د",
       "type": "خاص",
       "no": "934",
       "group": "special",
       "price": "أولى مكيفة 220 / ثانية مكيفة 170"
      }
     ]
    },
    {
     "id": "gobus-official",
     "companyId": "gobus",
     "mode": "bus",
     "label": "جو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص الرسمي. وقت الوصول تقريبي زي ما هو مكتوب في الموقع.",
     "source": [
      "s-gobus-site"
     ],
     "groups": [
      {
       "id": "bus",
       "label": "أتوبيس"
      },
      {
       "id": "mini",
       "label": "جو ميني"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "00:30",
       "arr": "04:00",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "360 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "00:30",
       "arr": "04:00",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "380 ج",
       "note": "من سيدي جابر _ سموحة إلى محطة مدينه نصر"
      },
      {
       "dep": "00:30",
       "arr": "04:00",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "360 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "00:30",
       "arr": "04:00",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "01:00",
       "arr": "04:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى محطة مدينه نصر"
      },
      {
       "dep": "01:30",
       "arr": "05:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من الكيلو 21 إلى محطة مدينه نصر"
      },
      {
       "dep": "04:00",
       "arr": "07:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من سيدي جابر _ سموحة إلى عبد المنعم رياض"
      },
      {
       "dep": "04:00",
       "arr": "07:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "04:00",
       "arr": "07:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من سيدي جابر _ سموحة إلى محطة مدينه نصر"
      },
      {
       "dep": "04:30",
       "arr": "08:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى عبد المنعم رياض"
      },
      {
       "dep": "04:30",
       "arr": "08:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى التجمع الخامس"
      },
      {
       "dep": "04:30",
       "arr": "08:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى محطة مدينه نصر"
      },
      {
       "dep": "04:30",
       "arr": "08:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى عبد المنعم رياض"
      },
      {
       "dep": "04:30",
       "arr": "08:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من ميامى إلى رمسيس"
      },
      {
       "dep": "04:30",
       "arr": "08:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى مكتب نادي السكة"
      },
      {
       "dep": "04:40",
       "arr": "08:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من ميامى إلى التجمع الخامس"
      },
      {
       "dep": "04:40",
       "arr": "08:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من ميامى إلى مدينة الرحاب"
      },
      {
       "dep": "04:40",
       "arr": "08:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "390 ج",
       "note": "من ميامى إلى مدينتي"
      },
      {
       "dep": "05:00",
       "arr": "08:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من ميامى إلى التجمع الخامس"
      },
      {
       "dep": "05:00",
       "arr": "08:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من ميامى إلى مدينة الرحاب"
      },
      {
       "dep": "05:10",
       "arr": "08:40",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى عبد المنعم رياض"
      },
      {
       "dep": "05:10",
       "arr": "08:40",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من سيدي جابر _ سموحة إلى رمسيس"
      },
      {
       "dep": "05:10",
       "arr": "08:40",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى مكتب نادي السكة"
      },
      {
       "dep": "05:15",
       "arr": "08:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "05:15",
       "arr": "08:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "05:15",
       "arr": "08:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "375 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "05:35",
       "arr": "09:05",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "05:35",
       "arr": "09:05",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "05:40",
       "arr": "09:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من ميامى إلى التجمع الخامس"
      },
      {
       "dep": "05:40",
       "arr": "09:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من ميامى إلى مدينة الرحاب"
      },
      {
       "dep": "05:40",
       "arr": "09:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "390 ج",
       "note": "من ميامى إلى مدينتي"
      },
      {
       "dep": "06:15",
       "arr": "09:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "06:15",
       "arr": "09:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "06:15",
       "arr": "09:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "375 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "06:20",
       "arr": "09:50",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى عبد المنعم رياض"
      },
      {
       "dep": "06:20",
       "arr": "09:50",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "365 ج",
       "note": "من ميامى إلى رمسيس"
      },
      {
       "dep": "06:20",
       "arr": "09:50",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى مكتب نادي السكة"
      },
      {
       "dep": "06:30",
       "arr": "10:00",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من سيدي جابر _ سموحة إلى عبد المنعم رياض"
      },
      {
       "dep": "06:30",
       "arr": "10:00",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "06:30",
       "arr": "10:00",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من سيدي جابر _ سموحة إلى محطة مدينه نصر"
      },
      {
       "dep": "06:45",
       "arr": "10:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "06:45",
       "arr": "10:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "06:45",
       "arr": "10:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "07:00",
       "arr": "10:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى عبد المنعم رياض"
      },
      {
       "dep": "07:00",
       "arr": "10:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "350 ج",
       "note": "من سيدي جابر _ سموحة إلى رمسيس"
      },
      {
       "dep": "07:00",
       "arr": "10:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى مكتب نادي السكة"
      },
      {
       "dep": "07:00",
       "arr": "10:30",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محرم بك إلى عبد المنعم رياض"
      },
      {
       "dep": "07:00",
       "arr": "10:30",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محرم بك إلى التجمع الخامس"
      },
      {
       "dep": "07:00",
       "arr": "10:30",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محرم بك إلى محطة مدينه نصر"
      },
      {
       "dep": "08:15",
       "arr": "11:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى عبد المنعم رياض"
      },
      {
       "dep": "08:15",
       "arr": "11:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى مكتب نادي السكة"
      },
      {
       "dep": "08:55",
       "arr": "12:25",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى عبد المنعم رياض"
      },
      {
       "dep": "08:55",
       "arr": "12:25",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى مكتب نادي السكة"
      },
      {
       "dep": "10:30",
       "arr": "14:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى عبد المنعم رياض"
      },
      {
       "dep": "10:30",
       "arr": "14:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى مكتب نادي السكة"
      },
      {
       "dep": "10:31",
       "arr": "14:01",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محرم بك إلى عبد المنعم رياض"
      },
      {
       "dep": "10:31",
       "arr": "14:01",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محرم بك إلى محطة مدينه نصر"
      },
      {
       "dep": "10:31",
       "arr": "14:01",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محرم بك إلى ستودا"
      },
      {
       "dep": "10:35",
       "arr": "14:05",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى السادس من اكتوبر"
      },
      {
       "dep": "10:40",
       "arr": "14:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من ميامى إلى التجمع الخامس"
      },
      {
       "dep": "10:40",
       "arr": "14:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من ميامى إلى مدينة الرحاب"
      },
      {
       "dep": "10:40",
       "arr": "14:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "390 ج",
       "note": "من ميامى إلى مدينتي"
      },
      {
       "dep": "11:05",
       "arr": "14:35",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من الكيلو 21 إلى السادس من اكتوبر"
      },
      {
       "dep": "11:10",
       "arr": "14:40",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى عبد المنعم رياض"
      },
      {
       "dep": "11:10",
       "arr": "14:40",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى مكتب نادي السكة"
      },
      {
       "dep": "11:15",
       "arr": "14:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "11:15",
       "arr": "14:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "11:15",
       "arr": "14:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "375 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "11:30",
       "arr": "15:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "11:30",
       "arr": "15:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "11:40",
       "arr": "15:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من ميامى إلى التجمع الخامس"
      },
      {
       "dep": "11:40",
       "arr": "15:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من ميامى إلى مدينة الرحاب"
      },
      {
       "dep": "11:40",
       "arr": "15:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "390 ج",
       "note": "من ميامى إلى مدينتي"
      },
      {
       "dep": "12:15",
       "arr": "15:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "12:15",
       "arr": "15:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "12:15",
       "arr": "15:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "375 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "12:15",
       "arr": "15:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من سيدي جابر _ سموحة إلى السادس من اكتوبر"
      },
      {
       "dep": "12:40",
       "arr": "16:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "285 ج",
       "note": "من ميامى إلى السادس من اكتوبر"
      },
      {
       "dep": "13:15",
       "arr": "16:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "13:15",
       "arr": "16:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "13:15",
       "arr": "16:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "13:15",
       "arr": "16:45",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "340 ج",
       "note": "من ميامى إلى عبد المنعم رياض"
      },
      {
       "dep": "13:15",
       "arr": "16:45",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "340 ج",
       "note": "من ميامى إلى مكتب نادي السكة"
      },
      {
       "dep": "13:55",
       "arr": "17:25",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "325 ج",
       "note": "من سيدي جابر _ سموحة إلى عبد المنعم رياض"
      },
      {
       "dep": "13:55",
       "arr": "17:25",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "325 ج",
       "note": "من سيدي جابر _ سموحة إلى مكتب نادي السكة"
      },
      {
       "dep": "14:30",
       "arr": "18:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "14:30",
       "arr": "18:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى محطة مدينه نصر"
      },
      {
       "dep": "14:30",
       "arr": "18:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "15:00",
       "arr": "18:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى عبد المنعم رياض"
      },
      {
       "dep": "15:00",
       "arr": "18:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى الجيزة"
      },
      {
       "dep": "15:00",
       "arr": "18:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى محطة مدينه نصر"
      },
      {
       "dep": "15:15",
       "arr": "18:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "15:15",
       "arr": "18:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "15:15",
       "arr": "18:45",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "15:30",
       "arr": "19:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من الكيلو 21 إلى عبد المنعم رياض"
      },
      {
       "dep": "15:30",
       "arr": "19:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من الكيلو 21 إلى الجيزة"
      },
      {
       "dep": "15:30",
       "arr": "19:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من الكيلو 21 إلى محطة مدينه نصر"
      },
      {
       "dep": "16:30",
       "arr": "20:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "16:30",
       "arr": "20:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "16:30",
       "arr": "20:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "16:30",
       "arr": "20:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى عبد المنعم رياض"
      },
      {
       "dep": "16:30",
       "arr": "20:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى التجمع الخامس"
      },
      {
       "dep": "16:30",
       "arr": "20:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى محطة مدينه نصر"
      },
      {
       "dep": "17:00",
       "arr": "20:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من الكيلو 21 إلى عبد المنعم رياض"
      },
      {
       "dep": "17:00",
       "arr": "20:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من الكيلو 21 إلى التجمع الخامس"
      },
      {
       "dep": "17:00",
       "arr": "20:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من الكيلو 21 إلى محطة مدينه نصر"
      },
      {
       "dep": "17:00",
       "arr": "20:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى عبد المنعم رياض"
      },
      {
       "dep": "17:00",
       "arr": "20:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى مكتب نادي السكة"
      },
      {
       "dep": "17:30",
       "arr": "21:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "17:30",
       "arr": "21:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "17:30",
       "arr": "21:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "17:40",
       "arr": "21:10",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى عبد المنعم رياض"
      },
      {
       "dep": "17:40",
       "arr": "21:10",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى مكتب نادي السكة"
      },
      {
       "dep": "17:45",
       "arr": "21:15",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "300 ج",
       "note": "من سيدي جابر _ سموحة إلى السادس من اكتوبر"
      },
      {
       "dep": "18:00",
       "arr": "21:30",
       "dur": "3س 30د",
       "type": "Business Class DD",
       "group": "bus",
       "price": "320 ج",
       "note": "من محرم بك إلى عبد المنعم رياض"
      },
      {
       "dep": "19:00",
       "arr": "22:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "19:00",
       "arr": "22:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "19:00",
       "arr": "22:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "19:00",
       "arr": "22:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى عبد المنعم رياض"
      },
      {
       "dep": "19:00",
       "arr": "22:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من ميامى إلى رمسيس"
      },
      {
       "dep": "19:00",
       "arr": "22:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى مكتب نادي السكة"
      },
      {
       "dep": "19:30",
       "arr": "23:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى عبد المنعم رياض"
      },
      {
       "dep": "19:30",
       "arr": "23:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى الجيزة"
      },
      {
       "dep": "19:30",
       "arr": "23:00",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من محرم بك إلى محطة مدينه نصر"
      },
      {
       "dep": "19:40",
       "arr": "23:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى عبد المنعم رياض"
      },
      {
       "dep": "19:40",
       "arr": "23:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من سيدي جابر _ سموحة إلى رمسيس"
      },
      {
       "dep": "19:40",
       "arr": "23:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى مكتب نادي السكة"
      },
      {
       "dep": "20:00",
       "arr": "23:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من الكيلو 21 إلى عبد المنعم رياض"
      },
      {
       "dep": "20:00",
       "arr": "23:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من الكيلو 21 إلى الجيزة"
      },
      {
       "dep": "20:00",
       "arr": "23:30",
       "dur": "3س 30د",
       "type": "Super Go D",
       "group": "bus",
       "price": "280 ج",
       "note": "من الكيلو 21 إلى محطة مدينه نصر"
      },
      {
       "dep": "20:30",
       "arr": "00:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "20:30",
       "arr": "00:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "20:30",
       "arr": "00:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "20:30",
       "arr": "00:00",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محرم بك إلى عبد المنعم رياض"
      },
      {
       "dep": "20:30",
       "arr": "00:00",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محرم بك إلى التجمع الخامس"
      },
      {
       "dep": "20:30",
       "arr": "00:00",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محرم بك إلى محطة مدينه نصر"
      },
      {
       "dep": "22:00",
       "arr": "01:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "22:00",
       "arr": "01:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "22:00",
       "arr": "01:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "22:00",
       "arr": "01:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى عبد المنعم رياض"
      },
      {
       "dep": "22:00",
       "arr": "01:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "365 ج",
       "note": "من ميامى إلى رمسيس"
      },
      {
       "dep": "22:00",
       "arr": "01:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من ميامى إلى مكتب نادي السكة"
      },
      {
       "dep": "22:30",
       "arr": "02:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "22:30",
       "arr": "02:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "22:30",
       "arr": "02:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "22:40",
       "arr": "02:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى عبد المنعم رياض"
      },
      {
       "dep": "22:40",
       "arr": "02:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من سيدي جابر _ سموحة إلى رمسيس"
      },
      {
       "dep": "22:40",
       "arr": "02:10",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "335 ج",
       "note": "من سيدي جابر _ سموحة إلى مكتب نادي السكة"
      },
      {
       "dep": "22:45",
       "arr": "02:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "22:45",
       "arr": "02:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "355 ج",
       "note": "من سيدي جابر _ سموحة إلى محطة مدينه نصر"
      },
      {
       "dep": "22:45",
       "arr": "02:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "22:45",
       "arr": "02:15",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "23:00",
       "arr": "02:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى التجمع الخامس"
      },
      {
       "dep": "23:00",
       "arr": "02:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "370 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينة الرحاب"
      },
      {
       "dep": "23:00",
       "arr": "02:30",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "400 ج",
       "note": "من سيدي جابر _ سموحة إلى مدينتي"
      },
      {
       "dep": "23:00",
       "arr": "02:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "340 ج",
       "note": "من ميامى إلى عبد المنعم رياض"
      },
      {
       "dep": "23:00",
       "arr": "02:30",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "340 ج",
       "note": "من ميامى إلى مكتب نادي السكة"
      },
      {
       "dep": "23:30",
       "arr": "03:00",
       "dur": "3س 30د",
       "type": "GoMini",
       "group": "mini",
       "price": "350 ج",
       "note": "من سيدي جابر _ سموحة إلى السادس من اكتوبر"
      },
      {
       "dep": "23:30",
       "arr": "03:00",
       "dur": "3س 30د",
       "type": "Elite Business Class M",
       "group": "bus",
       "price": "350 ج",
       "note": "من محرم بك إلى محطة مدينه نصر"
      },
      {
       "dep": "23:40",
       "arr": "03:10",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "325 ج",
       "note": "من سيدي جابر _ سموحة إلى عبد المنعم رياض"
      },
      {
       "dep": "23:40",
       "arr": "03:10",
       "dur": "3س 30د",
       "type": "GoMini (توفير)",
       "group": "mini",
       "price": "325 ج",
       "note": "من سيدي جابر _ سموحة إلى مكتب نادي السكة"
      }
     ]
    },
    {
     "id": "bluebus-official",
     "companyId": "bluebus",
     "mode": "bus",
     "label": "بلو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من موقع بلو باص الرسمي.",
     "source": [
      "s-bluebus-site"
     ],
     "groups": [
      {
       "id": "c3",
       "label": "First Class"
      },
      {
       "id": "c4",
       "label": "Business Class"
      },
      {
       "id": "c5",
       "label": "Comfort Class"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "09:00",
       "arr": "12:30",
       "dur": "3س 30د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "283 ج",
       "note": "من محرم بك إلى المعادي (إمارات مصر)"
      },
      {
       "dep": "15:30",
       "arr": "19:00",
       "dur": "3س 30د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "283 ج",
       "note": "من محرم بك إلى رمسيس الجديدة"
      },
      {
       "dep": "15:30",
       "arr": "19:30",
       "dur": "4س",
       "type": "Comfort Class",
       "group": "c5",
       "price": "283 ج",
       "note": "من محرم بك إلى نادي السكة"
      },
      {
       "dep": "23:00",
       "arr": "01:45 (اليوم التالي)",
       "dur": "2س 45د",
       "type": "First Class",
       "group": "c3",
       "price": "523 ج",
       "note": "من محرم بك إلى المعادي (إمارات مصر)"
      },
      {
       "dep": "23:00",
       "arr": "01:45 (اليوم التالي)",
       "dur": "2س 45د",
       "type": "Business Class",
       "group": "c4",
       "price": "391 ج",
       "note": "من محرم بك إلى المعادي (إمارات مصر)"
      },
      {
       "dep": "23:59",
       "arr": "02:45 (اليوم التالي)",
       "dur": "2س 46د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "283 ج",
       "note": "من محرم بك إلى المعادي (إمارات مصر)"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-qena",
   "from": "القاهرة",
   "to": "قنا",
   "offers": [
    {
     "id": "bluebus-official",
     "companyId": "bluebus",
     "mode": "bus",
     "label": "بلو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من موقع بلو باص الرسمي.",
     "source": [
      "s-bluebus-site"
     ],
     "groups": [
      {
       "id": "c3",
       "label": "First Class"
      },
      {
       "id": "c4",
       "label": "Business Class"
      },
      {
       "id": "c5",
       "label": "Comfort Class"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "01:15",
       "arr": "09:00",
       "dur": "7س 45د",
       "type": "First Class",
       "group": "c3",
       "price": "1190 ج",
       "note": "من رمسيس الجديدة إلى قنا (قفط)"
      },
      {
       "dep": "01:15",
       "arr": "09:00",
       "dur": "7س 45د",
       "type": "Business Class",
       "group": "c4",
       "price": "866 ج",
       "note": "من رمسيس الجديدة إلى قنا (قفط)"
      },
      {
       "dep": "01:45",
       "arr": "09:00",
       "dur": "7س 15د",
       "type": "First Class",
       "group": "c3",
       "price": "1190 ج",
       "note": "من نادي السكة إلى قنا (قفط)"
      },
      {
       "dep": "01:45",
       "arr": "09:00",
       "dur": "7س 15د",
       "type": "Business Class",
       "group": "c4",
       "price": "866 ج",
       "note": "من نادي السكة إلى قنا (قفط)"
      },
      {
       "dep": "20:45",
       "arr": "05:00 (اليوم التالي)",
       "dur": "8س 15د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "553 ج",
       "note": "من رمسيس الجديدة إلى قنا (قفط)"
      },
      {
       "dep": "21:15",
       "arr": "05:00 (اليوم التالي)",
       "dur": "7س 45د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "553 ج",
       "note": "من نادي السكة إلى قنا (قفط)"
      }
     ]
    },
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "22:15",
       "price": "350 ج",
       "note": "من العتبة - قنا"
      },
      {
       "dep": "22:30",
       "price": "350 ج",
       "note": "من رمسيس (المجمع الخدمي) - قنا"
      },
      {
       "dep": "23:00",
       "price": "350 ج",
       "note": "من مدينة نصر - قنا"
      },
      {
       "dep": "23:30",
       "price": "350 ج",
       "note": "من صقر قريش - قنا"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-sohag",
   "from": "القاهرة",
   "to": "سوهاج",
   "offers": [
    {
     "id": "bluebus-official",
     "companyId": "bluebus",
     "mode": "bus",
     "label": "بلو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من موقع بلو باص الرسمي.",
     "source": [
      "s-bluebus-site"
     ],
     "groups": [
      {
       "id": "c5",
       "label": "Comfort Class"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "00:01",
       "arr": "08:30",
       "dur": "8س 29د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "481 ج",
       "note": "من رمسيس الجديدة إلى سوهاج (الري)"
      },
      {
       "dep": "00:30",
       "arr": "08:30",
       "dur": "8س",
       "type": "Comfort Class",
       "group": "c5",
       "price": "481 ج",
       "note": "من نادي السكة إلى سوهاج (الري)"
      }
     ]
    }
   ]
  },
  {
   "id": "sohag-cairo",
   "from": "سوهاج",
   "to": "القاهرة",
   "offers": [
    {
     "id": "bluebus-official",
     "companyId": "bluebus",
     "mode": "bus",
     "label": "بلو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من موقع بلو باص الرسمي.",
     "source": [
      "s-bluebus-site"
     ],
     "groups": [
      {
       "id": "c5",
       "label": "Comfort Class"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "00:30",
       "arr": "07:15",
       "dur": "6س 45د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "481 ج",
       "note": "من سوهاج (دار الطب) إلى نادي السكة"
      },
      {
       "dep": "00:30",
       "arr": "07:45",
       "dur": "7س 15د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "481 ج",
       "note": "من سوهاج (دار الطب) إلى رمسيس الجديدة"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-qus",
   "from": "القاهرة",
   "to": "قوص",
   "offers": [
    {
     "id": "bluebus-official",
     "companyId": "bluebus",
     "mode": "bus",
     "label": "بلو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من موقع بلو باص الرسمي.",
     "source": [
      "s-bluebus-site"
     ],
     "groups": [
      {
       "id": "c3",
       "label": "First Class"
      },
      {
       "id": "c4",
       "label": "Business Class"
      },
      {
       "id": "c5",
       "label": "Comfort Class"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "01:15",
       "arr": "09:30",
       "dur": "8س 15د",
       "type": "First Class",
       "group": "c3",
       "price": "1202 ج",
       "note": "من رمسيس الجديدة إلى قوص"
      },
      {
       "dep": "01:15",
       "arr": "09:30",
       "dur": "8س 15د",
       "type": "Business Class",
       "group": "c4",
       "price": "889 ج",
       "note": "من رمسيس الجديدة إلى قوص"
      },
      {
       "dep": "01:45",
       "arr": "09:30",
       "dur": "7س 45د",
       "type": "First Class",
       "group": "c3",
       "price": "1202 ج",
       "note": "من نادي السكة إلى قوص"
      },
      {
       "dep": "01:45",
       "arr": "09:30",
       "dur": "7س 45د",
       "type": "Business Class",
       "group": "c4",
       "price": "889 ج",
       "note": "من نادي السكة إلى قوص"
      },
      {
       "dep": "20:45",
       "arr": "05:30 (اليوم التالي)",
       "dur": "8س 45د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "565 ج",
       "note": "من رمسيس الجديدة إلى قوص"
      },
      {
       "dep": "21:15",
       "arr": "05:30 (اليوم التالي)",
       "dur": "8س 15د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "565 ج",
       "note": "من نادي السكة إلى قوص"
      }
     ]
    },
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "22:15",
       "price": "350 ج",
       "note": "من العتبة - قوص(كوبرى المخزن )"
      },
      {
       "dep": "22:30",
       "price": "350 ج",
       "note": "من رمسيس (المجمع الخدمي) - قوص(كوبرى المخزن )"
      },
      {
       "dep": "23:00",
       "price": "350 ج",
       "note": "من مدينة نصر - قوص(كوبرى المخزن )"
      },
      {
       "dep": "23:30",
       "price": "350 ج",
       "note": "من صقر قريش - قوص(كوبرى المخزن )"
      }
     ]
    }
   ]
  },
  {
   "id": "giza-hurghada",
   "from": "الجيزة",
   "to": "الغردقة",
   "offers": [
    {
     "id": "bluebus-official",
     "companyId": "bluebus",
     "mode": "bus",
     "label": "بلو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من موقع بلو باص الرسمي.",
     "source": [
      "s-bluebus-site"
     ],
     "groups": [
      {
       "id": "c1",
       "label": "First Prime Class"
      },
      {
       "id": "c2",
       "label": "Business Prime Class"
      },
      {
       "id": "c5",
       "label": "Comfort Class"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "00:01",
       "arr": "07:45",
       "dur": "7س 44د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الجيزة (٦ أكتوبر، الحصري) إلى الغردقة (الأحياء)"
      },
      {
       "dep": "00:01",
       "arr": "08:00",
       "dur": "7س 59د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الجيزة (٦ أكتوبر، الحصري) إلى الغردقة (الوطنية)"
      },
      {
       "dep": "02:00",
       "arr": "09:15",
       "dur": "7س 15د",
       "type": "First Prime Class",
       "group": "c1",
       "price": "1412 ج",
       "note": "من الجيزة (٦ أكتوبر، الحصري) إلى الغردقة (الوطنية)"
      },
      {
       "dep": "02:00",
       "arr": "09:15",
       "dur": "7س 15د",
       "type": "Business Prime Class",
       "group": "c2",
       "price": "1046 ج",
       "note": "من الجيزة (٦ أكتوبر، الحصري) إلى الغردقة (الوطنية)"
      },
      {
       "dep": "11:30",
       "arr": "18:30",
       "dur": "7س",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الجيزة (٦ أكتوبر، الحصري) إلى الغردقة (الوطنية)"
      },
      {
       "dep": "11:30",
       "arr": "18:00",
       "dur": "6س 30د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الجيزة (٦ أكتوبر، الحصري) إلى الغردقة (الأحياء)"
      },
      {
       "dep": "15:00",
       "arr": "23:00",
       "dur": "8س",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الجيزة (٦ أكتوبر، الحصري) إلى الغردقة (الوطنية)"
      },
      {
       "dep": "15:00",
       "arr": "22:45",
       "dur": "7س 45د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الجيزة (٦ أكتوبر، الحصري) إلى الغردقة (الأحياء)"
      }
     ]
    }
   ]
  },
  {
   "id": "hurghada-giza",
   "from": "الغردقة",
   "to": "الجيزة",
   "offers": [
    {
     "id": "bluebus-official",
     "companyId": "bluebus",
     "mode": "bus",
     "label": "بلو باص (من موقع الحجز الرسمي)",
     "note": "الرحلات والأسعار من موقع بلو باص الرسمي.",
     "source": [
      "s-bluebus-site"
     ],
     "groups": [
      {
       "id": "c1",
       "label": "First Prime Class"
      },
      {
       "id": "c2",
       "label": "Business Prime Class"
      },
      {
       "id": "c5",
       "label": "Comfort Class"
      }
     ],
     "classes": [],
     "trips": [
      {
       "dep": "01:30",
       "arr": "10:00",
       "dur": "8س 30د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الغردقة (شارع النصر) إلى الجيزة (٦ أكتوبر، الحصري)"
      },
      {
       "dep": "11:30",
       "arr": "19:45",
       "dur": "8س 15د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الغردقة (شارع النصر) إلى الجيزة"
      },
      {
       "dep": "11:30",
       "arr": "20:30",
       "dur": "9س",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الغردقة (شارع النصر) إلى الجيزة (٦ أكتوبر، الحصري)"
      },
      {
       "dep": "12:00",
       "arr": "19:45",
       "dur": "7س 45د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الغردقة (الوطنية) إلى الجيزة"
      },
      {
       "dep": "13:00",
       "arr": "20:00",
       "dur": "7س",
       "type": "First Prime Class",
       "group": "c1",
       "price": "1412 ج",
       "note": "من الغردقة (شارع النصر) إلى الجيزة (شيل أوت، طريق القاهرة الإسكندرية)"
      },
      {
       "dep": "13:00",
       "arr": "20:00",
       "dur": "7س",
       "type": "Business Prime Class",
       "group": "c2",
       "price": "1046 ج",
       "note": "من الغردقة (شارع النصر) إلى الجيزة (شيل أوت، طريق القاهرة الإسكندرية)"
      },
      {
       "dep": "13:30",
       "arr": "20:00",
       "dur": "6س 30د",
       "type": "First Prime Class",
       "group": "c1",
       "price": "1412 ج",
       "note": "من الغردقة (الوطنية) إلى الجيزة (شيل أوت، طريق القاهرة الإسكندرية)"
      },
      {
       "dep": "13:30",
       "arr": "20:00",
       "dur": "6س 30د",
       "type": "Business Prime Class",
       "group": "c2",
       "price": "1046 ج",
       "note": "من الغردقة (الوطنية) إلى الجيزة (شيل أوت، طريق القاهرة الإسكندرية)"
      },
      {
       "dep": "14:00",
       "arr": "22:00",
       "dur": "8س",
       "type": "First Prime Class",
       "group": "c1",
       "price": "1412 ج",
       "note": "من الغردقة (شارع النصر) إلى الجيزة (٦ أكتوبر، الحصري)"
      },
      {
       "dep": "14:00",
       "arr": "22:00",
       "dur": "8س",
       "type": "Business Prime Class",
       "group": "c2",
       "price": "1046 ج",
       "note": "من الغردقة (شارع النصر) إلى الجيزة (٦ أكتوبر، الحصري)"
      },
      {
       "dep": "14:00",
       "arr": "21:15",
       "dur": "7س 15د",
       "type": "First Prime Class",
       "group": "c1",
       "price": "1412 ج",
       "note": "من الغردقة (شارع النصر) إلى الجيزة"
      },
      {
       "dep": "14:00",
       "arr": "21:15",
       "dur": "7س 15د",
       "type": "Business Prime Class",
       "group": "c2",
       "price": "1046 ج",
       "note": "من الغردقة (شارع النصر) إلى الجيزة"
      },
      {
       "dep": "14:30",
       "arr": "21:15",
       "dur": "6س 45د",
       "type": "First Prime Class",
       "group": "c1",
       "price": "1412 ج",
       "note": "من الغردقة (الوطنية) إلى الجيزة"
      },
      {
       "dep": "14:30",
       "arr": "21:15",
       "dur": "6س 45د",
       "type": "Business Prime Class",
       "group": "c2",
       "price": "1046 ج",
       "note": "من الغردقة (الوطنية) إلى الجيزة"
      },
      {
       "dep": "21:00",
       "arr": "05:45 (اليوم التالي)",
       "dur": "8س 45د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الغردقة (شارع النصر) إلى الجيزة (شيل أوت، طريق القاهرة الإسكندرية)"
      },
      {
       "dep": "21:30",
       "arr": "05:45 (اليوم التالي)",
       "dur": "8س 15د",
       "type": "Comfort Class",
       "group": "c5",
       "price": "600 ج",
       "note": "من الغردقة (الوطنية) إلى الجيزة (شيل أوت، طريق القاهرة الإسكندرية)"
      }
     ]
    }
   ]
  },
  {
   "id": "giza-luxor",
   "from": "الجيزة",
   "to": "الأقصر",
   "offers": [
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "21:45",
       "price": "350 ج",
       "note": "من الجيزة - الاقصر"
      }
     ]
    }
   ]
  },
  {
   "id": "giza-qift",
   "from": "الجيزة",
   "to": "قفط",
   "offers": [
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "21:45",
       "price": "350 ج",
       "note": "من الجيزة - قفط"
      }
     ]
    }
   ]
  },
  {
   "id": "giza-qena",
   "from": "الجيزة",
   "to": "قنا",
   "offers": [
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "21:45",
       "price": "350 ج",
       "note": "من الجيزة - قنا"
      }
     ]
    }
   ]
  },
  {
   "id": "giza-qus",
   "from": "الجيزة",
   "to": "قوص",
   "offers": [
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "21:45",
       "price": "350 ج",
       "note": "من الجيزة - قوص(كوبرى المخزن )"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-kharga",
   "from": "القاهرة",
   "to": "الخارجة",
   "offers": [
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "11:45",
       "price": "350 ج",
       "note": "من العتبة - الخارجة البساتين"
      },
      {
       "dep": "12:00",
       "price": "350 ج",
       "note": "من رمسيس (المجمع الخدمي) - الخارجة البساتين"
      },
      {
       "dep": "12:30",
       "price": "350 ج",
       "note": "من مدينة نصر - الخارجة البساتين"
      },
      {
       "dep": "13:00",
       "price": "350 ج",
       "note": "من صقر قريش - الخارجة البساتين"
      },
      {
       "dep": "21:45",
       "price": "350 ج",
       "note": "من العتبة - الخارجة البساتين"
      },
      {
       "dep": "22:00",
       "price": "350 ج",
       "note": "من رمسيس (المجمع الخدمي) - الخارجة البساتين"
      },
      {
       "dep": "22:30",
       "price": "350 ج",
       "note": "من مدينة نصر - الخارجة البساتين"
      },
      {
       "dep": "23:00",
       "price": "350 ج",
       "note": "من صقر قريش - الخارجة البساتين"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-zaafarana",
   "from": "القاهرة",
   "to": "الزعفرانة",
   "offers": [
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "16:00",
       "price": "220 ج",
       "note": "من العتبة"
      },
      {
       "dep": "16:15",
       "price": "220 ج",
       "note": "من رمسيس (المجمع الخدمي)"
      },
      {
       "dep": "16:45",
       "price": "220 ج",
       "note": "من مدينة نصر"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-hurghada",
   "from": "القاهرة",
   "to": "الغردقة",
   "offers": [
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "16:00",
       "price": "320 ج",
       "note": "من العتبة - الغردقة-الموقف"
      },
      {
       "dep": "16:15",
       "price": "320 ج",
       "note": "من رمسيس (المجمع الخدمي) - الغردقة-الموقف"
      },
      {
       "dep": "16:45",
       "price": "320 ج",
       "note": "من مدينة نصر - الغردقة-الموقف"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-rasgharib",
   "from": "القاهرة",
   "to": "رأس غارب",
   "offers": [
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "16:00",
       "price": "270 ج",
       "note": "من العتبة"
      },
      {
       "dep": "16:15",
       "price": "270 ج",
       "note": "من رمسيس (المجمع الخدمي)"
      },
      {
       "dep": "16:45",
       "price": "270 ج",
       "note": "من مدينة نصر"
      }
     ]
    }
   ]
  },
  {
   "id": "cairo-qift",
   "from": "القاهرة",
   "to": "قفط",
   "offers": [
    {
     "id": "ontime-official",
     "companyId": "ontime",
     "mode": "bus",
     "label": "رحلات أون تايم (من موقع الشركة الرسمي)",
     "note": "الرحلات والأسعار من صفحة البحث في موقع أون تايم الرسمي. الموقع مش بيعرض وقت الوصول.",
     "source": [
      "s-ontime-site"
     ],
     "groups": [],
     "classes": [],
     "trips": [
      {
       "dep": "22:15",
       "price": "350 ج",
       "note": "من العتبة - قفط"
      },
      {
       "dep": "22:30",
       "price": "350 ج",
       "note": "من رمسيس (المجمع الخدمي) - قفط"
      },
      {
       "dep": "23:00",
       "price": "350 ج",
       "note": "من مدينة نصر - قفط"
      },
      {
       "dep": "23:30",
       "price": "350 ج",
       "note": "من صقر قريش - قفط"
      }
     ]
    }
   ]
  }
 ]
};
