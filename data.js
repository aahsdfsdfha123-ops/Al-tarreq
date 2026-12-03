// بيانات دليل "ع الطريق". ده الملف الوحيد اللي بتعدل فيه المحتوى.
//
// الهيكل:
//   routes[]    كل مسار (من مدينة لمدينة). المسار الجديد = عنصر جديد هنا.
//     stations[]  محطات المسار. city: "from" (الانطلاق) أو "to" (الوصول). id لازم يكون مميز جوه المسار.
//     offers[]    عروض الشركات على المسار. كل عرض: companyId (من companies)، mode: "train" أو "bus"،
//                 from/to (أرقام محطات من stations)، trips (الرحلات)، classes (درجات القطار، اختياري)،
//                 groups (فلاتر للرحلات، اختياري. كل رحلة فيها group)، note، source.
//   companies[] الشركات: الاسم والموقع والأرقام. المفتاح id بيتربط بـ companyId في العروض.
//   sources{}   المصادر. كل معلومة بتشاور على مفتاح هنا في source.
//
// status: "reported" (مذكور في مصدر لسه ما اتأكدش)، "conflict" (المصادر مختلفة)، "confirmed" (اتأكد من الشركة).
// وقت الرحلة dep/arr بنظام 24 ساعة. arr ممكن يبقى "" لو مش معروف.
// الملف JavaScript عادي علشان يتفتح بدون سيرفر. وبنفس الشكل ينفع يتحول JSON لتطبيق Flutter.
window.ALA_DATA = {
  "app": {
    "name": "ع الطريق",
    "tagline": "دليل القطارات والأتوبيسات بين المدن",
    "signupEndpoint": "https://api.web3forms.com/submit",
    "signupKey": "3656e6ae-b386-4d4b-9770-b8831b242b18"
  },
  "lastChecked": "2026-12-03",
  "routes": [
    {
      "id": "cairo-alexandria",
      "from": "القاهرة",
      "to": "الإسكندرية",
      "distanceKm": 208,
      "summary": "القطار من ساعتين ونص لأربع ساعات وربع حسب النوع، والأتوبيس تقريباً من ساعتين ونص لثلاث ساعات.",
      "stations": [
        {
          "id": "cai-ramses",
          "city": "from",
          "name": "محطة مصر (رمسيس)",
          "status": "reported",
          "source": "s-ezayarooh"
        },
        {
          "id": "cai-sj-adly",
          "city": "from",
          "name": "سوبر جيت: نادي السكة + 13 محطة في القاهرة",
          "status": "reported",
          "source": "s-youm7-superjet"
        },
        {
          "id": "alx-sidigaber",
          "city": "to",
          "name": "محطة سيدي جابر أو محطة مصر (الرمل)",
          "status": "reported",
          "source": "s-ezayarooh"
        },
        {
          "id": "alx-mahatet-bek",
          "city": "to",
          "name": "موقف محرم بك + 3 محطات",
          "status": "reported",
          "source": "s-youm7-superjet"
        },
        {
          "id": "off-from-off-from",
          "city": "from",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to-off-to",
          "city": "to",
          "name": "الإسكندرية",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "gb-8",
          "city": "from",
          "name": "جو باص: عبد المنعم رياض",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-15",
          "city": "from",
          "name": "جو باص: الجيزة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-87",
          "city": "from",
          "name": "جو باص: التجمع الخامس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-27",
          "city": "from",
          "name": "جو باص: محطة مدينه نصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-670",
          "city": "from",
          "name": "جو باص: ستودا",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-85",
          "city": "from",
          "name": "جو باص: رمسيس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-9",
          "city": "from",
          "name": "جو باص: مكتب نادي السكة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-42",
          "city": "from",
          "name": "جو باص: مدينة الرحاب",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-43",
          "city": "from",
          "name": "جو باص: مدينتي",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-98",
          "city": "from",
          "name": "جو باص: السادس من اكتوبر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-64",
          "city": "to",
          "name": "جو باص: سيدي جابر _ سموحة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-18",
          "city": "to",
          "name": "جو باص: محرم بك",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-635",
          "city": "to",
          "name": "جو باص: الكيلو 21",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-145",
          "city": "to",
          "name": "جو باص: ميامى",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "sj-EGCAICRR",
          "city": "from",
          "name": "سوبر جيت: الطريق الدائري",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAICIN",
          "city": "from",
          "name": "سوبر جيت: موقف الترجمان",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAICIG",
          "city": "from",
          "name": "سوبر جيت: عبد المنعم رياض",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAIKAO",
          "city": "from",
          "name": "سوبر جيت: مراد",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGALEALE",
          "city": "to",
          "name": "سوبر جيت: محرم بك (الإسكندرية)",
          "status": "confirmed",
          "source": "s-superjet-site"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from-off-from"
          ],
          "to": [
            "off-to-off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 65
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "ثالثة مكيفة بحري",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 90
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k3",
              "name": "تالجو",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k4",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 90
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        },
        {
          "id": "enr",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد",
          "status": "reported",
          "from": [
            "cai-ramses"
          ],
          "to": [
            "alx-sidigaber"
          ],
          "classes": [
            {
              "id": "talgo",
              "name": "تالجو",
              "note": "الأسرع، من غير وقوف تقريباً",
              "prices": [
                {
                  "cls": "ثانية مكيفة",
                  "egp": 300
                },
                {
                  "cls": "أولى مكيفة",
                  "egp": 500
                }
              ],
              "status": "conflict",
              "priceNote": "مصادر تانية ذكرت 275 و400، فالسعر مش مؤكد.",
              "source": [
                "s-egypttrains",
                "s-cairo24",
                "s-amwal",
                "s-egyin"
              ]
            },
            {
              "id": "vip",
              "name": "VIP / إسباني / فرنساوي",
              "note": "مكيف، وقوف قليل",
              "prices": [
                {
                  "cls": "ثانية مكيفة",
                  "egp": 170
                },
                {
                  "cls": "أولى مكيفة",
                  "egp": 220
                }
              ],
              "status": "reported",
              "source": [
                "s-egypttrains",
                "s-cairo24"
              ]
            },
            {
              "id": "premium",
              "name": "بريميوم VIP (قطار 905)",
              "note": "رحلة 9 الصبح",
              "prices": [
                {
                  "cls": "VIP",
                  "egp": 300
                }
              ],
              "status": "reported",
              "source": [
                "s-egypttrains",
                "s-cairo24"
              ]
            },
            {
              "id": "abuhol",
              "name": "أبو الهول",
              "note": "مكيف، بعض الرحلات فيها نوم",
              "prices": [
                {
                  "cls": "ثانية مكيفة",
                  "egp": 200
                }
              ],
              "status": "reported",
              "source": [
                "s-egypttrains",
                "s-amwal"
              ]
            },
            {
              "id": "russian-ac",
              "name": "روسي مكيف",
              "note": "ثالثة مكيفة",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 90
                }
              ],
              "status": "reported",
              "source": [
                "s-egypttrains",
                "s-cairo24"
              ]
            },
            {
              "id": "russian",
              "name": "روسي مروحة",
              "note": "الأرخص والأبطأ",
              "prices": [
                {
                  "cls": "ثالثة مروحة",
                  "egp": 65
                }
              ],
              "status": "reported",
              "source": [
                "s-egypttrains"
              ]
            }
          ],
          "groups": [
            {
              "id": "talgo",
              "label": "تالجو"
            },
            {
              "id": "vip",
              "label": "VIP وإسباني"
            },
            {
              "id": "abuhol",
              "label": "أبو الهول"
            },
            {
              "id": "russian",
              "label": "روسي"
            }
          ],
          "trips": [
            {
              "dep": "04:00",
              "arr": "07:50",
              "dur": "3س 50د",
              "type": "روسي",
              "no": "163",
              "group": "russian",
              "price": "ثالثة مروحة 65"
            },
            {
              "dep": "04:35",
              "arr": "07:20",
              "dur": "2س 45د",
              "type": "أبو الهول",
              "no": "2007",
              "group": "abuhol",
              "price": "ثانية مكيفة 200"
            },
            {
              "dep": "05:00",
              "arr": "09:45",
              "dur": "4س 45د",
              "type": "روسي (عن طريق المنوف)",
              "no": "119",
              "group": "russian",
              "price": "ثالثة مروحة 65"
            },
            {
              "dep": "06:00",
              "arr": "09:30",
              "dur": "3س 30د",
              "type": "إسباني مكيف",
              "no": "903",
              "group": "vip",
              "price": "ثانية 170 / أولى 220"
            },
            {
              "dep": "06:20",
              "arr": "10:15",
              "dur": "3س 55د",
              "type": "روسي",
              "no": "7",
              "group": "russian",
              "price": "ثالثة مروحة 65"
            },
            {
              "dep": "07:00",
              "arr": "09:55",
              "dur": "2س 55د",
              "type": "روسي مكيف",
              "no": "1131",
              "group": "russian",
              "price": "ثالثة مكيفة 90"
            },
            {
              "dep": "07:20",
              "arr": "10:05",
              "dur": "2س 45د",
              "type": "أبو الهول + نوم",
              "no": "1083",
              "group": "abuhol",
              "price": "ثانية مكيفة 200",
              "note": "الأحد والخميس بس"
            },
            {
              "dep": "08:00",
              "arr": "10:30",
              "dur": "2س 30د",
              "type": "تالجو",
              "no": "2025",
              "group": "talgo",
              "price": "ثانية 300 / أولى 500"
            },
            {
              "dep": "08:10",
              "arr": "11:15",
              "dur": "3س 05د",
              "type": "VIP",
              "no": "901",
              "group": "vip",
              "price": "ثانية 170 / أولى 220"
            },
            {
              "dep": "08:25",
              "arr": "11:40",
              "dur": "3س 15د",
              "type": "روسي",
              "no": "1015",
              "group": "russian",
              "price": "ثالثة مروحة 65"
            },
            {
              "dep": "08:35",
              "arr": "12:10",
              "dur": "3س 35د",
              "type": "روسي مكيف",
              "no": "1109",
              "group": "russian",
              "price": "ثالثة مكيفة 90"
            },
            {
              "dep": "08:40",
              "arr": "11:20",
              "dur": "2س 40د",
              "type": "أبو الهول + نوم",
              "no": "1089",
              "group": "abuhol",
              "price": "ثانية مكيفة 200",
              "note": "الاثنين والجمعة بس"
            },
            {
              "dep": "09:00",
              "arr": "11:30",
              "dur": "2س 30د",
              "type": "بريميوم + VIP",
              "no": "905",
              "group": "vip",
              "price": "ثانية 170 / أولى 220 / VIP 300"
            },
            {
              "dep": "10:00",
              "arr": "13:05",
              "dur": "3س 05د",
              "type": "VIP",
              "no": "911",
              "group": "vip",
              "price": "ثانية 170 / أولى 220"
            },
            {
              "dep": "10:10",
              "arr": "14:25",
              "dur": "4س 15د",
              "type": "روسي",
              "no": "1211",
              "group": "russian",
              "price": "ثالثة مروحة 65"
            },
            {
              "dep": "11:15",
              "arr": "13:55",
              "dur": "2س 40د",
              "type": "إسباني مكيف",
              "no": "89",
              "group": "vip",
              "price": "ثانية 170 / أولى 220"
            },
            {
              "dep": "12:00",
              "arr": "14:50",
              "dur": "2س 50د",
              "type": "إسباني مكيف",
              "no": "913",
              "group": "vip",
              "price": "ثانية 170 / أولى 220"
            },
            {
              "dep": "12:15",
              "arr": "16:00",
              "dur": "3س 45د",
              "type": "روسي",
              "no": "15",
              "group": "russian",
              "price": "ثالثة مروحة 65"
            },
            {
              "dep": "14:00",
              "arr": "16:30",
              "dur": "2س 30د",
              "type": "تالجو",
              "no": "2023",
              "group": "talgo",
              "price": "ثانية 300 / أولى 500"
            },
            {
              "dep": "14:25",
              "arr": "18:05",
              "dur": "3س 40د",
              "type": "إسباني مكيف",
              "no": "919",
              "group": "vip",
              "price": "ثانية 170 / أولى 220"
            },
            {
              "dep": "15:00",
              "arr": "17:30",
              "dur": "2س 30د",
              "type": "VIP",
              "no": "917",
              "group": "vip",
              "price": "ثانية 170 / أولى 220"
            },
            {
              "dep": "15:10",
              "arr": "18:15",
              "dur": "3س 05د",
              "type": "فرنساوي مكيف",
              "no": "915",
              "group": "vip",
              "price": "ثانية 170 / أولى 220"
            },
            {
              "dep": "15:25",
              "arr": "19:15",
              "dur": "3س 50د",
              "type": "روسي",
              "no": "21",
              "group": "russian",
              "price": "ثالثة مروحة 65"
            },
            {
              "dep": "16:00",
              "arr": "19:25",
              "dur": "3س 25د",
              "type": "إسباني مكيف",
              "no": "923",
              "group": "vip",
              "price": "ثانية 170 / أولى 220"
            },
            {
              "dep": "16:30",
              "arr": "20:50",
              "dur": "4س 20د",
              "type": "روسي",
              "no": "23",
              "group": "russian",
              "price": "ثالثة مروحة 65"
            },
            {
              "dep": "17:00",
              "arr": "19:55",
              "dur": "2س 55د",
              "type": "روسي مكيف",
              "no": "3023",
              "group": "russian",
              "price": "ثالثة مكيفة 90"
            },
            {
              "dep": "18:00",
              "arr": "20:35",
              "dur": "2س 35د",
              "type": "إسباني مكيف",
              "no": "921",
              "group": "vip",
              "price": "ثانية 170 / أولى 220"
            },
            {
              "dep": "19:00",
              "arr": "21:30",
              "dur": "2س 30د",
              "type": "تالجو",
              "no": "2027",
              "group": "talgo",
              "price": "ثانية 300 / أولى 500",
              "note": "مصدر تاني بيذكر 275"
            },
            {
              "dep": "19:10",
              "arr": "21:55",
              "dur": "2س 45د",
              "type": "روسي مكيف",
              "no": "3009",
              "group": "russian",
              "price": "ثالثة مكيفة 90"
            },
            {
              "dep": "19:40",
              "arr": "22:50",
              "dur": "3س 10د",
              "type": "روسي",
              "no": "157",
              "group": "russian",
              "price": "ثالثة مروحة 65"
            }
          ],
          "note": "الجدول ده عينة من موقع تجميعي (egypttrains.com) بتاريخ 1 ديسمبر 2026، مش من السكة الحديد نفسها، وفيه حوالي 37 قطار في اليوم. فيه قطارين تانيين (931 الساعة 20:15 و927 الساعة 21:15) ذكرتهم أموال الغد وما دخلوش الجدول. اتأكد من موقع السكة الحديد قبل ما تحجز.",
          "source": [
            "s-egypttrains",
            "s-cairo24",
            "s-amwal",
            "s-ezayarooh"
          ]
        },
        {
          "id": "superjet",
          "companyId": "superjet",
          "mode": "bus",
          "label": "سوبر جيت",
          "status": "reported",
          "from": [
            "cai-sj-adly"
          ],
          "to": [
            "alx-mahatet-bek"
          ],
          "trips": [
            {
              "dep": "05:00",
              "type": "VIP",
              "price": "225 ج"
            },
            {
              "dep": "06:30",
              "type": "Five Stars",
              "price": "205 ج"
            },
            {
              "dep": "07:30",
              "type": "Five Stars",
              "price": "205 ج"
            },
            {
              "dep": "08:30",
              "type": "Royal Stars",
              "price": "250 ج"
            },
            {
              "dep": "09:30",
              "type": "Five Stars",
              "price": "205 ج"
            },
            {
              "dep": "10:30",
              "type": "Five Stars",
              "price": "205 ج"
            },
            {
              "dep": "11:30",
              "type": "Five Stars",
              "price": "205 ج"
            },
            {
              "dep": "13:30",
              "type": "Royal Stars",
              "price": "250 ج"
            },
            {
              "dep": "15:30",
              "type": "Five Stars",
              "price": "205 ج"
            },
            {
              "dep": "19:00",
              "type": "Five Stars",
              "price": "205 ج"
            }
          ],
          "note": "ده من خبر بتاريخ 29 نوفمبر 2026 نقلاً عن الشركة. خبر تاني بتاريخ 9 نوفمبر (tafsela.net) ذكر مواعيد مختلفة (8:15 و9:15 و10:15...) ومحطة عبد المنعم رياض، فالمواعيد لازم تتأكد من الشركة.",
          "source": [
            "s-youm7-superjet"
          ]
        },
        {
          "id": "gobus-official",
          "companyId": "gobus",
          "mode": "bus",
          "label": "جو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "gb-8",
            "gb-15",
            "gb-87",
            "gb-27",
            "gb-670",
            "gb-85",
            "gb-9",
            "gb-42",
            "gb-43",
            "gb-98"
          ],
          "to": [
            "gb-64",
            "gb-18",
            "gb-635",
            "gb-145"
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
          ],
          "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير من يوم ليوم. وقت الوصول تقريبي حسب الموقع. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-gobus-site"
          ]
        },
        {
          "id": "superjet-official",
          "companyId": "superjet",
          "mode": "bus",
          "label": "سوبر جيت (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "sj-EGCAICRR",
            "sj-EGCAICIN",
            "sj-EGCAICIG",
            "sj-EGCAIKAO"
          ],
          "to": [
            "sj-EGALEALE"
          ],
          "groups": [
            {
              "id": "s1",
              "label": "5 stars"
            },
            {
              "id": "s2",
              "label": "Royal Stars"
            }
          ],
          "trips": [
            {
              "dep": "06:00",
              "arr": "09:45",
              "dur": "3س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من الطريق الدائري إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "07:00",
              "arr": "09:45",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من موقف الترجمان إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "07:15",
              "arr": "09:45",
              "dur": "2س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "07:30",
              "arr": "09:45",
              "dur": "2س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "08:00",
              "arr": "11:30",
              "dur": "3س 30د",
              "type": "Royal Stars",
              "group": "s2",
              "price": "431.55 ج",
              "note": "من الطريق الدائري إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "09:00",
              "arr": "11:30",
              "dur": "2س 30د",
              "type": "Royal Stars",
              "group": "s2",
              "price": "431.55 ج",
              "note": "من موقف الترجمان إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "09:00",
              "arr": "12:30",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من الطريق الدائري إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "09:15",
              "arr": "11:30",
              "dur": "2س 15د",
              "type": "Royal Stars",
              "group": "s2",
              "price": "431.55 ج",
              "note": "من عبد المنعم رياض إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "09:30",
              "arr": "11:30",
              "dur": "2س",
              "type": "Royal Stars",
              "group": "s2",
              "price": "431.55 ج",
              "note": "من مراد إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "10:00",
              "arr": "12:30",
              "dur": "2س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من موقف الترجمان إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "10:00",
              "arr": "13:30",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من الطريق الدائري إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "10:15",
              "arr": "12:30",
              "dur": "2س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "10:30",
              "arr": "12:30",
              "dur": "2س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "11:00",
              "arr": "13:30",
              "dur": "2س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من موقف الترجمان إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "11:00",
              "arr": "14:30",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من الطريق الدائري إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "11:15",
              "arr": "13:30",
              "dur": "2س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "11:30",
              "arr": "13:30",
              "dur": "2س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "12:00",
              "arr": "14:30",
              "dur": "2س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من موقف الترجمان إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "12:15",
              "arr": "14:30",
              "dur": "2س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "12:30",
              "arr": "14:30",
              "dur": "2س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "13:00",
              "arr": "16:30",
              "dur": "3س 30د",
              "type": "Royal Stars",
              "group": "s2",
              "price": "431.55 ج",
              "note": "من الطريق الدائري إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "14:00",
              "arr": "16:30",
              "dur": "2س 30د",
              "type": "Royal Stars",
              "group": "s2",
              "price": "431.55 ج",
              "note": "من موقف الترجمان إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "14:15",
              "arr": "16:30",
              "dur": "2س 15د",
              "type": "Royal Stars",
              "group": "s2",
              "price": "431.55 ج",
              "note": "من عبد المنعم رياض إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "14:30",
              "arr": "16:30",
              "dur": "2س",
              "type": "Royal Stars",
              "group": "s2",
              "price": "431.55 ج",
              "note": "من مراد إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "15:00",
              "arr": "18:30",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من الطريق الدائري إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "16:00",
              "arr": "18:30",
              "dur": "2س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من موقف الترجمان إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "16:15",
              "arr": "18:30",
              "dur": "2س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "16:30",
              "arr": "18:30",
              "dur": "2س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "18:30",
              "arr": "22:00",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من الطريق الدائري إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "19:30",
              "arr": "22:00",
              "dur": "2س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من موقف الترجمان إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "19:45",
              "arr": "22:00",
              "dur": "2س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "20:00",
              "arr": "22:00",
              "dur": "2س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "21:30",
              "arr": "01:00 (اليوم التالي)",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من الطريق الدائري إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "22:30",
              "arr": "01:00 (اليوم التالي)",
              "dur": "2س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من موقف الترجمان إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "22:45",
              "arr": "01:00 (اليوم التالي)",
              "dur": "2س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى محرم بك (الإسكندرية)"
            },
            {
              "dep": "23:00",
              "arr": "01:00 (اليوم التالي)",
              "dur": "2س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى محرم بك (الإسكندرية)"
            }
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لسوبر جيت لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه (فيه كسور). في بعض الاتجاهات الموقع بيعرض رحلات من محطات كتير. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-superjet-operator",
            "s-superjet-site"
          ]
        }
      ],
      "otherNote": "جو باص وبلو باص وباص مصر وغرب الدلتا بتسير للإسكندرية، بس ما لقيتش لهم مواعيد وأسعار مؤكدة لخط القاهرة إسكندرية. راجع مواقعهم مباشرة.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ],
        "bus": [
          "الشركات الحكومية (سوبر جيت، شرق وغرب الدلتا، إيجي باص): الرقم الموحد 5900 أو تطبيق سهل",
          "سوبر جيت: الخط الساخن 19157 أو واتساب 01070366339",
          "جو باص: موقعهم وتطبيقهم. بلو باص: موقعهم أو 16128"
        ]
      }
    },
    {
      "id": "cairo-assiut",
      "from": "القاهرة",
      "to": "أسيوط",
      "distanceKm": 375,
      "summary": "القطار من 4 ساعات و40 دقيقة لأكتر من 7 ساعات حسب النوع، والأتوبيس تقريباً 6 ساعات.",
      "stations": [
        {
          "id": "cai-train",
          "city": "from",
          "name": "محطة القاهرة (رمسيس)",
          "status": "reported",
          "source": "s-almsryalaan",
          "note": "المصدر بيقول محطة القاهرة"
        },
        {
          "id": "cai-sj-adly",
          "city": "from",
          "name": "سوبر جيت: محطة عدلي منصور (من 13 محطة ركوب في القاهرة والجيزة)",
          "status": "reported",
          "source": "s-youm7-sj-assiut"
        },
        {
          "id": "cai-gobus-amr",
          "city": "from",
          "name": "جو باص: عبد المنعم رياض (شارع الجلاء داخل مول ماسبيرو، بجوار هيلتون رمسيس، 24 ساعة)",
          "status": "reported",
          "source": "s-trans2day-minigo"
        },
        {
          "id": "cai-gobus-ramses",
          "city": "from",
          "name": "جو باص: رمسيس (ساحة 1 بمحطة مصر، بجوار One Station)",
          "status": "reported",
          "source": "s-trans2day-minigo"
        },
        {
          "id": "cai-gobus-giza",
          "city": "from",
          "name": "جو باص: الجيزة (16 شارع مراد)",
          "status": "reported",
          "source": "s-trans2day-minigo"
        },
        {
          "id": "cai-gobus-nasr",
          "city": "from",
          "name": "جو باص: مدينة نصر (228 شارع المخيم الدائم، الحي السادس)",
          "status": "reported",
          "source": "s-trans2day-minigo"
        },
        {
          "id": "asy-train",
          "city": "to",
          "name": "محطة أسيوط",
          "status": "reported",
          "source": "s-almsryalaan"
        },
        {
          "id": "asy-gobus-hilali",
          "city": "to",
          "name": "جو باص: أسيوط الهلالي (شارع الهلالي، مطلع كوبري الهلالي) للمينى جو والأتوبيس",
          "status": "reported",
          "source": "s-trans2day-minigo",
          "note": "أتوبيسات جو باص الكبيرة بتركب كمان من أسيوط المعلمين حسب نفس المصدر"
        },
        {
          "id": "asy-sj",
          "city": "to",
          "name": "سوبر جيت أسيوط: ما لقيتش اسم المحطة",
          "status": "reported",
          "source": "s-youm7-sj-assiut"
        },
        {
          "id": "off-from-off-from",
          "city": "from",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to-off-to",
          "city": "to",
          "name": "أسيوط",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "gb-8",
          "city": "from",
          "name": "جو باص: عبد المنعم رياض",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-15",
          "city": "from",
          "name": "جو باص: الجيزة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-27",
          "city": "from",
          "name": "جو باص: محطة مدينه نصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-85",
          "city": "from",
          "name": "جو باص: رمسيس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-626",
          "city": "from",
          "name": "جو باص: جسر السويس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-9",
          "city": "from",
          "name": "جو باص: مكتب نادي السكة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-76",
          "city": "from",
          "name": "جو باص: القللى",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-98",
          "city": "from",
          "name": "جو باص: السادس من اكتوبر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-36",
          "city": "to",
          "name": "جو باص: اسيوط المعلمين",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-146",
          "city": "to",
          "name": "جو باص: اسيوط الهلالي",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "sj-EGCAICIG",
          "city": "from",
          "name": "سوبر جيت: عبد المنعم رياض",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGASYASO",
          "city": "to",
          "name": "سوبر جيت: الطريق الدائري (أسيوط)",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "bb-EGCAICAI",
          "city": "from",
          "name": "بلو باص: رمسيس الجديدة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGCAICSC",
          "city": "from",
          "name": "بلو باص: نادي السكة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGASYASY",
          "city": "to",
          "name": "بلو باص: أسيوط (المعلمين)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "ot-580",
          "city": "from",
          "name": "أتوبيسي: القللى",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-584",
          "city": "from",
          "name": "أتوبيسي: صقر قريش",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-888",
          "city": "from",
          "name": "أتوبيسي: مجمع رمسيس",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-585",
          "city": "from",
          "name": "أتوبيسي: أحمد حلمي",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-2011",
          "city": "from",
          "name": "أتوبيسي: مدينة نصر",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-556",
          "city": "to",
          "name": "أتوبيسي: اسيوط (الموقف)",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from-off-from"
          ],
          "to": [
            "off-to-off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 160
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 90
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        },
        {
          "id": "enr",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد",
          "status": "reported",
          "from": [
            "cai-train"
          ],
          "to": [
            "asy-train"
          ],
          "classes": [
            {
              "id": "vent",
              "name": "ثالثة تهوية (روسي مروحة)",
              "note": "الأرخص والأبطأ",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 90
                }
              ],
              "status": "reported",
              "source": [
                "s-almsryalaan"
              ]
            },
            {
              "id": "russian-ac",
              "name": "روسي مكيف",
              "note": "ثالثة مكيفة",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 160
                }
              ],
              "status": "reported",
              "source": [
                "s-almsryalaan"
              ]
            },
            {
              "id": "spanish",
              "name": "VIP / إسباني / فرنساوي",
              "note": "سعر موحد للأنواع التلاتة",
              "prices": [
                {
                  "cls": "ثانية مكيفة",
                  "egp": 210
                },
                {
                  "cls": "أولى مكيفة",
                  "egp": 290
                }
              ],
              "status": "reported",
              "source": [
                "s-almasry-4353659",
                "s-almsryalaan"
              ]
            },
            {
              "id": "premium",
              "name": "بريميوم",
              "note": "قطار 2010",
              "prices": [
                {
                  "cls": "ثانية",
                  "egp": 210
                },
                {
                  "cls": "VIP",
                  "egp": 410
                }
              ],
              "status": "reported",
              "source": [
                "s-almsryalaan"
              ]
            },
            {
              "id": "talgo",
              "name": "تالجو",
              "note": "قطار 2030 الساعة 7 مساءً",
              "prices": [
                {
                  "cls": "ثانية مكيفة",
                  "egp": 350
                },
                {
                  "cls": "أولى مكيفة",
                  "egp": 500
                }
              ],
              "status": "reported",
              "source": [
                "s-almsryalaan"
              ]
            },
            {
              "id": "sleeper",
              "name": "قطارات النوم",
              "note": "كابينة مزدوجة تبدأ من 1260 ومنفردة تصل 2678",
              "prices": [],
              "status": "reported",
              "source": [
                "s-almsryalaan"
              ]
            }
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
              "id": "talgo",
              "label": "تالجو وبريميوم"
            }
          ],
          "trips": [
            {
              "dep": "00:05",
              "arr": "05:30",
              "dur": "5س 25د",
              "type": "روسي مكيف",
              "no": "1010",
              "group": "ac",
              "price": "ثالثة مكيفة 160"
            },
            {
              "dep": "00:20",
              "arr": "05:00",
              "dur": "4س 40د",
              "type": "إسباني مكيف",
              "no": "1902",
              "group": "ac",
              "price": "ثانية 210"
            },
            {
              "dep": "00:50",
              "arr": "05:55",
              "dur": "5س 05د",
              "type": "روسي مكيف",
              "no": "3006",
              "group": "ac",
              "price": "ثالثة مكيفة 160"
            },
            {
              "dep": "01:10",
              "arr": "06:15",
              "dur": "5س 05د",
              "type": "إسباني مكيف",
              "no": "934",
              "group": "ac",
              "price": "ثانية 210"
            },
            {
              "dep": "10:00",
              "arr": "14:55",
              "dur": "4س 55د",
              "type": "بريميوم",
              "no": "2010",
              "group": "talgo",
              "price": "ثانية 210 / VIP 410"
            },
            {
              "dep": "16:20",
              "arr": "",
              "dur": "",
              "type": "تهوية",
              "no": "972",
              "group": "vent",
              "price": "ثالثة تهوية 90",
              "note": "وقت الوصول مش في المصدر"
            },
            {
              "dep": "19:00",
              "arr": "23:45",
              "dur": "4س 45د",
              "type": "تالجو",
              "no": "2030",
              "group": "talgo",
              "price": "ثانية 350 / أولى 500"
            },
            {
              "dep": "23:00",
              "arr": "03:40",
              "dur": "4س 40د",
              "type": "خاص",
              "no": "2008",
              "group": "ac",
              "price": "ثانية 210"
            }
          ],
          "note": "عينة من 8 قطارات من أصل حوالي 45 قطار في اليوم. المصادر: المصري الآن (26 سبتمبر 2026) وجريدة المال (1 ديسمبر 2026). الأسعار من أخبار، مش من السكة الحديد.",
          "source": [
            "s-almsryalaan",
            "s-almasry-4353659",
            "s-almal"
          ]
        },
        {
          "id": "superjet",
          "companyId": "superjet",
          "mode": "bus",
          "label": "سوبر جيت",
          "status": "reported",
          "from": [
            "cai-sj-adly"
          ],
          "to": [
            "asy-sj"
          ],
          "trips": [
            {
              "dep": "02:00",
              "type": "Five Stars",
              "price": "305 ج"
            },
            {
              "dep": "10:15",
              "type": "Five Stars",
              "price": "305 ج"
            },
            {
              "dep": "12:15",
              "type": "Five Stars",
              "price": "305 ج"
            },
            {
              "dep": "14:15",
              "type": "Five Stars",
              "price": "305 ج"
            },
            {
              "dep": "18:15",
              "type": "Five Stars",
              "price": "305 ج"
            },
            {
              "dep": "20:15",
              "type": "Five Stars",
              "price": "305 ج"
            },
            {
              "dep": "22:15",
              "type": "Five Stars",
              "price": "305 ج"
            },
            {
              "dep": "23:55",
              "type": "Five Stars",
              "price": "305 ج"
            }
          ],
          "note": "تذكرة موحدة 305 جنيه. المواعيد من محطة عدلي منصور، ولو ركبت من محطة تانية من الـ13 الوقت بيختلف. خصومات لذوي الهمم ومرضى السرطان حسب خبر القاهرة 24.",
          "source": [
            "s-youm7-sj-assiut",
            "s-cairo24-sj-assiut"
          ]
        },
        {
          "id": "gobus",
          "companyId": "gobus",
          "mode": "bus",
          "label": "جو باص",
          "status": "reported",
          "from": [
            "cai-gobus-amr",
            "cai-gobus-ramses",
            "cai-gobus-giza",
            "cai-gobus-nasr"
          ],
          "to": [
            "asy-gobus-hilali"
          ],
          "groups": [
            {
              "id": "bus",
              "label": "أتوبيس"
            },
            {
              "id": "mini",
              "label": "مينى جو"
            }
          ],
          "trips": [
            {
              "dep": "00:45",
              "arr": "",
              "dur": "",
              "type": "أتوبيس",
              "group": "bus",
              "price": "420 ج"
            },
            {
              "dep": "01:45",
              "arr": "",
              "dur": "",
              "type": "أتوبيس",
              "group": "bus",
              "price": "420 ج"
            },
            {
              "dep": "03:00",
              "arr": "",
              "dur": "",
              "type": "أتوبيس",
              "group": "bus",
              "price": "420 ج"
            },
            {
              "dep": "04:30",
              "arr": "",
              "dur": "",
              "type": "أتوبيس",
              "group": "bus",
              "price": "420 ج"
            },
            {
              "dep": "09:45",
              "arr": "",
              "dur": "",
              "type": "أتوبيس",
              "group": "bus",
              "price": "420 ج"
            },
            {
              "dep": "10:30",
              "arr": "",
              "dur": "",
              "type": "أتوبيس",
              "group": "bus",
              "price": "420 ج"
            },
            {
              "dep": "00:45",
              "arr": "06:45",
              "dur": "6س",
              "type": "مينى جو",
              "group": "mini",
              "price": "400 إلى 420 ج"
            },
            {
              "dep": "01:45",
              "arr": "07:45",
              "dur": "6س",
              "type": "مينى جو",
              "group": "mini",
              "price": "400 إلى 420 ج",
              "note": "المصدر كاتب وقت الوصول 7:45 مساءً، وده غالباً خطأ مطبعي"
            },
            {
              "dep": "03:00",
              "arr": "09:00",
              "dur": "6س",
              "type": "مينى جو",
              "group": "mini",
              "price": "400 إلى 420 ج"
            },
            {
              "dep": "04:30",
              "arr": "10:30",
              "dur": "6س",
              "type": "مينى جو",
              "group": "mini",
              "price": "400 إلى 420 ج"
            },
            {
              "dep": "13:30",
              "arr": "19:30",
              "dur": "6س",
              "type": "مينى جو",
              "group": "mini",
              "price": "350 إلى 367 ج"
            },
            {
              "dep": "19:45",
              "arr": "01:45",
              "dur": "6س",
              "type": "مينى جو",
              "group": "mini",
              "price": "400 إلى 420 ج"
            }
          ],
          "note": "الأتوبيس الكبير من خبر 15 أكتوبر 2026 (محطة القاهرة: عبد المنعم رياض)، والمينى جو من خبر 8 نوفمبر 2026. الأتوبيس بيركب من عبد المنعم رياض حسب الخبر. المصدر نفسه ذكر اختلاف أسعار المينى جو (350 و400).",
          "source": [
            "s-trans2day-gobus-assiut",
            "s-trans2day-minigo"
          ]
        },
        {
          "id": "gobus-official",
          "companyId": "gobus",
          "mode": "bus",
          "label": "جو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "gb-8",
            "gb-15",
            "gb-27",
            "gb-85",
            "gb-626",
            "gb-9",
            "gb-76",
            "gb-98"
          ],
          "to": [
            "gb-36",
            "gb-146"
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
          ],
          "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير من يوم ليوم. وقت الوصول تقريبي حسب الموقع. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-gobus-site"
          ]
        },
        {
          "id": "superjet-official",
          "companyId": "superjet",
          "mode": "bus",
          "label": "سوبر جيت (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "sj-EGCAICIG"
          ],
          "to": [
            "sj-EGASYASO"
          ],
          "groups": [
            {
              "id": "s1",
              "label": "5 stars"
            }
          ],
          "trips": [
            {
              "dep": "01:10",
              "arr": "04:55",
              "dur": "3س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)"
            },
            {
              "dep": "03:00",
              "arr": "07:00",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)"
            },
            {
              "dep": "11:30",
              "arr": "15:15",
              "dur": "3س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)"
            },
            {
              "dep": "13:30",
              "arr": "17:15",
              "dur": "3س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)"
            },
            {
              "dep": "15:15",
              "arr": "19:15",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)"
            },
            {
              "dep": "19:30",
              "arr": "23:15",
              "dur": "3س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)"
            },
            {
              "dep": "21:30",
              "arr": "01:15 (اليوم التالي)",
              "dur": "3س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)"
            },
            {
              "dep": "23:15",
              "arr": "04:15 (اليوم التالي)",
              "dur": "5س",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من عبد المنعم رياض إلى الطريق الدائري (أسيوط)"
            }
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لسوبر جيت لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه (فيه كسور). في بعض الاتجاهات الموقع بيعرض رحلات من محطات كتير. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-superjet-operator",
            "s-superjet-site"
          ]
        },
        {
          "id": "bluebus-official",
          "companyId": "bluebus",
          "mode": "bus",
          "label": "بلو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "bb-EGCAICAI",
            "bb-EGCAICSC"
          ],
          "to": [
            "bb-EGASYASY"
          ],
          "groups": [
            {
              "id": "c5",
              "label": "Comfort Class"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لبلو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه. كل رحلة مكتوب فيها محطة الركوب والنزول، وكل درجة ليها سطر.",
          "source": [
            "s-bluebus-site"
          ]
        },
        {
          "id": "otobeesy-official",
          "companyId": "otobeesy",
          "mode": "bus",
          "label": "أتوبيسي (من الموقع الرسمي)",
          "status": "confirmed",
          "from": [
            "ot-580",
            "ot-584",
            "ot-888",
            "ot-585",
            "ot-2011"
          ],
          "to": [
            "ot-556"
          ],
          "groups": [
            {
              "id": "bus",
              "label": "أتوبيس"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من الموقع الرسمي لأتوبيسي لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. الموقع مش بيكتب اسم درجة الأتوبيس، فبعض الرحلات سعرها أعلى (مثلاً 365 بدل 320 لأسيوط) من غير توضيح السبب. وقت الوصول زي ما الموقع كاتبه (متوقع).",
          "source": [
            "s-otobeesy-site"
          ]
        }
      ],
      "otherNote": "شركات تانية بتخدم الصعيد (بلو باص، إلخ) ما لقيتش لها بيانات مؤكدة للخط ده.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ],
        "bus": [
          "سوبر جيت: الخط الساخن 19157 أو واتساب 01070366339 أو الموقع",
          "جو باص: موقعهم وتطبيقهم، ومكاتب 24 ساعة في المحطات المذكورة"
        ]
      }
    },
    {
      "id": "cairo-minya",
      "from": "القاهرة",
      "to": "المنيا",
      "distanceKm": 245,
      "summary": "القطار VIP حوالي 3 ساعات ونص، والأتوبيس سوبر جيت تقريباً 4 ساعات.",
      "stations": [
        {
          "id": "cai-train",
          "city": "from",
          "name": "محطة القاهرة (رمسيس)",
          "status": "reported",
          "source": "s-trans2day-936"
        },
        {
          "id": "cai-giza-train",
          "city": "from",
          "name": "محطة الجيزة (بعض القطارات بتقف فيها)",
          "status": "reported",
          "source": "s-trans2day-936"
        },
        {
          "id": "cai-sj-adly",
          "city": "from",
          "name": "سوبر جيت: محطة عدلي منصور (من 13 محطة ركوب في القاهرة والجيزة)",
          "status": "reported",
          "source": "s-youm7-sj-minya"
        },
        {
          "id": "min-train",
          "city": "to",
          "name": "محطة المنيا",
          "status": "reported",
          "source": "s-trans2day-936"
        },
        {
          "id": "min-sj",
          "city": "to",
          "name": "سوبر جيت المنيا: ما لقيتش اسم المحطة",
          "status": "reported",
          "source": "s-youm7-sj-minya"
        },
        {
          "id": "off-from-off-from",
          "city": "from",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to-off-to",
          "city": "to",
          "name": "المنيا",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "gb-8",
          "city": "from",
          "name": "جو باص: عبد المنعم رياض",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-27",
          "city": "from",
          "name": "جو باص: محطة مدينه نصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-626",
          "city": "from",
          "name": "جو باص: جسر السويس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-98",
          "city": "from",
          "name": "جو باص: السادس من اكتوبر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-104",
          "city": "to",
          "name": "جو باص: المنيا",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "sj-EGCAIKAO",
          "city": "from",
          "name": "سوبر جيت: مراد",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAIRAM",
          "city": "from",
          "name": "سوبر جيت: ميدان رمسيس",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAICIG",
          "city": "from",
          "name": "سوبر جيت: عبد المنعم رياض",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGEMYMIS",
          "city": "to",
          "name": "سوبر جيت: سمالوط (المنيا)",
          "status": "confirmed",
          "source": "s-superjet-site"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from-off-from"
          ],
          "to": [
            "off-to-off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 140
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 75
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        },
        {
          "id": "enr",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد",
          "status": "reported",
          "from": [
            "cai-train",
            "cai-giza-train"
          ],
          "to": [
            "min-train"
          ],
          "classes": [
            {
              "id": "vip",
              "name": "VIP (قطار 936)",
              "note": "بيقف 4 محطات بس",
              "prices": [
                {
                  "cls": "ثانية",
                  "egp": 130
                },
                {
                  "cls": "أولى",
                  "egp": 175
                }
              ],
              "status": "reported",
              "source": [
                "s-trans2day-936"
              ]
            },
            {
              "id": "abuhol",
              "name": "أبو الهول",
              "note": "قطارات 2006 و2014",
              "prices": [
                {
                  "cls": "تذكرة",
                  "egp": 225
                }
              ],
              "status": "reported",
              "source": [
                "s-almasry-4356574"
              ]
            },
            {
              "id": "talgo",
              "name": "تالجو",
              "note": "",
              "prices": [
                {
                  "cls": "ثانية",
                  "egp": 350
                },
                {
                  "cls": "أولى",
                  "egp": 500
                }
              ],
              "status": "reported",
              "source": [
                "s-almasry-4366037"
              ]
            }
          ],
          "groups": [
            {
              "id": "vip",
              "label": "VIP وأبو الهول"
            },
            {
              "id": "other",
              "label": "مكيف وتهوية"
            }
          ],
          "trips": [
            {
              "dep": "07:35",
              "arr": "11:05",
              "dur": "3س 30د",
              "type": "VIP",
              "no": "936",
              "group": "vip",
              "price": "ثانية 130 / أولى 175",
              "note": "بيقف: صعيد مصر 7:49، الجيزة 8:00، الواسطى 9:01، بني سويف 9:29، مغاغة 10:14"
            },
            {
              "dep": "08:40",
              "arr": "",
              "dur": "",
              "type": "ثالثة مكيفة",
              "no": "3008",
              "group": "other",
              "price": "",
              "note": "وقت الوصول متضارب في المصدر (12:15 أو 12:54)"
            },
            {
              "dep": "09:00",
              "arr": "",
              "dur": "",
              "type": "تهوية ديناميكية",
              "no": "80",
              "group": "other",
              "price": "",
              "note": "وقت الوصول متضارب في المصدر (14:00 أو 14:47)"
            },
            {
              "dep": "09:30",
              "arr": "",
              "dur": "",
              "type": "ثالثة مكيفة",
              "no": "1004",
              "group": "other",
              "price": "",
              "note": "وقت الوصول متضارب في المصدر (13:00 أو 13:38)"
            },
            {
              "dep": "10:00",
              "arr": "13:15",
              "dur": "3س 15د",
              "type": "VIP",
              "no": "2010",
              "group": "vip",
              "price": "",
              "note": "السعر مش في المصدر"
            },
            {
              "dep": "10:35",
              "arr": "14:35",
              "dur": "4س",
              "type": "تهوية ديناميكية",
              "no": "158",
              "group": "other",
              "price": "",
              "note": "وقت الوصول متضارب في المصدر (14:35 أو 15:20)"
            },
            {
              "dep": "12:00",
              "arr": "15:30",
              "dur": "3س 30د",
              "type": "VIP",
              "no": "982",
              "group": "vip",
              "price": ""
            },
            {
              "dep": "17:15",
              "arr": "20:35",
              "dur": "3س 20د",
              "type": "أبو الهول",
              "no": "2006",
              "group": "vip",
              "price": "225",
              "note": "من خبر 10 سبتمبر، لازم يتأكد إنه لسه شغال"
            },
            {
              "dep": "21:00",
              "arr": "00:20",
              "dur": "3س 20د",
              "type": "أبو الهول",
              "no": "2014",
              "group": "vip",
              "price": "225",
              "note": "من خبر 10 سبتمبر، لازم يتأكد إنه لسه شغال"
            }
          ],
          "note": "عينة من أخبار القطارات (25 أكتوبر و27 أكتوبر و10 سبتمبر 2026). في أسعار ناقصة وأوقات وصول متضاربة بين الأخبار، فلازم تتأكد من موقع السكة الحديد.",
          "source": [
            "s-trans2day-936",
            "s-almasry-4391996",
            "s-almasry-4356574",
            "s-almasry-4366037"
          ]
        },
        {
          "id": "superjet",
          "companyId": "superjet",
          "mode": "bus",
          "label": "سوبر جيت",
          "status": "reported",
          "from": [
            "cai-sj-adly"
          ],
          "to": [
            "min-sj"
          ],
          "trips": [
            {
              "dep": "01:30",
              "type": "سوبر جيت",
              "price": "205 ج"
            },
            {
              "dep": "05:30",
              "type": "سوبر جيت",
              "price": "205 ج"
            },
            {
              "dep": "07:00",
              "type": "سوبر جيت",
              "price": "205 ج"
            },
            {
              "dep": "08:30",
              "type": "سوبر جيت",
              "price": "205 ج"
            },
            {
              "dep": "10:00",
              "type": "سوبر جيت",
              "price": "205 ج"
            },
            {
              "dep": "11:30",
              "type": "سوبر جيت",
              "price": "205 ج"
            },
            {
              "dep": "13:00",
              "type": "سوبر جيت",
              "price": "205 ج"
            },
            {
              "dep": "15:00",
              "type": "سوبر جيت",
              "price": "205 ج"
            },
            {
              "dep": "17:30",
              "type": "سوبر جيت",
              "price": "205 ج"
            },
            {
              "dep": "20:00",
              "type": "سوبر جيت",
              "price": "205 ج"
            },
            {
              "dep": "22:30",
              "type": "سوبر جيت",
              "price": "205 ج"
            }
          ],
          "note": "11 رحلة يومياً من محطة عدلي منصور. السعر 205 جنيه حسب ترانس توداي (اليوم السابع ما ذكرش السعر). لو ركبت من محطة تانية من الـ13 الوقت بيختلف.",
          "source": [
            "s-youm7-sj-minya",
            "s-trans2day-sj-minya"
          ]
        },
        {
          "id": "gobus-official",
          "companyId": "gobus",
          "mode": "bus",
          "label": "جو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "gb-8",
            "gb-27",
            "gb-626",
            "gb-98"
          ],
          "to": [
            "gb-104"
          ],
          "groups": [
            {
              "id": "bus",
              "label": "أتوبيس"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير من يوم ليوم. وقت الوصول تقريبي حسب الموقع. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-gobus-site"
          ]
        },
        {
          "id": "superjet-official",
          "companyId": "superjet",
          "mode": "bus",
          "label": "سوبر جيت (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "sj-EGCAIKAO",
            "sj-EGCAIRAM",
            "sj-EGCAICIG"
          ],
          "to": [
            "sj-EGEMYMIS"
          ],
          "groups": [
            {
              "id": "s1",
              "label": "5 stars"
            }
          ],
          "trips": [
            {
              "dep": "00:00",
              "arr": "04:00",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى سمالوط (المنيا)"
            },
            {
              "dep": "02:30",
              "arr": "07:00",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من ميدان رمسيس إلى سمالوط (المنيا)"
            },
            {
              "dep": "02:45",
              "arr": "07:00",
              "dur": "4س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى سمالوط (المنيا)"
            },
            {
              "dep": "03:00",
              "arr": "07:00",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى سمالوط (المنيا)"
            },
            {
              "dep": "06:30",
              "arr": "11:00",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من ميدان رمسيس إلى سمالوط (المنيا)"
            },
            {
              "dep": "06:45",
              "arr": "11:00",
              "dur": "4س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى سمالوط (المنيا)"
            },
            {
              "dep": "07:00",
              "arr": "11:00",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى سمالوط (المنيا)"
            },
            {
              "dep": "08:00",
              "arr": "12:30",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من ميدان رمسيس إلى سمالوط (المنيا)"
            },
            {
              "dep": "08:15",
              "arr": "12:30",
              "dur": "4س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى سمالوط (المنيا)"
            },
            {
              "dep": "08:30",
              "arr": "12:30",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى سمالوط (المنيا)"
            },
            {
              "dep": "11:00",
              "arr": "15:30",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من ميدان رمسيس إلى سمالوط (المنيا)"
            },
            {
              "dep": "11:15",
              "arr": "15:30",
              "dur": "4س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى سمالوط (المنيا)"
            },
            {
              "dep": "11:30",
              "arr": "15:30",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى سمالوط (المنيا)"
            },
            {
              "dep": "12:30",
              "arr": "17:00",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من ميدان رمسيس إلى سمالوط (المنيا)"
            },
            {
              "dep": "12:45",
              "arr": "17:00",
              "dur": "4س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى سمالوط (المنيا)"
            },
            {
              "dep": "13:00",
              "arr": "17:00",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى سمالوط (المنيا)"
            },
            {
              "dep": "14:00",
              "arr": "18:30",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من ميدان رمسيس إلى سمالوط (المنيا)"
            },
            {
              "dep": "14:15",
              "arr": "18:30",
              "dur": "4س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى سمالوط (المنيا)"
            },
            {
              "dep": "14:30",
              "arr": "18:30",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى سمالوط (المنيا)"
            },
            {
              "dep": "16:00",
              "arr": "20:30",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من ميدان رمسيس إلى سمالوط (المنيا)"
            },
            {
              "dep": "16:15",
              "arr": "20:30",
              "dur": "4س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى سمالوط (المنيا)"
            },
            {
              "dep": "16:30",
              "arr": "20:30",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى سمالوط (المنيا)"
            },
            {
              "dep": "18:30",
              "arr": "23:00",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من ميدان رمسيس إلى سمالوط (المنيا)"
            },
            {
              "dep": "18:45",
              "arr": "23:00",
              "dur": "4س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى سمالوط (المنيا)"
            },
            {
              "dep": "19:00",
              "arr": "23:00",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى سمالوط (المنيا)"
            },
            {
              "dep": "21:00",
              "arr": "01:30 (اليوم التالي)",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من ميدان رمسيس إلى سمالوط (المنيا)"
            },
            {
              "dep": "21:15",
              "arr": "01:30 (اليوم التالي)",
              "dur": "4س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى سمالوط (المنيا)"
            },
            {
              "dep": "21:30",
              "arr": "01:30 (اليوم التالي)",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من مراد إلى سمالوط (المنيا)"
            },
            {
              "dep": "23:30",
              "arr": "04:00 (اليوم التالي)",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من ميدان رمسيس إلى سمالوط (المنيا)"
            },
            {
              "dep": "23:45",
              "arr": "04:00 (اليوم التالي)",
              "dur": "4س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من عبد المنعم رياض إلى سمالوط (المنيا)"
            }
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لسوبر جيت لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه (فيه كسور). في بعض الاتجاهات الموقع بيعرض رحلات من محطات كتير. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-superjet-operator",
            "s-superjet-site"
          ]
        }
      ],
      "otherNote": "جو باص وغيره: ما لقيتش بيانات للخط ده.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ],
        "bus": [
          "سوبر جيت: الخط الساخن 19157 أو واتساب 01070366339 أو الموقع"
        ]
      }
    },
    {
      "id": "cairo-said",
      "from": "القاهرة",
      "to": "صعيد مصر",
      "distanceKm": 6,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "صعيد مصر",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 50
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 15
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "cairo-benisuef",
      "from": "القاهرة",
      "to": "بني سويف",
      "distanceKm": 124,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "بني سويف",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 90
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 50
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "benisuef-cairo",
      "from": "بني سويف",
      "to": "القاهرة",
      "distanceKm": 124,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "بني سويف",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 50
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 90
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "cairo-mansoura",
      "from": "القاهرة",
      "to": "المنصورة",
      "distanceKm": 140,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "المنصورة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "gb-87",
          "city": "from",
          "name": "جو باص: التجمع الخامس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-27",
          "city": "from",
          "name": "جو باص: محطة مدينه نصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-9",
          "city": "from",
          "name": "جو باص: مكتب نادي السكة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-42",
          "city": "from",
          "name": "جو باص: مدينة الرحاب",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-43",
          "city": "from",
          "name": "جو باص: مدينتي",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-98",
          "city": "from",
          "name": "جو باص: السادس من اكتوبر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-30",
          "city": "to",
          "name": "جو باص: المنصورة",
          "status": "confirmed",
          "source": "s-gobus-site"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة مكيفة بحري",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثانية مكيفة",
                  "egp": 120
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 50
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        },
        {
          "id": "gobus-official",
          "companyId": "gobus",
          "mode": "bus",
          "label": "جو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "gb-87",
            "gb-27",
            "gb-9",
            "gb-42",
            "gb-43",
            "gb-98"
          ],
          "to": [
            "gb-30"
          ],
          "groups": [
            {
              "id": "mini",
              "label": "جو ميني"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير من يوم ليوم. وقت الوصول تقريبي حسب الموقع. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-gobus-site"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "mansoura-cairo",
      "from": "المنصورة",
      "to": "القاهرة",
      "distanceKm": 140,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "المنصورة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "gb-30",
          "city": "from",
          "name": "جو باص: المنصورة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-87",
          "city": "to",
          "name": "جو باص: التجمع الخامس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-27",
          "city": "to",
          "name": "جو باص: محطة مدينه نصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-9",
          "city": "to",
          "name": "جو باص: مكتب نادي السكة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-42",
          "city": "to",
          "name": "جو باص: مدينة الرحاب",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-43",
          "city": "to",
          "name": "جو باص: مدينتي",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-98",
          "city": "to",
          "name": "جو باص: السادس من اكتوبر",
          "status": "confirmed",
          "source": "s-gobus-site"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 50
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "ثالثة مكيفة بحري",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        },
        {
          "id": "gobus-official",
          "companyId": "gobus",
          "mode": "bus",
          "label": "جو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "gb-30"
          ],
          "to": [
            "gb-87",
            "gb-27",
            "gb-9",
            "gb-42",
            "gb-43",
            "gb-98"
          ],
          "groups": [
            {
              "id": "mini",
              "label": "جو ميني"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير من يوم ليوم. وقت الوصول تقريبي حسب الموقع. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-gobus-site"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "assiut-cairo",
      "from": "أسيوط",
      "to": "القاهرة",
      "distanceKm": 375,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "أسيوط",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "gb-36",
          "city": "from",
          "name": "جو باص: اسيوط المعلمين",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-146",
          "city": "from",
          "name": "جو باص: اسيوط الهلالي",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-8",
          "city": "to",
          "name": "جو باص: عبد المنعم رياض",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-15",
          "city": "to",
          "name": "جو باص: الجيزة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-27",
          "city": "to",
          "name": "جو باص: محطة مدينه نصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-626",
          "city": "to",
          "name": "جو باص: جسر السويس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-98",
          "city": "to",
          "name": "جو باص: السادس من اكتوبر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-85",
          "city": "to",
          "name": "جو باص: رمسيس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-9",
          "city": "to",
          "name": "جو باص: مكتب نادي السكة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-76",
          "city": "to",
          "name": "جو باص: القللى",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "sj-EGASYASO",
          "city": "from",
          "name": "سوبر جيت: الطريق الدائري (أسيوط)",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAIKAO",
          "city": "to",
          "name": "سوبر جيت: مراد",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAIRAM",
          "city": "to",
          "name": "سوبر جيت: ميدان رمسيس",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "ot-556",
          "city": "from",
          "name": "أتوبيسي: اسيوط (الموقف)",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-580",
          "city": "to",
          "name": "أتوبيسي: القللى",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-584",
          "city": "to",
          "name": "أتوبيسي: صقر قريش",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-585",
          "city": "to",
          "name": "أتوبيسي: أحمد حلمي",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-2011",
          "city": "to",
          "name": "أتوبيسي: مدينة نصر",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 90
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 160
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        },
        {
          "id": "gobus-official",
          "companyId": "gobus",
          "mode": "bus",
          "label": "جو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "gb-36",
            "gb-146"
          ],
          "to": [
            "gb-8",
            "gb-15",
            "gb-27",
            "gb-626",
            "gb-98",
            "gb-85",
            "gb-9",
            "gb-76"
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
          ],
          "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير من يوم ليوم. وقت الوصول تقريبي حسب الموقع. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-gobus-site"
          ]
        },
        {
          "id": "superjet-official",
          "companyId": "superjet",
          "mode": "bus",
          "label": "سوبر جيت (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "sj-EGASYASO"
          ],
          "to": [
            "sj-EGCAIKAO",
            "sj-EGCAIRAM"
          ],
          "groups": [
            {
              "id": "s1",
              "label": "5 stars"
            }
          ],
          "trips": [
            {
              "dep": "00:45",
              "arr": "05:15",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى مراد"
            },
            {
              "dep": "00:45",
              "arr": "05:45",
              "dur": "5س",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى ميدان رمسيس"
            },
            {
              "dep": "01:45",
              "arr": "06:45",
              "dur": "5س",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى ميدان رمسيس"
            },
            {
              "dep": "01:45",
              "arr": "06:15",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى مراد"
            },
            {
              "dep": "02:45",
              "arr": "08:00",
              "dur": "5س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى ميدان رمسيس"
            },
            {
              "dep": "02:45",
              "arr": "07:30",
              "dur": "4س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى مراد"
            },
            {
              "dep": "08:45",
              "arr": "13:45",
              "dur": "5س",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى ميدان رمسيس"
            },
            {
              "dep": "08:45",
              "arr": "13:15",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى مراد"
            },
            {
              "dep": "12:15",
              "arr": "17:15",
              "dur": "5س",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى ميدان رمسيس"
            },
            {
              "dep": "12:15",
              "arr": "16:45",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى مراد"
            },
            {
              "dep": "14:45",
              "arr": "20:00",
              "dur": "5س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى ميدان رمسيس"
            },
            {
              "dep": "14:45",
              "arr": "19:30",
              "dur": "4س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى مراد"
            },
            {
              "dep": "17:45",
              "arr": "22:45",
              "dur": "5س",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى ميدان رمسيس"
            },
            {
              "dep": "17:45",
              "arr": "22:15",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى مراد"
            },
            {
              "dep": "22:45",
              "arr": "04:00 (اليوم التالي)",
              "dur": "5س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى ميدان رمسيس"
            },
            {
              "dep": "22:45",
              "arr": "03:30 (اليوم التالي)",
              "dur": "4س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "377.61 ج",
              "note": "من الطريق الدائري (أسيوط) إلى مراد"
            }
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لسوبر جيت لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه (فيه كسور). في بعض الاتجاهات الموقع بيعرض رحلات من محطات كتير. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-superjet-operator",
            "s-superjet-site"
          ]
        },
        {
          "id": "otobeesy-official",
          "companyId": "otobeesy",
          "mode": "bus",
          "label": "أتوبيسي (من الموقع الرسمي)",
          "status": "confirmed",
          "from": [
            "ot-556"
          ],
          "to": [
            "ot-580",
            "ot-584",
            "ot-585",
            "ot-2011"
          ],
          "groups": [
            {
              "id": "bus",
              "label": "أتوبيس"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من الموقع الرسمي لأتوبيسي لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. الموقع مش بيكتب اسم درجة الأتوبيس، فبعض الرحلات سعرها أعلى (مثلاً 365 بدل 320 لأسيوط) من غير توضيح السبب. وقت الوصول زي ما الموقع كاتبه (متوقع).",
          "source": [
            "s-otobeesy-site"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "minya-cairo",
      "from": "المنيا",
      "to": "القاهرة",
      "distanceKm": 247,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "المنيا",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "gb-104",
          "city": "from",
          "name": "جو باص: المنيا",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-8",
          "city": "to",
          "name": "جو باص: عبد المنعم رياض",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-27",
          "city": "to",
          "name": "جو باص: محطة مدينه نصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-626",
          "city": "to",
          "name": "جو باص: جسر السويس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-98",
          "city": "to",
          "name": "جو باص: السادس من اكتوبر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "sj-EGEMYMIS",
          "city": "from",
          "name": "سوبر جيت: سمالوط (المنيا)",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGEMYMIM",
          "city": "from",
          "name": "سوبر جيت: ملوي، شارع العرفاني (المنيا)",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGEMYMIU",
          "city": "from",
          "name": "سوبر جيت: أبو قرقاص (المنيا)",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGEMYMIB",
          "city": "from",
          "name": "سوبر جيت: المنيا",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAIRAM",
          "city": "to",
          "name": "سوبر جيت: ميدان رمسيس",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAIKAO",
          "city": "to",
          "name": "سوبر جيت: مراد",
          "status": "confirmed",
          "source": "s-superjet-site"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 75
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 140
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        },
        {
          "id": "gobus-official",
          "companyId": "gobus",
          "mode": "bus",
          "label": "جو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "gb-104"
          ],
          "to": [
            "gb-8",
            "gb-27",
            "gb-626",
            "gb-98"
          ],
          "groups": [
            {
              "id": "bus",
              "label": "أتوبيس"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير من يوم ليوم. وقت الوصول تقريبي حسب الموقع. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-gobus-site"
          ]
        },
        {
          "id": "superjet-official",
          "companyId": "superjet",
          "mode": "bus",
          "label": "سوبر جيت (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "sj-EGEMYMIS",
            "sj-EGEMYMIM",
            "sj-EGEMYMIU",
            "sj-EGEMYMIB"
          ],
          "to": [
            "sj-EGCAIRAM",
            "sj-EGCAIKAO"
          ],
          "groups": [
            {
              "id": "s1",
              "label": "5 stars"
            }
          ],
          "trips": [
            {
              "dep": "00:00",
              "arr": "02:45",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من سمالوط (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "00:15",
              "arr": "04:45",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "00:15",
              "arr": "04:15",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى مراد"
            },
            {
              "dep": "00:45",
              "arr": "04:45",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "00:45",
              "arr": "04:15",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى مراد"
            },
            {
              "dep": "01:30",
              "arr": "04:45",
              "dur": "3س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى ميدان رمسيس"
            },
            {
              "dep": "01:30",
              "arr": "04:15",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى مراد"
            },
            {
              "dep": "02:00",
              "arr": "06:00",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى مراد"
            },
            {
              "dep": "02:00",
              "arr": "04:45",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من سمالوط (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "02:00",
              "arr": "06:30",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "02:30",
              "arr": "06:00",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى مراد"
            },
            {
              "dep": "02:30",
              "arr": "06:30",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "03:15",
              "arr": "06:30",
              "dur": "3س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى ميدان رمسيس"
            },
            {
              "dep": "03:15",
              "arr": "06:00",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى مراد"
            },
            {
              "dep": "03:45",
              "arr": "06:30",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من سمالوط (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "05:15",
              "arr": "09:15",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى مراد"
            },
            {
              "dep": "05:15",
              "arr": "09:45",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "05:45",
              "arr": "09:45",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "05:45",
              "arr": "09:15",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى مراد"
            },
            {
              "dep": "06:30",
              "arr": "09:15",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى مراد"
            },
            {
              "dep": "06:30",
              "arr": "09:45",
              "dur": "3س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى ميدان رمسيس"
            },
            {
              "dep": "07:00",
              "arr": "11:00",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى مراد"
            },
            {
              "dep": "07:00",
              "arr": "11:30",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "07:00",
              "arr": "09:45",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من سمالوط (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "07:30",
              "arr": "11:30",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "07:30",
              "arr": "11:00",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى مراد"
            },
            {
              "dep": "08:15",
              "arr": "11:30",
              "dur": "3س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى ميدان رمسيس"
            },
            {
              "dep": "08:15",
              "arr": "11:00",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى مراد"
            },
            {
              "dep": "08:45",
              "arr": "11:30",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من سمالوط (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "10:45",
              "arr": "14:45",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى مراد"
            },
            {
              "dep": "10:45",
              "arr": "15:15",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "11:15",
              "arr": "15:15",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "11:15",
              "arr": "14:45",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى مراد"
            },
            {
              "dep": "12:00",
              "arr": "15:15",
              "dur": "3س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى ميدان رمسيس"
            },
            {
              "dep": "12:00",
              "arr": "14:45",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى مراد"
            },
            {
              "dep": "12:15",
              "arr": "16:15",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى مراد"
            },
            {
              "dep": "12:15",
              "arr": "16:45",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "12:30",
              "arr": "15:15",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من سمالوط (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "12:45",
              "arr": "16:45",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "12:45",
              "arr": "16:15",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى مراد"
            },
            {
              "dep": "13:30",
              "arr": "16:15",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى مراد"
            },
            {
              "dep": "13:30",
              "arr": "16:45",
              "dur": "3س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى ميدان رمسيس"
            },
            {
              "dep": "14:00",
              "arr": "16:45",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من سمالوط (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "14:15",
              "arr": "18:15",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى مراد"
            },
            {
              "dep": "14:15",
              "arr": "18:45",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "14:45",
              "arr": "18:45",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "14:45",
              "arr": "18:15",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى مراد"
            },
            {
              "dep": "15:30",
              "arr": "18:15",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى مراد"
            },
            {
              "dep": "15:30",
              "arr": "18:45",
              "dur": "3س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى ميدان رمسيس"
            },
            {
              "dep": "16:00",
              "arr": "18:45",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من سمالوط (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "16:45",
              "arr": "21:15",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "16:45",
              "arr": "20:45",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى مراد"
            },
            {
              "dep": "17:15",
              "arr": "20:45",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى مراد"
            },
            {
              "dep": "17:15",
              "arr": "21:15",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "18:00",
              "arr": "21:15",
              "dur": "3س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى ميدان رمسيس"
            },
            {
              "dep": "18:00",
              "arr": "20:45",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى مراد"
            },
            {
              "dep": "18:30",
              "arr": "21:15",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من سمالوط (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "19:45",
              "arr": "23:45",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى مراد"
            },
            {
              "dep": "19:45",
              "arr": "00:15 (اليوم التالي)",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "20:15",
              "arr": "23:45",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى مراد"
            },
            {
              "dep": "20:15",
              "arr": "00:15 (اليوم التالي)",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "21:00",
              "arr": "23:45",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى مراد"
            },
            {
              "dep": "21:00",
              "arr": "00:15 (اليوم التالي)",
              "dur": "3س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى ميدان رمسيس"
            },
            {
              "dep": "21:30",
              "arr": "00:15 (اليوم التالي)",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من سمالوط (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "22:15",
              "arr": "02:45 (اليوم التالي)",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "22:15",
              "arr": "02:15 (اليوم التالي)",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من ملوي، شارع العرفاني (المنيا) إلى مراد"
            },
            {
              "dep": "22:45",
              "arr": "02:15 (اليوم التالي)",
              "dur": "3س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى مراد"
            },
            {
              "dep": "22:45",
              "arr": "02:45 (اليوم التالي)",
              "dur": "4س",
              "type": "5 stars",
              "group": "s1",
              "price": "269.72 ج",
              "note": "من أبو قرقاص (المنيا) إلى ميدان رمسيس"
            },
            {
              "dep": "23:30",
              "arr": "02:45 (اليوم التالي)",
              "dur": "3س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى ميدان رمسيس"
            },
            {
              "dep": "23:30",
              "arr": "02:15 (اليوم التالي)",
              "dur": "2س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "323.66 ج",
              "note": "من المنيا إلى مراد"
            }
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لسوبر جيت لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه (فيه كسور). في بعض الاتجاهات الموقع بيعرض رحلات من محطات كتير. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-superjet-operator",
            "s-superjet-site"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "cairo-luxor",
      "from": "القاهرة",
      "to": "الأقصر",
      "distanceKm": 671,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "الأقصر",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "gb-8",
          "city": "from",
          "name": "جو باص: عبد المنعم رياض",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-15",
          "city": "from",
          "name": "جو باص: الجيزة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-27",
          "city": "from",
          "name": "جو باص: محطة مدينه نصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-670",
          "city": "from",
          "name": "جو باص: ستودا",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-76",
          "city": "from",
          "name": "جو باص: القللى",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-98",
          "city": "from",
          "name": "جو باص: السادس من اكتوبر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-57",
          "city": "to",
          "name": "جو باص: الاقصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "bb-EGCAICAI",
          "city": "from",
          "name": "بلو باص: رمسيس الجديدة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGCAICSC",
          "city": "from",
          "name": "بلو باص: نادي السكة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGLXRLUX",
          "city": "to",
          "name": "بلو باص: محطة قطار الأقصر",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGLXRLAM",
          "city": "to",
          "name": "بلو باص: الأقصر (المحاميد)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGLXRLAB",
          "city": "to",
          "name": "بلو باص: الأقصر (أرمنت)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGLXRLEB",
          "city": "to",
          "name": "بلو باص: الأقصر (إسنا)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "ot-580",
          "city": "from",
          "name": "أتوبيسي: القللى",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-584",
          "city": "from",
          "name": "أتوبيسي: صقر قريش",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-888",
          "city": "from",
          "name": "أتوبيسي: مجمع رمسيس",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-585",
          "city": "from",
          "name": "أتوبيسي: أحمد حلمي",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-2011",
          "city": "from",
          "name": "أتوبيسي: مدينة نصر",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-555",
          "city": "to",
          "name": "أتوبيسي: الاقصر",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 230
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 120
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k3",
              "name": "تالجو",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثانية مكيفة",
                  "egp": 550
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        },
        {
          "id": "gobus-official",
          "companyId": "gobus",
          "mode": "bus",
          "label": "جو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "gb-8",
            "gb-15",
            "gb-27",
            "gb-670",
            "gb-76",
            "gb-98"
          ],
          "to": [
            "gb-57"
          ],
          "groups": [
            {
              "id": "bus",
              "label": "أتوبيس"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير من يوم ليوم. وقت الوصول تقريبي حسب الموقع. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-gobus-site"
          ]
        },
        {
          "id": "bluebus-official",
          "companyId": "bluebus",
          "mode": "bus",
          "label": "بلو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "bb-EGCAICAI",
            "bb-EGCAICSC"
          ],
          "to": [
            "bb-EGLXRLUX",
            "bb-EGLXRLAM",
            "bb-EGLXRLAB",
            "bb-EGLXRLEB"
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
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لبلو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه. كل رحلة مكتوب فيها محطة الركوب والنزول، وكل درجة ليها سطر.",
          "source": [
            "s-bluebus-site"
          ]
        },
        {
          "id": "otobeesy-official",
          "companyId": "otobeesy",
          "mode": "bus",
          "label": "أتوبيسي (من الموقع الرسمي)",
          "status": "confirmed",
          "from": [
            "ot-580",
            "ot-584",
            "ot-888",
            "ot-585",
            "ot-2011"
          ],
          "to": [
            "ot-555"
          ],
          "groups": [
            {
              "id": "bus",
              "label": "أتوبيس"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من الموقع الرسمي لأتوبيسي لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. الموقع مش بيكتب اسم درجة الأتوبيس، فبعض الرحلات سعرها أعلى (مثلاً 365 بدل 320 لأسيوط) من غير توضيح السبب. وقت الوصول زي ما الموقع كاتبه (متوقع).",
          "source": [
            "s-otobeesy-site"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "luxor-cairo",
      "from": "الأقصر",
      "to": "القاهرة",
      "distanceKm": 671,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "الأقصر",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "gb-57",
          "city": "from",
          "name": "جو باص: الاقصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-8",
          "city": "to",
          "name": "جو باص: عبد المنعم رياض",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-15",
          "city": "to",
          "name": "جو باص: الجيزة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-27",
          "city": "to",
          "name": "جو باص: محطة مدينه نصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-626",
          "city": "to",
          "name": "جو باص: جسر السويس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-98",
          "city": "to",
          "name": "جو باص: السادس من اكتوبر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "sj-EGLXRLUX",
          "city": "from",
          "name": "سوبر جيت: محطة قطار الأقصر",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAIKAO",
          "city": "to",
          "name": "سوبر جيت: مراد",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAIRAM",
          "city": "to",
          "name": "سوبر جيت: ميدان رمسيس",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "bb-EGLXRLUX",
          "city": "from",
          "name": "بلو باص: محطة قطار الأقصر",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGCAICSC",
          "city": "to",
          "name": "بلو باص: نادي السكة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "ot-555",
          "city": "from",
          "name": "أتوبيسي: الاقصر",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-580",
          "city": "to",
          "name": "أتوبيسي: القللى",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-584",
          "city": "to",
          "name": "أتوبيسي: صقر قريش",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-585",
          "city": "to",
          "name": "أتوبيسي: أحمد حلمي",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        },
        {
          "id": "ot-2011",
          "city": "to",
          "name": "أتوبيسي: مدينة نصر",
          "status": "confirmed",
          "source": "s-otobeesy-site"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 230
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 120
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k3",
              "name": "تالجو",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        },
        {
          "id": "gobus-official",
          "companyId": "gobus",
          "mode": "bus",
          "label": "جو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "gb-57"
          ],
          "to": [
            "gb-8",
            "gb-15",
            "gb-27",
            "gb-626",
            "gb-98"
          ],
          "groups": [
            {
              "id": "bus",
              "label": "أتوبيس"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير من يوم ليوم. وقت الوصول تقريبي حسب الموقع. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-gobus-site"
          ]
        },
        {
          "id": "superjet-official",
          "companyId": "superjet",
          "mode": "bus",
          "label": "سوبر جيت (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "sj-EGLXRLUX"
          ],
          "to": [
            "sj-EGCAIKAO",
            "sj-EGCAIRAM"
          ],
          "groups": [
            {
              "id": "s1",
              "label": "5 stars"
            }
          ],
          "trips": [
            {
              "dep": "23:15",
              "arr": "03:45 (اليوم التالي)",
              "dur": "4س 30د",
              "type": "5 stars",
              "group": "s1",
              "price": "647.33 ج",
              "note": "من محطة قطار الأقصر إلى مراد"
            },
            {
              "dep": "23:15",
              "arr": "04:15 (اليوم التالي)",
              "dur": "5س",
              "type": "5 stars",
              "group": "s1",
              "price": "647.33 ج",
              "note": "من محطة قطار الأقصر إلى ميدان رمسيس"
            }
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لسوبر جيت لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه (فيه كسور). في بعض الاتجاهات الموقع بيعرض رحلات من محطات كتير. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-superjet-operator",
            "s-superjet-site"
          ]
        },
        {
          "id": "bluebus-official",
          "companyId": "bluebus",
          "mode": "bus",
          "label": "بلو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "bb-EGLXRLUX"
          ],
          "to": [
            "bb-EGCAICSC"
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
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لبلو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه. كل رحلة مكتوب فيها محطة الركوب والنزول، وكل درجة ليها سطر.",
          "source": [
            "s-bluebus-site"
          ]
        },
        {
          "id": "otobeesy-official",
          "companyId": "otobeesy",
          "mode": "bus",
          "label": "أتوبيسي (من الموقع الرسمي)",
          "status": "confirmed",
          "from": [
            "ot-555"
          ],
          "to": [
            "ot-580",
            "ot-584",
            "ot-585",
            "ot-2011"
          ],
          "groups": [
            {
              "id": "bus",
              "label": "أتوبيس"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من الموقع الرسمي لأتوبيسي لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. الموقع مش بيكتب اسم درجة الأتوبيس، فبعض الرحلات سعرها أعلى (مثلاً 365 بدل 320 لأسيوط) من غير توضيح السبب. وقت الوصول زي ما الموقع كاتبه (متوقع).",
          "source": [
            "s-otobeesy-site"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "cairo-aswan",
      "from": "القاهرة",
      "to": "أسوان",
      "distanceKm": 879,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "أسوان",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 250
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 150
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k3",
              "name": "تالجو",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثانية مكيفة",
                  "egp": 750
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "aswan-cairo",
      "from": "أسوان",
      "to": "القاهرة",
      "distanceKm": 879,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "أسوان",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "sj-EGASWASW",
          "city": "from",
          "name": "سوبر جيت: أسوان، سعد زغلول",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAIKAO",
          "city": "to",
          "name": "سوبر جيت: مراد",
          "status": "confirmed",
          "source": "s-superjet-site"
        },
        {
          "id": "sj-EGCAIRAM",
          "city": "to",
          "name": "سوبر جيت: ميدان رمسيس",
          "status": "confirmed",
          "source": "s-superjet-site"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 150
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 250
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k3",
              "name": "تالجو",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        },
        {
          "id": "superjet-official",
          "companyId": "superjet",
          "mode": "bus",
          "label": "سوبر جيت (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "sj-EGASWASW"
          ],
          "to": [
            "sj-EGCAIKAO",
            "sj-EGCAIRAM"
          ],
          "groups": [
            {
              "id": "s1",
              "label": "5 stars"
            }
          ],
          "trips": [
            {
              "dep": "17:30",
              "arr": "03:45 (اليوم التالي)",
              "dur": "10س 15د",
              "type": "5 stars",
              "group": "s1",
              "price": "809.16 ج",
              "note": "من أسوان، سعد زغلول إلى مراد"
            },
            {
              "dep": "17:30",
              "arr": "04:15 (اليوم التالي)",
              "dur": "10س 45د",
              "type": "5 stars",
              "group": "s1",
              "price": "809.16 ج",
              "note": "من أسوان، سعد زغلول إلى ميدان رمسيس"
            }
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لسوبر جيت لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه (فيه كسور). في بعض الاتجاهات الموقع بيعرض رحلات من محطات كتير. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-superjet-operator",
            "s-superjet-site"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "alex-cairo",
      "from": "الإسكندرية",
      "to": "القاهرة",
      "distanceKm": 208,
      "summary": "جدول وأسعار القطارات من موقع الحجز الرسمي، ليوم واحد. المواعيد تقريبية.",
      "stations": [
        {
          "id": "off-from",
          "city": "from",
          "name": "الإسكندرية",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "off-to",
          "city": "to",
          "name": "القاهرة",
          "status": "confirmed",
          "source": "s-enr-booking-video",
          "note": "الاسم زي ما بيظهر في موقع الحجز الرسمي"
        },
        {
          "id": "gb-64",
          "city": "from",
          "name": "جو باص: سيدي جابر _ سموحة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-18",
          "city": "from",
          "name": "جو باص: محرم بك",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-635",
          "city": "from",
          "name": "جو باص: الكيلو 21",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-145",
          "city": "from",
          "name": "جو باص: ميامى",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-8",
          "city": "to",
          "name": "جو باص: عبد المنعم رياض",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-87",
          "city": "to",
          "name": "جو باص: التجمع الخامس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-27",
          "city": "to",
          "name": "جو باص: محطة مدينه نصر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-85",
          "city": "to",
          "name": "جو باص: رمسيس",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-9",
          "city": "to",
          "name": "جو باص: مكتب نادي السكة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-42",
          "city": "to",
          "name": "جو باص: مدينة الرحاب",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-43",
          "city": "to",
          "name": "جو باص: مدينتي",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-98",
          "city": "to",
          "name": "جو باص: السادس من اكتوبر",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-15",
          "city": "to",
          "name": "جو باص: الجيزة",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "gb-670",
          "city": "to",
          "name": "جو باص: ستودا",
          "status": "confirmed",
          "source": "s-gobus-site"
        },
        {
          "id": "bb-EGALEALE",
          "city": "from",
          "name": "بلو باص: محرم بك",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGCAICEM",
          "city": "to",
          "name": "بلو باص: المعادي (إمارات مصر)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGCAICAI",
          "city": "to",
          "name": "بلو باص: رمسيس الجديدة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGCAICSC",
          "city": "to",
          "name": "بلو باص: نادي السكة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        }
      ],
      "offers": [
        {
          "id": "enr-official",
          "companyId": "enr",
          "mode": "train",
          "label": "قطارات السكة الحديد (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "off-from"
          ],
          "to": [
            "off-to"
          ],
          "classes": [
            {
              "id": "k0",
              "name": "ثالثة تهوية",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة تهوية",
                  "egp": 65
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k1",
              "name": "خاص",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k2",
              "name": "ثالثة مكيفة",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 90
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k3",
              "name": "تالجو",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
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
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            },
            {
              "id": "k4",
              "name": "ثالثة مكيفة بحري",
              "note": "نوع القطار زي ما هو مكتوب في موقع الحجز",
              "prices": [
                {
                  "cls": "ثالثة مكيفة",
                  "egp": 90
                }
              ],
              "status": "confirmed",
              "source": [
                "s-enr-booking-video"
              ]
            }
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
          ],
          "note": "الجدول والأسعار من موقع حجز السكة الحديد الرسمي (تسجيل شاشة ليوم واحد). المواعيد تقريبية وممكن تتغير من يوم لتاني. السعر لكل درجة زي ما ظهر في الموقع. أرقام الكراسي المتاحة مش مسجلة.",
          "source": [
            "s-enr-booking-video"
          ]
        },
        {
          "id": "gobus-official",
          "companyId": "gobus",
          "mode": "bus",
          "label": "جو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "gb-64",
            "gb-18",
            "gb-635",
            "gb-145"
          ],
          "to": [
            "gb-8",
            "gb-87",
            "gb-27",
            "gb-85",
            "gb-9",
            "gb-42",
            "gb-43",
            "gb-98",
            "gb-15",
            "gb-670"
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
          ],
          "note": "الرحلات والأسعار من صفحة البحث في موقع جو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير من يوم ليوم. وقت الوصول تقريبي حسب الموقع. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-gobus-site"
          ]
        },
        {
          "id": "bluebus-official",
          "companyId": "bluebus",
          "mode": "bus",
          "label": "بلو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "bb-EGALEALE"
          ],
          "to": [
            "bb-EGCAICEM",
            "bb-EGCAICAI",
            "bb-EGCAICSC"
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
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لبلو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه. كل رحلة مكتوب فيها محطة الركوب والنزول، وكل درجة ليها سطر.",
          "source": [
            "s-bluebus-site"
          ]
        }
      ],
      "otherNote": "الأتوبيسات على الخط ده لسه ما اتضافتش.",
      "booking": {
        "train": [
          "موقع السكة الحديد وتطبيق Egyptian National Railways (جوجل بلاي وآب ستور)",
          "الخط الصوتي 24 ساعة: 1661 من الموبايل أو 09000661 من الأرضي",
          "شبابيك المحطات، وماكينات الحجز الذاتي، ومكاتب المدينة خارج المحطات",
          "منافذ الدفع الإلكتروني: فوري، أمان، ضامن وغيرهم"
        ]
      }
    },
    {
      "id": "cairo-qena",
      "from": "القاهرة",
      "to": "قنا",
      "summary": "مواعيد وأسعار بلو باص من موقع الحجز الرسمي، ليوم واحد. المواعيد والأسعار تقريبية.",
      "stations": [
        {
          "id": "bb-EGCAICAI",
          "city": "from",
          "name": "بلو باص: رمسيس الجديدة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGCAICSC",
          "city": "from",
          "name": "بلو باص: نادي السكة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGQENQQB",
          "city": "to",
          "name": "بلو باص: قنا (قفط)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        }
      ],
      "offers": [
        {
          "id": "bluebus-official",
          "companyId": "bluebus",
          "mode": "bus",
          "label": "بلو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "bb-EGCAICAI",
            "bb-EGCAICSC"
          ],
          "to": [
            "bb-EGQENQQB"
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
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لبلو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-bluebus-site"
          ]
        }
      ],
      "otherNote": "الخط ده متاح عند بلو باص بس لحد دلوقتي."
    },
    {
      "id": "cairo-sohag",
      "from": "القاهرة",
      "to": "سوهاج",
      "summary": "مواعيد وأسعار بلو باص من موقع الحجز الرسمي، ليوم واحد. المواعيد والأسعار تقريبية.",
      "stations": [
        {
          "id": "bb-EGCAICAI",
          "city": "from",
          "name": "بلو باص: رمسيس الجديدة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGCAICSC",
          "city": "from",
          "name": "بلو باص: نادي السكة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGSOHSER",
          "city": "to",
          "name": "بلو باص: سوهاج (الري)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        }
      ],
      "offers": [
        {
          "id": "bluebus-official",
          "companyId": "bluebus",
          "mode": "bus",
          "label": "بلو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "bb-EGCAICAI",
            "bb-EGCAICSC"
          ],
          "to": [
            "bb-EGSOHSER"
          ],
          "groups": [
            {
              "id": "c5",
              "label": "Comfort Class"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لبلو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-bluebus-site"
          ]
        }
      ],
      "otherNote": "الخط ده متاح عند بلو باص بس لحد دلوقتي."
    },
    {
      "id": "sohag-cairo",
      "from": "سوهاج",
      "to": "القاهرة",
      "summary": "مواعيد وأسعار بلو باص من موقع الحجز الرسمي، ليوم واحد. المواعيد والأسعار تقريبية.",
      "stations": [
        {
          "id": "bb-EGSOHSOH",
          "city": "from",
          "name": "بلو باص: سوهاج (دار الطب)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGCAICSC",
          "city": "to",
          "name": "بلو باص: نادي السكة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGCAICAI",
          "city": "to",
          "name": "بلو باص: رمسيس الجديدة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        }
      ],
      "offers": [
        {
          "id": "bluebus-official",
          "companyId": "bluebus",
          "mode": "bus",
          "label": "بلو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "bb-EGSOHSOH"
          ],
          "to": [
            "bb-EGCAICSC",
            "bb-EGCAICAI"
          ],
          "groups": [
            {
              "id": "c5",
              "label": "Comfort Class"
            }
          ],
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
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لبلو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-bluebus-site"
          ]
        }
      ],
      "otherNote": "الخط ده متاح عند بلو باص بس لحد دلوقتي."
    },
    {
      "id": "cairo-qus",
      "from": "القاهرة",
      "to": "قوص",
      "summary": "مواعيد وأسعار بلو باص من موقع الحجز الرسمي، ليوم واحد. المواعيد والأسعار تقريبية.",
      "stations": [
        {
          "id": "bb-EGCAICAI",
          "city": "from",
          "name": "بلو باص: رمسيس الجديدة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGCAICSC",
          "city": "from",
          "name": "بلو باص: نادي السكة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGAMKALM",
          "city": "to",
          "name": "بلو باص: قوص",
          "status": "confirmed",
          "source": "s-bluebus-site"
        }
      ],
      "offers": [
        {
          "id": "bluebus-official",
          "companyId": "bluebus",
          "mode": "bus",
          "label": "بلو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "bb-EGCAICAI",
            "bb-EGCAICSC"
          ],
          "to": [
            "bb-EGAMKALM"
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
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لبلو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-bluebus-site"
          ]
        }
      ],
      "otherNote": "الخط ده متاح عند بلو باص بس لحد دلوقتي."
    },
    {
      "id": "giza-hurghada",
      "from": "الجيزة",
      "to": "الغردقة",
      "summary": "مواعيد وأسعار بلو باص من موقع الحجز الرسمي، ليوم واحد. المواعيد والأسعار تقريبية.",
      "stations": [
        {
          "id": "bb-EGSPXGOE",
          "city": "from",
          "name": "بلو باص: الجيزة (٦ أكتوبر، الحصري)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGHRGHUG",
          "city": "to",
          "name": "بلو باص: الغردقة (الأحياء)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGHRGHUR",
          "city": "to",
          "name": "بلو باص: الغردقة (الوطنية)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        }
      ],
      "offers": [
        {
          "id": "bluebus-official",
          "companyId": "bluebus",
          "mode": "bus",
          "label": "بلو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "bb-EGSPXGOE"
          ],
          "to": [
            "bb-EGHRGHUG",
            "bb-EGHRGHUR"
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
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لبلو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-bluebus-site"
          ]
        }
      ],
      "otherNote": "الخط ده متاح عند بلو باص بس لحد دلوقتي."
    },
    {
      "id": "hurghada-giza",
      "from": "الغردقة",
      "to": "الجيزة",
      "summary": "مواعيد وأسعار بلو باص من موقع الحجز الرسمي، ليوم واحد. المواعيد والأسعار تقريبية.",
      "stations": [
        {
          "id": "bb-EGHRGHEN",
          "city": "from",
          "name": "بلو باص: الغردقة (شارع النصر)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGHRGHUR",
          "city": "from",
          "name": "بلو باص: الغردقة (الوطنية)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGSPXGOE",
          "city": "to",
          "name": "بلو باص: الجيزة (٦ أكتوبر، الحصري)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGSPXGIZ",
          "city": "to",
          "name": "بلو باص: الجيزة",
          "status": "confirmed",
          "source": "s-bluebus-site"
        },
        {
          "id": "bb-EGSPXGCA",
          "city": "to",
          "name": "بلو باص: الجيزة (شيل أوت، طريق القاهرة الإسكندرية)",
          "status": "confirmed",
          "source": "s-bluebus-site"
        }
      ],
      "offers": [
        {
          "id": "bluebus-official",
          "companyId": "bluebus",
          "mode": "bus",
          "label": "بلو باص (من موقع الحجز الرسمي)",
          "status": "confirmed",
          "from": [
            "bb-EGHRGHEN",
            "bb-EGHRGHUR"
          ],
          "to": [
            "bb-EGSPXGOE",
            "bb-EGSPXGIZ",
            "bb-EGSPXGCA"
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
          ],
          "note": "الرحلات والأسعار من موقع الحجز الرسمي لبلو باص لنفس يوم واحد، من غير تاريخ، فالمواعيد والأسعار تقريبية وممكن تتغير. السعر زي ما الموقع بيعرضه. كل رحلة مكتوب فيها محطة الركوب والنزول.",
          "source": [
            "s-bluebus-site"
          ]
        }
      ],
      "otherNote": "الخط ده متاح عند بلو باص بس لحد دلوقتي."
    }
  ],
  "companies": [
    {
      "id": "enr",
      "type": "train",
      "name": "السكة الحديد (الهيئة القومية لسكك حديد مصر)",
      "site": "https://www.enr.gov.eg/En/",
      "phones": [
        {
          "label": "حجز صوتي من الموبايل",
          "num": "1661"
        },
        {
          "label": "من الأرضي",
          "num": "09000661"
        }
      ],
      "apps": "تطبيق Egyptian National Railways",
      "status": "reported",
      "note": "الموقع رسمي واتأكدنا منه (صفحة الحجز). الأرقام من بيان الهيئة منقول في الصحافة، ومواعيد وأسعار القاهرة والإسكندرية لسه من مصادر تجميعية مش من الموقع.",
      "source": [
        "s-enr",
        "s-enr-phone"
      ]
    },
    {
      "id": "superjet",
      "type": "bus",
      "name": "سوبر جيت (الاتحاد العربي للنقل البري والسياحة)",
      "site": "https://www.superjet.com.eg/en",
      "siteNote": "الموقع الرسمي superjet.com.eg (الشركة مرخصة في غرفة شركات السياحة). صفحة الحجز فيه بتشغّل نفس نظام الحجز (رقم الموزع 755737) اللي بنجيب منه رحلات وأسعار سوبر جيت في التطبيق. الأرقام من الصحافة.",
      "phones": [
        {
          "label": "الخط الساخن",
          "num": "19157"
        },
        {
          "label": "واتساب",
          "num": "01070366339"
        }
      ],
      "status": "confirmed",
      "note": "شركة حكومية. رحلات وأسعار العروض المؤكدة من نظام الحجز المدمج في موقع الشركة الرسمي. عروض القاهرة-الإسكندرية والقاهرة-أسيوط والقاهرة-المنيا الأقدم من الصحافة لسه مذكورة كـ\"مذكور في مصدر\". الأرقام من الصحافة.",
      "source": [
        "s-superjet-operator",
        "s-superjet-site",
        "s-youm7-superjet-hot"
      ]
    },
    {
      "id": "westdelta",
      "type": "bus",
      "name": "غرب ووسط الدلتا للنقل والسياحة (West Bus)",
      "site": "https://west-bus.com",
      "phones": [
        {
          "label": "رقم مختصر",
          "num": "15649"
        },
        {
          "label": "الخط الساخن الموحد",
          "num": "5900"
        }
      ],
      "status": "reported",
      "note": "شركة حكومية، مقرها الإسكندرية.",
      "source": [
        "s-westdelta",
        "s-wiki-westdelta"
      ]
    },
    {
      "id": "eastdelta",
      "type": "bus",
      "name": "شرق الدلتا للنقل والسياحة",
      "site": "https://eastdelta-travel.com",
      "phones": [
        {
          "label": "الرقم الموحد",
          "num": "5900"
        }
      ],
      "status": "reported",
      "note": "شركة حكومية.",
      "source": [
        "s-osboa"
      ]
    },
    {
      "id": "egybus",
      "type": "bus",
      "name": "إيجي باص",
      "site": "",
      "siteNote": "الدومين eg-bus.com اتذكر باسم إيجي باص في مصدر، وباسم سوبر جيت في مصدر تاني. غير مؤكد.",
      "phones": [
        {
          "label": "الرقم الموحد",
          "num": "5900"
        }
      ],
      "status": "conflict",
      "note": "شركة حكومية.",
      "source": [
        "s-gomhuria",
        "s-osboa"
      ]
    },
    {
      "id": "upperegypt",
      "type": "bus",
      "name": "الصعيد للنقل والسياحة",
      "site": "",
      "siteNote": "ما لقيتش موقع أو رقم رسمي.",
      "phones": [],
      "status": "reported",
      "note": "مقرها 4 ش يوسف عباس، مدينة نصر، القاهرة (غرفة الشركات السياحية).",
      "source": [
        "s-etaa"
      ]
    },
    {
      "id": "gobus",
      "type": "bus",
      "name": "جو باص (Go Bus)",
      "site": "https://go-bus.com/en",
      "phones": [
        {
          "label": "الخط الساخن (من دليل غير رسمي)",
          "num": "19567"
        }
      ],
      "status": "confirmed",
      "note": "شركة خاصة، وفي تطبيق على جوجل بلاي. الرحلات والأسعار من موقع الحجز الرسمي.",
      "source": [
        "s-gobus-site",
        "s-gobus",
        "s-gobus-hot"
      ]
    },
    {
      "id": "bluebus",
      "type": "bus",
      "name": "بلو باص (Blue Bus)",
      "site": "https://bluebus.com.eg/",
      "phones": [
        {
          "label": "الخط الساخن (من موقعهم)",
          "num": "16128"
        }
      ],
      "status": "confirmed",
      "note": "شركة خاصة، ولها صفحة حجز للقاهرة والإسكندرية.",
      "source": [
        "s-bluebus"
      ]
    },
    {
      "id": "busmisr",
      "type": "bus",
      "name": "باص مصر (BusMisr)",
      "site": "https://busmisr.com/",
      "phones": [],
      "status": "reported",
      "note": "ما اتأكدتش من خطوطها للإسكندرية ولا من رقمها.",
      "source": [
        "s-busmisr"
      ]
    },
    {
      "id": "otobeesy",
      "type": "bus",
      "name": "أتوبيسي (Otobeesy)",
      "site": "https://otobeesy.com/",
      "phones": [],
      "status": "confirmed",
      "note": "الموقع الرسمي للشركة. ما فيش رقم تليفون اتأكدنا منه.",
      "source": [
        "s-otobeesy-site"
      ]
    }
  ],
  "sources": {
    "s-enr": {
      "title": "موقع السكة الحديد (حجز وجدول القطارات)",
      "url": "https://www.enr.gov.eg/En/TrainSchedule.aspx",
      "date": "2026-12-01"
    },
    "s-enr-phone": {
      "title": "أرقام خدمة عملاء السكة الحديد (اليوم السابع)",
      "url": "https://www.youm7.com/story/2026/11/26/%D8%A3%D8%B1%D9%82%D8%A7%D9%85-%D8%AE%D8%AF%D9%85%D8%A9-%D8%B9%D9%85%D9%84%D8%A7%D8%A1-%D8%A7%D9%84%D8%B3%D9%83%D8%A9-%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AF-%D8%AA%D8%B9%D8%B1%D9%81-%D8%B9%D9%84%D9%89-%D8%B7%D8%B1%D9%82-%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D8%B5%D9%84-%D9%88%D8%AA%D9%82%D8%AF%D9%8A%D9%85/7633224",
      "date": "2026-11-26"
    },
    "s-egypttrains": {
      "title": "جدول وأسعار قطارات القاهرة الإسكندرية (egypttrains.com، موقع تجميعي)",
      "url": "https://egypttrains.com/cairo/alexandria?lang=en",
      "date": "2026-12-01"
    },
    "s-cairo24": {
      "title": "مواعيد قطارات القاهرة الإسكندرية 1 ديسمبر (القاهرة 24)",
      "url": "https://www.cairo24.com/2538764",
      "date": "2026-12-01"
    },
    "s-amwal": {
      "title": "مواعيد القطارات اليوم من القاهرة إلى الإسكندرية (أموال الغد)",
      "url": "https://amwalalghad.com/2026/12/01/%D9%85%D9%88%D8%A7%D8%B9%D9%8A%D8%AF-%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D9%8A%D9%88%D9%85-%D9%85%D9%86-%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-%D8%A5%D9%84%D9%89-62/",
      "date": "2026-12-01"
    },
    "s-egyin": {
      "title": "أسعار تذاكر قطارات ديسمبر 2026 (إيجي إن)",
      "url": "https://www.egyin.com/article/162657/",
      "date": "2026-11-25"
    },
    "s-ezayarooh": {
      "title": "مواصلات القاهرة إلى الإسكندرية 2026 (Multi Transit)",
      "url": "https://ezayarooh.com/ar/articles/%D9%85%D9%88%D8%A7%D8%B5%D9%84%D8%A7%D8%AA-%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-%D8%A5%D9%84%D9%89-%D8%A7%D9%84%D8%A5%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9-2026_-%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D8%B1-%D9%88%D8%A7%D9%84%D8%A3%D8%AA%D9%88%D8%A8%D9%8A%D8%B3-%D9%88%D8%A7%D9%84%D8%A3%D8%B3%D8%B9%D8%A7%D8%B1-%D9%88%D8%A7%D9%84%D9%85%D9%88%D8%A7%D8%B9%D9%8A%D8%AF/",
      "date": "2026-10-13"
    },
    "s-youm7-superjet": {
      "title": "مواعيد وأسعار تذاكر سوبر جيت بين القاهرة والإسكندرية (اليوم السابع)",
      "url": "https://www.youm7.com/story/2026/11/29/%D9%85%D9%88%D8%A7%D8%B9%D9%8A%D8%AF-%D9%88%D8%A3%D8%B3%D8%B9%D8%A7%D8%B1-%D8%AA%D8%B0%D8%A7%D9%83%D8%B1-%D8%B3%D9%88%D8%A8%D8%B1-%D8%AC%D9%8A%D8%AA-%D8%A8%D9%8A%D9%86-%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-%D9%88%D8%A7%D9%84%D8%A5%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9-%D8%AA%D8%A8%D8%AF%D8%A3-%D9%85%D9%86/7636377",
      "date": "2026-11-29"
    },
    "s-youm7-superjet-hot": {
      "title": "سوبر جيت: طرق الحجز والاستعلام (اليوم السابع)",
      "url": "https://www.youm7.com/story/2026/11/11/%D8%B3%D9%88%D8%A8%D8%B1-%D8%AC%D9%8A%D8%AA-%D8%AA%D8%AF%D8%B9%D9%85-%D8%A3%D8%B3%D8%B7%D9%88%D9%84%D9%87%D8%A7-%D8%A8%D9%80-56-%D8%AD%D8%A7%D9%81%D9%84%D8%A9-%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9-%D9%88%D8%AA%D8%AA%D9%88%D8%B3%D8%B9-%D9%81%D9%8A/7614600",
      "date": "2026-11-11"
    },
    "s-tafsela": {
      "title": "أسعار تذاكر السوبر جيت (تفاصيل)",
      "url": "https://www.tafsela.net/106069",
      "date": "2026-11-09"
    },
    "s-westdelta": {
      "title": "غرب الدلتا تعلن أرقام الحجز (الجمهور)",
      "url": "https://www.algomhor.com/504166",
      "date": "2026-10-30"
    },
    "s-wiki-westdelta": {
      "title": "غرب ووسط الدلتا (ويكيبيديا)",
      "url": "https://ar.wikipedia.org/wiki/%D8%BA%D8%B1%D8%A8_%D9%88%D9%88%D8%B3%D8%B7_%D8%A7%D9%84%D8%AF%D9%84%D8%AA%D8%A7_%D9%84%D9%84%D9%86%D9%82%D9%84_%D9%88%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9",
      "date": "2026-12-01"
    },
    "s-osboa": {
      "title": "4 طرق لحجز تذاكر شركات وزارة النقل (الأسبوع)",
      "url": "https://www.elaosboa.com/3033217/",
      "date": "2026-11-24"
    },
    "s-gomhuria": {
      "title": "إيجي باص وشرق وغرب ووسط الدلتا: طرق الحجز (الجمهور)",
      "url": "https://www.algomhor.com/501339",
      "date": "2026-10-25"
    },
    "s-etaa": {
      "title": "غرفة شركات ووكالات السفر والسياحة: الصعيد للنقل والسياحة",
      "url": "https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=402",
      "date": "2026-12-01"
    },
    "s-gobus": {
      "title": "موقع جو باص",
      "url": "https://go-bus.com/en",
      "date": "2026-12-01"
    },
    "s-gobus-hot": {
      "title": "دليل الخطوط الساخنة: جو باص (غير رسمي)",
      "url": "https://hotlines.tel/en/sps/1760",
      "date": "2026-12-01"
    },
    "s-bluebus": {
      "title": "موقع بلو باص: صفحة الإسكندرية",
      "url": "https://bluebus.com.eg/destinations/alexandria",
      "date": "2026-12-01"
    },
    "s-busmisr": {
      "title": "موقع باص مصر: المحطات",
      "url": "https://busmisr.com/website/stations",
      "date": "2026-12-01"
    },
    "s-youm7-sj-assiut": {
      "title": "سوبر جيت القاهرة أسيوط: 13 محطة وتذكرة 305 (اليوم السابع)",
      "url": "https://www.youm7.com/story/2026/11/22/%D9%85%D9%88%D8%A7%D8%B9%D9%8A%D8%AF-%D9%88%D8%A3%D8%B3%D8%B9%D8%A7%D8%B1-%D8%B1%D8%AD%D9%84%D8%A7%D8%AA-%C2%AB%D8%B3%D9%88%D8%A8%D8%B1-%D8%AC%D9%8A%D8%AA%C2%BB-%D8%A8%D9%8A%D9%86-%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-%D9%88%D8%A3%D8%B3%D9%8A%D9%88%D8%B7-13-%D9%85%D8%AD%D8%B7%D8%A9/7628231",
      "date": "2026-11-22"
    },
    "s-cairo24-sj-assiut": {
      "title": "أسعار تذاكر سوبر جيت من القاهرة لأسيوط (القاهرة 24)",
      "url": "https://www.cairo24.com/2534249",
      "date": "2026-11-23"
    },
    "s-trans2day-gobus-assiut": {
      "title": "مواعيد وأسعار جو باص من القاهرة إلى أسيوط (ترانس توداي)",
      "url": "https://www.trans2day.com/6-%d8%a3%d8%aa%d9%88%d8%a8%d9%8a%d8%b3%d8%a7%d8%aa-%d8%aa%d8%aa%d8%ad%d8%b1%d9%83-%d8%b5%d8%a8%d8%a7%d8%ad%d9%8b%d8%a7-%d9%85%d9%88%d8%a7%d8%b9%d9%8a%d8%af-%d9%88%d8%a3%d8%b3%d8%b9%d8%a7%d8%b1/",
      "date": "2026-10-15"
    },
    "s-trans2day-minigo": {
      "title": "مواعيد مينى جو باص القاهرة أسيوط ومكاتب جو باص (ترانس توداي)",
      "url": "https://www.trans2day.com/%d9%85%d8%a7%d9%81%d9%8a%d8%b4-%d8%a3%d8%aa%d9%88%d8%a8%d9%8a%d8%b3%d8%a7%d8%aa-%d9%85%d9%88%d8%a7%d8%b9%d9%8a%d8%af-6-%d8%b1%d8%ad%d9%84%d8%a7%d8%aa-%d9%85%d9%8a%d9%86%d9%89-%d8%ac%d9%88-%d8%a8/",
      "date": "2026-11-08"
    },
    "s-almsryalaan": {
      "title": "مواعيد قطارات القاهرة أسيوط والعكس (المصري الآن)",
      "url": "https://www.almsryalaan.com/article/77447/%D9%85%D9%88%D8%A7%D8%B9%D9%8A%D8%AF-%D9%82%D8%B7%D8%A7%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-%D8%A3%D8%B3%D9%8A%D9%88%D8%B7-%D9%88%D8%A7%D9%84%D8%B9%D9%83%D8%B3-%D9%88%D8%A3%D8%B3%D8%B9%D8%A7%D8%B1-%D8%A7%D9%84%D8%AA%D8%B0%D8%A7%D9%83%D8%B1",
      "date": "2026-09-26"
    },
    "s-almasry-4353659": {
      "title": "أسعار تذاكر قطارات VIP والإسباني والفرنساوي على خطوط الصعيد (المصري اليوم)",
      "url": "https://www.almasryalyoum.com/news/details/4353659",
      "date": "2026-09-06"
    },
    "s-almal": {
      "title": "مواعيد قطارات الصعيد اليوم 1 ديسمبر 2026 (جريدة المال)",
      "url": "https://almalnews.com/2150657/%D9%85%D9%88%D8%A7%D8%B9%D9%8A%D8%AF-%D9%82%D8%B7%D8%A7%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D8%B5%D8%B9%D9%8A%D8%AF-%D8%A7%D9%84%D9%8A%D9%88%D9%85-%D8%A7%D9%84%D8%AB%D9%84%D8%A7%D8%AB%D8%A7%D8%A1-1-%D8%AF%D9%8A%D8%B3%D9%85%D8%A8%D8%B1/",
      "date": "2026-12-01"
    },
    "s-youm7-sj-minya": {
      "title": "مواعيد رحلات سوبر جيت بين القاهرة والمنيا (اليوم السابع)",
      "url": "https://www.youm7.com/story/2026/11/24/%D8%AA%D8%B9%D8%B1%D9%81-%D8%B9%D9%84%D9%89-%D9%85%D9%88%D8%A7%D8%B9%D9%8A%D8%AF-%D8%B1%D8%AD%D9%84%D8%A7%D8%AA-%D8%B3%D9%88%D8%A8%D8%B1-%D8%AC%D9%8A%D8%AA-%D8%A8%D9%8A%D9%86-%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-%D9%88%D8%A7%D9%84%D9%85%D9%86%D9%8A%D8%A7-%D9%88%D8%B7%D8%B1%D9%82/7631511",
      "date": "2026-11-24"
    },
    "s-trans2day-sj-minya": {
      "title": "أتوبيسات السوبر جيت من القاهرة إلى المنيا بسعر 205 جنيه (ترانس توداي)",
      "url": "https://www.trans2day.com/%d8%a7%d9%84%d8%aa%d8%b0%d9%83%d8%b1%d8%a9-%d8%a8%d9%80-205-%d8%ac%d9%86%d9%8a%d9%87%d9%8b%d8%a7-%d8%a7%d9%84%d9%86%d9%82%d9%84-%d8%aa%d8%b9%d9%84%d9%86-%d8%b9%d9%86-%d9%85%d9%88%d8%a7/",
      "date": "2026-11-25"
    },
    "s-trans2day-936": {
      "title": "قطار 936 VIP القاهرة المنيا: محطات وأسعار (ترانس توداي)",
      "url": "https://www.trans2day.com/vip-%d9%8a%d8%aa%d9%88%d9%82%d9%81-4-%d9%85%d8%ad%d8%b7%d8%a7%d8%aa-%d9%81%d9%82%d8%b7-%d9%85%d9%86-%d8%a7%d9%84%d9%82%d8%a7%d9%87%d8%b1%d8%a9-%d8%a5%d9%84%d9%89-%d8%a7%d9%84%d9%85%d9%86/",
      "date": "2026-10-27"
    },
    "s-almasry-4391996": {
      "title": "حركة قطارات القاهرة المنيا 25 أكتوبر 2026 (المصري اليوم)",
      "url": "https://www.almasryalyoum.com/news/details/4391996",
      "date": "2026-10-25"
    },
    "s-almasry-4356574": {
      "title": "قطارات أبو الهول 2006 و2014 وأسعار الصعيد (المصري اليوم)",
      "url": "https://www.almasryalyoum.com/news/details/4356574",
      "date": "2026-09-10"
    },
    "s-almasry-4366037": {
      "title": "أسعار تذاكر التالجو والروسي إلى الوجه القبلي (المصري اليوم)",
      "url": "https://www.almasryalyoum.com/news/details/4366037",
      "date": "2026-09-23"
    },
    "s-enr-booking-video": {
      "title": "موقع حجز السكة الحديد الرسمي (تسجيلات شاشة صورها مصطفى)",
      "url": "https://www.enr.gov.eg/En/",
      "date": "2026-12-01"
    },
    "s-gobus-site": {
      "title": "موقع جو باص الرسمي: صفحة البحث عن الرحلات (go-bus.com)",
      "url": "https://go-bus.com/",
      "date": "2026-12-02"
    },
    "s-superjet-operator": {
      "title": "موقع سوبر جيت الرسمي (superjet.com.eg)، صفحة الحجز المدمجة بنفس رقم الموزع 755737",
      "url": "https://www.superjet.com.eg/en?city_to_id=107",
      "date": "2026-12-03"
    },
    "s-superjet-site": {
      "title": "صفحة الحجز على منصة تذاكر (superjet.transport-ticket.com): نفس نظام الحجز المدمج في موقع سوبر جيت الرسمي",
      "url": "https://superjet.transport-ticket.com/?retailerPartnerNumber=755737&marketingCarrierCode=SUJT&locale=en",
      "date": "2026-12-02"
    },
    "s-bluebus-site": {
      "title": "موقع حجز بلو باص الرسمي (bluebus.com.eg)",
      "url": "https://bluebus.com.eg/ar",
      "date": "2026-12-02"
    },
    "s-otobeesy-site": {
      "title": "الموقع الرسمي لشركة أتوبيسي (otobeesy.com)",
      "url": "https://otobeesy.com/",
      "date": "2026-12-02"
    }
  }
};
