// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: derived/2026-11-21/DIFF.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "derived/2026-11-21/DIFF.edn",
  "sourceSha256": "7bef366b04ed686cc0e5772c2e6a338ecb34d194388827b92d780df08fa7fe8e",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj20261121DiffRecord",
  "Obj20261121DiffSdgItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":area-codes-only-in-new",
    "keyKind": "keyword",
    "localName": "area-codes-only-in-new",
    "osdkProperty": "areaCodesOnlyInNew",
    "occurrences": 2
  },
  {
    "ednKey": ":area-codes-only-in-old",
    "keyKind": "keyword",
    "localName": "area-codes-only-in-old",
    "osdkProperty": "areaCodesOnlyInOld",
    "occurrences": 2
  },
  {
    "ednKey": ":area-codes-value-differ",
    "keyKind": "keyword",
    "localName": "area-codes-value-differ",
    "osdkProperty": "areaCodesValueDiffer",
    "occurrences": 2
  },
  {
    "ednKey": ":area-codes-value-differ-count",
    "keyKind": "keyword",
    "localName": "area-codes-value-differ-count",
    "osdkProperty": "areaCodesValueDifferCount",
    "occurrences": 2
  },
  {
    "ednKey": ":codes-in-both",
    "keyKind": "keyword",
    "localName": "codes-in-both",
    "osdkProperty": "codesInBoth",
    "occurrences": 1
  },
  {
    "ednKey": ":codes-only-in-new",
    "keyKind": "keyword",
    "localName": "codes-only-in-new",
    "osdkProperty": "codesOnlyInNew",
    "occurrences": 1
  },
  {
    "ednKey": ":codes-only-in-old",
    "keyKind": "keyword",
    "localName": "codes-only-in-old",
    "osdkProperty": "codesOnlyInOld",
    "occurrences": 1
  },
  {
    "ednKey": ":country/iso3",
    "keyKind": "keyword",
    "namespace": "country",
    "localName": "iso3",
    "osdkProperty": "countryIso3",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk",
    "keyKind": "keyword",
    "localName": "crosswalk",
    "osdkProperty": "crosswalk",
    "occurrences": 1
  },
  {
    "ednKey": ":diff/id",
    "keyKind": "keyword",
    "namespace": "diff",
    "localName": "id",
    "osdkProperty": "diffId",
    "occurrences": 1
  },
  {
    "ednKey": ":diff/note",
    "keyKind": "keyword",
    "namespace": "diff",
    "localName": "note",
    "osdkProperty": "diffNote",
    "occurrences": 1
  },
  {
    "ednKey": ":diff/sources",
    "keyKind": "keyword",
    "namespace": "diff",
    "localName": "sources",
    "osdkProperty": "diffSources",
    "occurrences": 1
  },
  {
    "ednKey": ":differing-fields",
    "keyKind": "keyword",
    "localName": "differing-fields",
    "osdkProperty": "differingFields",
    "occurrences": 4
  },
  {
    "ednKey": ":dimensions",
    "keyKind": "keyword",
    "localName": "dimensions",
    "osdkProperty": "dimensions",
    "occurrences": 4
  },
  {
    "ednKey": ":entries",
    "keyKind": "keyword",
    "localName": "entries",
    "osdkProperty": "entries",
    "occurrences": 2
  },
  {
    "ednKey": ":geo/m49",
    "keyKind": "keyword",
    "namespace": "geo",
    "localName": "m49",
    "osdkProperty": "geoM49",
    "occurrences": 1
  },
  {
    "ednKey": ":geoAreaCode",
    "keyKind": "keyword",
    "localName": "geoAreaCode",
    "osdkProperty": "geoareacode",
    "occurrences": 4
  },
  {
    "ednKey": ":indicator",
    "keyKind": "keyword",
    "localName": "indicator",
    "osdkProperty": "indicator",
    "occurrences": 2
  },
  {
    "ednKey": ":iso3-differ",
    "keyKind": "keyword",
    "localName": "iso3-differ",
    "osdkProperty": "iso3Differ",
    "occurrences": 1
  },
  {
    "ednKey": ":m49",
    "keyKind": "keyword",
    "localName": "m49",
    "osdkProperty": "m49",
    "occurrences": 1
  },
  {
    "ednKey": ":name-differ",
    "keyKind": "keyword",
    "localName": "name-differ",
    "osdkProperty": "nameDiffer",
    "occurrences": 1
  },
  {
    "ednKey": ":new",
    "keyKind": "keyword",
    "localName": "new",
    "osdkProperty": "new",
    "occurrences": 7
  },
  {
    "ednKey": ":new-name",
    "keyKind": "keyword",
    "localName": "new-name",
    "osdkProperty": "newName",
    "occurrences": 1
  },
  {
    "ednKey": ":old",
    "keyKind": "keyword",
    "localName": "old",
    "osdkProperty": "old",
    "occurrences": 7
  },
  {
    "ednKey": ":old-name",
    "keyKind": "keyword",
    "localName": "old-name",
    "osdkProperty": "oldName",
    "occurrences": 1
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 6
  },
  {
    "ednKey": ":records",
    "keyKind": "keyword",
    "localName": "records",
    "osdkProperty": "records",
    "occurrences": 4
  },
  {
    "ednKey": ":records-non-value-field-differ",
    "keyKind": "keyword",
    "localName": "records-non-value-field-differ",
    "osdkProperty": "recordsNonValueFieldDiffer",
    "occurrences": 2
  },
  {
    "ednKey": ":records-value-differ-count",
    "keyKind": "keyword",
    "localName": "records-value-differ-count",
    "osdkProperty": "recordsValueDifferCount",
    "occurrences": 2
  },
  {
    "ednKey": ":retrieved",
    "keyKind": "keyword",
    "localName": "retrieved",
    "osdkProperty": "retrieved",
    "occurrences": 2
  },
  {
    "ednKey": ":retrieved-at",
    "keyKind": "keyword",
    "localName": "retrieved-at",
    "osdkProperty": "retrievedAt",
    "occurrences": 2
  },
  {
    "ednKey": ":sdg",
    "keyKind": "keyword",
    "localName": "sdg",
    "osdkProperty": "sdg",
    "occurrences": 2
  },
  {
    "ednKey": ":series",
    "keyKind": "keyword",
    "localName": "series",
    "osdkProperty": "series",
    "occurrences": 2
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 2
  },
  {
    "ednKey": ":terms",
    "keyKind": "keyword",
    "localName": "terms",
    "osdkProperty": "terms",
    "occurrences": 1
  },
  {
    "ednKey": ":totalElements",
    "keyKind": "keyword",
    "localName": "totalElements",
    "osdkProperty": "totalelements",
    "occurrences": 4
  },
  {
    "ednKey": ":urls",
    "keyKind": "keyword",
    "localName": "urls",
    "osdkProperty": "urls",
    "occurrences": 2
  },
  {
    "ednKey": "Location",
    "keyKind": "string",
    "localName": "Location",
    "osdkProperty": "location",
    "occurrences": 3
  },
  {
    "ednKey": "Reporting Type",
    "keyKind": "string",
    "localName": "Reporting Type",
    "osdkProperty": "reportingType",
    "occurrences": 4
  },
  {
    "ednKey": "geoAreaName",
    "keyKind": "string",
    "localName": "geoAreaName",
    "osdkProperty": "geoareaname",
    "occurrences": 8
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj20261121DiffRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/DIFF.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/DIFF.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/DIFF.edn#root",
      "diffId": ":un-m49-2022-snapshot-2026-11-21",
      "diffNote": "Old set: pinned 2026-07-10 snapshot that the energy projection reads. New set: refetch of the same pages on 2026-11-21. Whether the projection moves to the new set is the owner's choice.",
      "diffSources": "{\":sdg\":{\":source\":\"UN SDG Global Database (UNSD)\",\":urls\":[\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data\"],\":retrieved\":[\"2026-07-10\",\"2026-11-21\"]},\":m49\":{\":source\":\"UNSD M49 Standard Country or Area Codes for Statistical Use\",\":urls\":[\"https://unstats.un.org/unsd/methodology/m49/overview/\"],\":retrieved\":[\"2026-07-10\",\"2026-11-21\"]},\":terms\":\"unconfirmed; no permission inferred\"}",
      "crosswalk": "{\":old\":{\":path\":\"derived/m49-iso3.edn\",\":retrieved-at\":\"2026-07-10\",\":entries\":248},\":new\":{\":path\":\"derived/2026-11-21/m49-iso3.edn\",\":retrieved-at\":\"2026-11-21\",\":entries\":248},\":codes-only-in-old\":[],\":codes-only-in-new\":[],\":codes-in-both\":[\"004\",\"008\",\"010\",\"012\",\"016\",\"020\",\"024\",\"028\",\"031\",\"032\",\"036\",\"040\",\"044\",\"048\",\"050\",\"051\",\"052\",\"056\",\"060\",\"064\",\"068\",\"070\",\"072\",\"074\",\"076\",\"084\",\"086\",\"090\",\"092\",\"096\",\"100\",\"104\",\"108\",\"112\",\"116\",\"120\",\"124\",\"132\",\"136\",\"140\",\"144\",\"148\",\"152\",\"156\",\"162\",\"166\",\"170\",\"174\",\"175\",\"178\",\"180\",\"184\",\"188\",\"191\",\"192\",\"196\",\"203\",\"204\",\"208\",\"212\",\"214\",\"218\",\"222\",\"226\",\"231\",\"232\",\"233\",\"234\",\"238\",\"239\",\"242\",\"246\",\"248\",\"250\",\"254\",\"258\",\"260\",\"262\",\"266\",\"268\",\"270\",\"275\",\"276\",\"288\",\"292\",\"296\",\"300\",\"304\",\"308\",\"312\",\"316\",\"320\",\"324\",\"328\",\"332\",\"334\",\"336\",\"340\",\"344\",\"348\",\"352\",\"356\",\"360\",\"364\",\"368\",\"372\",\"376\",\"380\",\"384\",\"388\",\"392\",\"398\",\"400\",\"404\",\"408\",\"410\",\"414\",\"417\",\"418\",\"422\",\"426\",\"428\",\"430\",\"434\",\"438\",\"440\",\"442\",\"446\",\"450\",\"454\",\"458\",\"462\",\"466\",\"470\",\"474\",\"478\",\"480\",\"484\",\"492\",\"496\",\"498\",\"499\",\"500\",\"504\",\"508\",\"512\",\"516\",\"520\",\"524\",\"528\",\"531\",\"533\",\"534\",\"535\",\"540\",\"548\",\"554\",\"558\",\"562\",\"566\",\"570\",\"574\",\"578\",\"580\",\"581\",\"583\",\"584\",\"585\",\"586\",\"591\",\"598\",\"600\",\"604\",\"608\",\"612\",\"616\",\"620\",\"624\",\"626\",\"630\",\"634\",\"638\",\"642\",\"643\",\"646\",\"652\",\"654\",\"659\",\"660\",\"662\",\"663\",\"666\",\"670\",\"674\",\"678\",\"682\",\"686\",\"688\",\"690\",\"694\",\"702\",\"703\",\"704\",\"705\",\"706\",\"710\",\"716\",\"724\",\"728\",\"729\",\"732\",\"740\",\"744\",\"748\",\"752\",\"756\",\"760\",\"762\",\"764\",\"768\",\"772\",\"776\",\"780\",\"784\",\"788\",\"792\",\"795\",\"796\",\"798\",\"800\",\"804\",\"807\",\"818\",\"826\",\"831\",\"832\",\"833\",\"834\",\"840\",\"850\",\"854\",\"858\",\"860\",\"862\",\"876\",\"882\",\"887\",\"894\"],\":iso3-differ\":[],\":name-differ\":[{\":geo/m49\":\"520\",\":country/iso3\":\"NRU\",\":old-name\":\"Nauru\",\":new-name\":\"Naoero\"}]}",
      "sdg": "[{\":series\":\"EG_ACS_ELEC\",\":new\":{\":path\":\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\":records\":753,\":totalElements\":753},\":area-codes-value-differ\":[],\":area-codes-only-in-old\":[],\":area-codes-value-differ-count\":0,\":indicator\":\"7.1.1\",\":area-codes-only-in-new\":[],\":records-value-differ-count\":0,\":old\":{\":path\":\"raw/sdg/electricity-access-2022.json\",\":records\":753,\":totalElements\":753},\":records-non-value-field-differ\":[{\":geoAreaCode\":\"520\",\":dimensions\":{\"Location\":\"ALLAREA\",\"Reporting Type\":\"G\"},\":differing-fields\":[\"geoAreaName\"],\":old\":{\"geoAreaName\":\"Nauru\"},\":new\":{\"geoAreaName\":\"Naoero\"}},{\":geoAreaCode\":\"520\",\":dimensions\":{\"Location\":\"RURAL\",\"Reporting Type\":\"G\"},\":differing-fields\":[\"geoAreaName\"],\":old\":{\"geoAreaName\":\"Nauru\"},\":new\":{\"geoAreaName\":\"Naoero\"}},{\":geoAreaCode\":\"520\",\":dimensions\":{\"Location\":\"URBAN\",\"Reporting Type\":\"G\"},\":differing-fields\":[\"geoAreaName\"],\":old\":{\"geoAreaName\":\"Nauru\"},\":new\":{\"geoAreaName\":\"Naoero\"}}]},{\":series\":\"EG_FEC_RNEW\",\":new\":{\":path\":\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\":records\":271,\":totalElements\":271},\":area-codes-value-differ\":[],\":area-codes-only-in-old\":[],\":area-codes-value-differ-count\":0,\":indicator\":\"7.2.1\",\":area-codes-only-in-new\":[],\":records-value-differ-count\":0,\":old\":{\":path\":\"raw/sdg/renewable-final-energy-share-2022.json\",\":records\":271,\":totalElements\":271},\":records-non-value-field-differ\":[{\":geoAreaCode\":\"520\",\":dimensions\":{\"Reporting Type\":\"G\"},\":differing-fields\":[\"geoAreaName\"],\":old\":{\"geoAreaName\":\"Nauru\"},\":new\":{\"geoAreaName\":\"Naoero\"}}]}]"
    }
  },
  {
    "objectApiName": "Obj20261121DiffSdgItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/DIFF.edn#:sdg[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/DIFF.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/DIFF.edn#:sdg[0]",
      "series": "EG_ACS_ELEC",
      "new": "{\":path\":\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\":records\":753,\":totalElements\":753}",
      "areaCodesValueDiffer": "[]",
      "areaCodesOnlyInOld": "[]",
      "areaCodesValueDifferCount": 0,
      "indicator": "7.1.1",
      "areaCodesOnlyInNew": "[]",
      "recordsValueDifferCount": 0,
      "old": "{\":path\":\"raw/sdg/electricity-access-2022.json\",\":records\":753,\":totalElements\":753}",
      "recordsNonValueFieldDiffer": "[{\":geoAreaCode\":\"520\",\":dimensions\":{\"Location\":\"ALLAREA\",\"Reporting Type\":\"G\"},\":differing-fields\":[\"geoAreaName\"],\":old\":{\"geoAreaName\":\"Nauru\"},\":new\":{\"geoAreaName\":\"Naoero\"}},{\":geoAreaCode\":\"520\",\":dimensions\":{\"Location\":\"RURAL\",\"Reporting Type\":\"G\"},\":differing-fields\":[\"geoAreaName\"],\":old\":{\"geoAreaName\":\"Nauru\"},\":new\":{\"geoAreaName\":\"Naoero\"}},{\":geoAreaCode\":\"520\",\":dimensions\":{\"Location\":\"URBAN\",\"Reporting Type\":\"G\"},\":differing-fields\":[\"geoAreaName\"],\":old\":{\"geoAreaName\":\"Nauru\"},\":new\":{\"geoAreaName\":\"Naoero\"}}]"
    }
  },
  {
    "objectApiName": "Obj20261121DiffSdgItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/DIFF.edn#:sdg[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/DIFF.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/DIFF.edn#:sdg[1]",
      "series": "EG_FEC_RNEW",
      "new": "{\":path\":\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\":records\":271,\":totalElements\":271}",
      "areaCodesValueDiffer": "[]",
      "areaCodesOnlyInOld": "[]",
      "areaCodesValueDifferCount": 0,
      "indicator": "7.2.1",
      "areaCodesOnlyInNew": "[]",
      "recordsValueDifferCount": 0,
      "old": "{\":path\":\"raw/sdg/renewable-final-energy-share-2022.json\",\":records\":271,\":totalElements\":271}",
      "recordsNonValueFieldDiffer": "[{\":geoAreaCode\":\"520\",\":dimensions\":{\"Reporting Type\":\"G\"},\":differing-fields\":[\"geoAreaName\"],\":old\":{\"geoAreaName\":\"Nauru\"},\":new\":{\"geoAreaName\":\"Naoero\"}}]"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "ns": "diff",
          "name": "id"
        },
        {
          "$edn": "kw",
          "name": "un-m49-2022-snapshot-2026-11-21"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "diff",
          "name": "note"
        },
        "Old set: pinned 2026-07-10 snapshot that the energy projection reads. New set: refetch of the same pages on 2026-11-21. Whether the projection moves to the new set is the owner's choice."
      ],
      [
        {
          "$edn": "kw",
          "ns": "diff",
          "name": "sources"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "sdg"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "source"
                    },
                    "UN SDG Global Database (UNSD)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "urls"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        "https://unstats.un.org/sdgapi/v1/sdg/Series/Data"
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        "2026-07-10",
                        "2026-11-21"
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "m49"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "source"
                    },
                    "UNSD M49 Standard Country or Area Codes for Statistical Use"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "urls"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        "https://unstats.un.org/unsd/methodology/m49/overview/"
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        "2026-07-10",
                        "2026-11-21"
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "terms"
              },
              "unconfirmed; no permission inferred"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "crosswalk"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "old"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "path"
                    },
                    "derived/m49-iso3.edn"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-at"
                    },
                    "2026-07-10"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "entries"
                    },
                    248
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "new"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "path"
                    },
                    "derived/2026-11-21/m49-iso3.edn"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-at"
                    },
                    "2026-11-21"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "entries"
                    },
                    248
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "codes-only-in-old"
              },
              {
                "$edn": "vec",
                "items": []
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "codes-only-in-new"
              },
              {
                "$edn": "vec",
                "items": []
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "codes-in-both"
              },
              {
                "$edn": "vec",
                "items": [
                  "004",
                  "008",
                  "010",
                  "012",
                  "016",
                  "020",
                  "024",
                  "028",
                  "031",
                  "032",
                  "036",
                  "040",
                  "044",
                  "048",
                  "050",
                  "051",
                  "052",
                  "056",
                  "060",
                  "064",
                  "068",
                  "070",
                  "072",
                  "074",
                  "076",
                  "084",
                  "086",
                  "090",
                  "092",
                  "096",
                  "100",
                  "104",
                  "108",
                  "112",
                  "116",
                  "120",
                  "124",
                  "132",
                  "136",
                  "140",
                  "144",
                  "148",
                  "152",
                  "156",
                  "162",
                  "166",
                  "170",
                  "174",
                  "175",
                  "178",
                  "180",
                  "184",
                  "188",
                  "191",
                  "192",
                  "196",
                  "203",
                  "204",
                  "208",
                  "212",
                  "214",
                  "218",
                  "222",
                  "226",
                  "231",
                  "232",
                  "233",
                  "234",
                  "238",
                  "239",
                  "242",
                  "246",
                  "248",
                  "250",
                  "254",
                  "258",
                  "260",
                  "262",
                  "266",
                  "268",
                  "270",
                  "275",
                  "276",
                  "288",
                  "292",
                  "296",
                  "300",
                  "304",
                  "308",
                  "312",
                  "316",
                  "320",
                  "324",
                  "328",
                  "332",
                  "334",
                  "336",
                  "340",
                  "344",
                  "348",
                  "352",
                  "356",
                  "360",
                  "364",
                  "368",
                  "372",
                  "376",
                  "380",
                  "384",
                  "388",
                  "392",
                  "398",
                  "400",
                  "404",
                  "408",
                  "410",
                  "414",
                  "417",
                  "418",
                  "422",
                  "426",
                  "428",
                  "430",
                  "434",
                  "438",
                  "440",
                  "442",
                  "446",
                  "450",
                  "454",
                  "458",
                  "462",
                  "466",
                  "470",
                  "474",
                  "478",
                  "480",
                  "484",
                  "492",
                  "496",
                  "498",
                  "499",
                  "500",
                  "504",
                  "508",
                  "512",
                  "516",
                  "520",
                  "524",
                  "528",
                  "531",
                  "533",
                  "534",
                  "535",
                  "540",
                  "548",
                  "554",
                  "558",
                  "562",
                  "566",
                  "570",
                  "574",
                  "578",
                  "580",
                  "581",
                  "583",
                  "584",
                  "585",
                  "586",
                  "591",
                  "598",
                  "600",
                  "604",
                  "608",
                  "612",
                  "616",
                  "620",
                  "624",
                  "626",
                  "630",
                  "634",
                  "638",
                  "642",
                  "643",
                  "646",
                  "652",
                  "654",
                  "659",
                  "660",
                  "662",
                  "663",
                  "666",
                  "670",
                  "674",
                  "678",
                  "682",
                  "686",
                  "688",
                  "690",
                  "694",
                  "702",
                  "703",
                  "704",
                  "705",
                  "706",
                  "710",
                  "716",
                  "724",
                  "728",
                  "729",
                  "732",
                  "740",
                  "744",
                  "748",
                  "752",
                  "756",
                  "760",
                  "762",
                  "764",
                  "768",
                  "772",
                  "776",
                  "780",
                  "784",
                  "788",
                  "792",
                  "795",
                  "796",
                  "798",
                  "800",
                  "804",
                  "807",
                  "818",
                  "826",
                  "831",
                  "832",
                  "833",
                  "834",
                  "840",
                  "850",
                  "854",
                  "858",
                  "860",
                  "862",
                  "876",
                  "882",
                  "887",
                  "894"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "iso3-differ"
              },
              {
                "$edn": "vec",
                "items": []
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "name-differ"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "ns": "geo",
                          "name": "m49"
                        },
                        "520"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "ns": "country",
                          "name": "iso3"
                        },
                        "NRU"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "old-name"
                        },
                        "Nauru"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "new-name"
                        },
                        "Naoero"
                      ]
                    ]
                  }
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sdg"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "new"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "raw/sdg/2026-11-21/electricity-access-2022.p1.json"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "records"
                        },
                        753
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "totalElements"
                        },
                        753
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "area-codes-value-differ"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "area-codes-only-in-old"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "area-codes-value-differ-count"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "indicator"
                  },
                  "7.1.1"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "area-codes-only-in-new"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records-value-differ-count"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "old"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "raw/sdg/electricity-access-2022.json"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "records"
                        },
                        753
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "totalElements"
                        },
                        753
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records-non-value-field-differ"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "geoAreaCode"
                            },
                            "520"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "dimensions"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "Location",
                                  "ALLAREA"
                                ],
                                [
                                  "Reporting Type",
                                  "G"
                                ]
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "differing-fields"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "geoAreaName"
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "old"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "geoAreaName",
                                  "Nauru"
                                ]
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "new"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "geoAreaName",
                                  "Naoero"
                                ]
                              ]
                            }
                          ]
                        ]
                      },
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "geoAreaCode"
                            },
                            "520"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "dimensions"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "Location",
                                  "RURAL"
                                ],
                                [
                                  "Reporting Type",
                                  "G"
                                ]
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "differing-fields"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "geoAreaName"
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "old"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "geoAreaName",
                                  "Nauru"
                                ]
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "new"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "geoAreaName",
                                  "Naoero"
                                ]
                              ]
                            }
                          ]
                        ]
                      },
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "geoAreaCode"
                            },
                            "520"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "dimensions"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "Location",
                                  "URBAN"
                                ],
                                [
                                  "Reporting Type",
                                  "G"
                                ]
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "differing-fields"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "geoAreaName"
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "old"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "geoAreaName",
                                  "Nauru"
                                ]
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "new"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "geoAreaName",
                                  "Naoero"
                                ]
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "series"
                  },
                  "EG_FEC_RNEW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "new"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "records"
                        },
                        271
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "totalElements"
                        },
                        271
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "area-codes-value-differ"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "area-codes-only-in-old"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "area-codes-value-differ-count"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "indicator"
                  },
                  "7.2.1"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "area-codes-only-in-new"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records-value-differ-count"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "old"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "path"
                        },
                        "raw/sdg/renewable-final-energy-share-2022.json"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "records"
                        },
                        271
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "totalElements"
                        },
                        271
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "records-non-value-field-differ"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "geoAreaCode"
                            },
                            "520"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "dimensions"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "Reporting Type",
                                  "G"
                                ]
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "differing-fields"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                "geoAreaName"
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "old"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "geoAreaName",
                                  "Nauru"
                                ]
                              ]
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "new"
                            },
                            {
                              "$edn": "map",
                              "entries": [
                                [
                                  "geoAreaName",
                                  "Naoero"
                                ]
                              ]
                            }
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
