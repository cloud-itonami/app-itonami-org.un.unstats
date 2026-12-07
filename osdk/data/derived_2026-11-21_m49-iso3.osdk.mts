// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: derived/2026-11-21/m49-iso3.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "derived/2026-11-21/m49-iso3.edn",
  "sourceSha256": "c3fc4c27847d6650987154e9362415d71c08c8b713a13209455c3b67c26c731f",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj20261121M49Iso3Record",
  "Obj20261121M49Iso3CrosswalkEntriesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":country/iso3",
    "keyKind": "keyword",
    "namespace": "country",
    "localName": "iso3",
    "osdkProperty": "countryIso3",
    "occurrences": 248
  },
  {
    "ednKey": ":country/name",
    "keyKind": "keyword",
    "namespace": "country",
    "localName": "name",
    "osdkProperty": "countryName",
    "occurrences": 248
  },
  {
    "ednKey": ":crosswalk/entries",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "entries",
    "osdkProperty": "crosswalkEntries",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk/id",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "id",
    "osdkProperty": "crosswalkId",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk/retrieved-at",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "retrieved-at",
    "osdkProperty": "crosswalkRetrievedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk/source",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "source",
    "osdkProperty": "crosswalkSource",
    "occurrences": 1
  },
  {
    "ednKey": ":crosswalk/source-url",
    "keyKind": "keyword",
    "namespace": "crosswalk",
    "localName": "source-url",
    "osdkProperty": "crosswalkSourceUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":geo/m49",
    "keyKind": "keyword",
    "namespace": "geo",
    "localName": "m49",
    "osdkProperty": "geoM49",
    "occurrences": 248
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj20261121M49Iso3Record",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#root",
      "crosswalkId": ":un-m49-to-iso3",
      "crosswalkSource": ":source/un-m49-overview",
      "crosswalkSourceUrl": "https://unstats.un.org/unsd/methodology/m49/overview/",
      "crosswalkRetrievedAt": "2026-11-21",
      "crosswalkEntries": "[{\":geo/m49\":\"004\",\":country/iso3\":\"AFG\",\":country/name\":\"Afghanistan\"},{\":geo/m49\":\"008\",\":country/iso3\":\"ALB\",\":country/name\":\"Albania\"},{\":geo/m49\":\"010\",\":country/iso3\":\"ATA\",\":country/name\":\"Antarctica\"},{\":geo/m49\":\"012\",\":country/iso3\":\"DZA\",\":country/name\":\"Algeria\"},{\":geo/m49\":\"016\",\":country/iso3\":\"ASM\",\":country/name\":\"American Samoa\"},{\":geo/m49\":\"020\",\":country/iso3\":\"AND\",\":country/name\":\"Andorra\"},{\":geo/m49\":\"024\",\":country/iso3\":\"AGO\",\":country/name\":\"Angola\"},{\":geo/m49\":\"028\",\":country/iso3\":\"ATG\",\":country/name\":\"Antigua and Barbuda\"},{\":geo/m49\":\"031\",\":country/iso3\":\"AZE\",\":country/name\":\"Azerbaijan\"},{\":geo/m49\":\"032\",\":country/iso3\":\"ARG\",\":country/name\":\"Argentina\"},{\":geo/m49\":\"036\",\":country/iso3\":\"AUS\",\":country/name\":\"Australia\"},{\":geo/m49\":\"040\",\":country/iso3\":\"AUT\",\":country/name\":\"Austria\"},{\":geo/m49\":\"044\",\":country/iso3\":\"BHS\",\":country/name\":\"Bahamas\"},{\":geo/m49\":\"048\",\":country/iso3\":\"BHR\",\":country/name\":\"Bahrain\"},{\":geo/m49\":\"050\",\":country/iso3\":\"BGD\",\":country/name\":\"Bangladesh\"},{\":geo/m49\":\"051\",\":country/iso3\":\"ARM\",\":country/name\":\"Armenia\"},{\":geo/m49\":\"052\",\":country/iso3\":\"BRB\",\":country/name\":\"Barbados\"},{\":geo/m49\":\"056\",\":country/iso3\":\"BEL\",\":country/name\":\"Belgium\"},{\":geo/m49\":\"060\",\":country/iso3\":\"BMU\",\":country/name\":\"Bermuda\"},{\":geo/m49\":\"064\",\":country/iso3\":\"BTN\",\":country/name\":\"Bhutan\"},{\":geo/m49\":\"068\",\":country/iso3\":\"BOL\",\":country/name\":\"Bolivia (Plurinational State of)\"},{\":geo/m49\":\"070\",\":country/iso3\":\"BIH\",\":country/name\":\"Bosnia and Herzegovina\"},{\":geo/m49\":\"072\",\":country/iso3\":\"BWA\",\":country/name\":\"Botswana\"},{\":geo/m49\":\"074\",\":country/iso3\":\"BVT\",\":country/name\":\"Bouvet Island\"},{\":geo/m49\":\"076\",\":country/iso3\":\"BRA\",\":country/name\":\"Brazil\"},{\":geo/m49\":\"084\",\":country/iso3\":\"BLZ\",\":country/name\":\"Belize\"},{\":geo/m49\":\"086\",\":country/iso3\":\"IOT\",\":country/name\":\"British Indian Ocean Territory\"},{\":geo/m49\":\"090\",\":country/iso3\":\"SLB\",\":country/name\":\"Solomon Islands\"},{\":geo/m49\":\"092\",\":country/iso3\":\"VGB\",\":country/name\":\"British Virgin Islands\"},{\":geo/m49\":\"096\",\":country/iso3\":\"BRN\",\":country/name\":\"Brunei Darussalam\"},{\":geo/m49\":\"100\",\":country/iso3\":\"BGR\",\":country/name\":\"Bulgaria\"},{\":geo/m49\":\"104\",\":country/iso3\":\"MMR\",\":country/name\":\"Myanmar\"},{\":geo/m49\":\"108\",\":country/iso3\":\"BDI\",\":country/name\":\"Burundi\"},{\":geo/m49\":\"112\",\":country/iso3\":\"BLR\",\":country/name\":\"Belarus\"},{\":geo/m49\":\"116\",\":country/iso3\":\"KHM\",\":country/name\":\"Cambodia\"},{\":geo/m49\":\"120\",\":country/iso3\":\"CMR\",\":country/name\":\"Cameroon\"},{\":geo/m49\":\"124\",\":country/iso3\":\"CAN\",\":country/name\":\"Canada\"},{\":geo/m49\":\"132\",\":country/iso3\":\"CPV\",\":country/name\":\"Cabo Verde\"},{\":geo/m49\":\"136\",\":country/iso3\":\"CYM\",\":country/name\":\"Cayman Islands\"},{\":geo/m49\":\"140\",\":country/iso3\":\"CAF\",\":country/name\":\"Central African Republic\"},{\":geo/m49\":\"144\",\":country/iso3\":\"LKA\",\":country/name\":\"Sri Lanka\"},{\":geo/m49\":\"148\",\":country/iso3\":\"TCD\",\":country/name\":\"Chad\"},{\":geo/m49\":\"152\",\":country/iso3\":\"CHL\",\":country/name\":\"Chile\"},{\":geo/m49\":\"156\",\":country/iso3\":\"CHN\",\":country/name\":\"China\"},{\":geo/m49\":\"162\",\":country/iso3\":\"CXR\",\":country/name\":\"Christmas Island\"},{\":geo/m49\":\"166\",\":country/iso3\":\"CCK\",\":country/name\":\"Cocos (Keeling) Islands\"},{\":geo/m49\":\"170\",\":country/iso3\":\"COL\",\":country/name\":\"Colombia\"},{\":geo/m49\":\"174\",\":country/iso3\":\"COM\",\":country/name\":\"Comoros\"},{\":geo/m49\":\"175\",\":country/iso3\":\"MYT\",\":country/name\":\"Mayotte\"},{\":geo/m49\":\"178\",\":country/iso3\":\"COG\",\":country/name\":\"Congo\"},{\":geo/m49\":\"180\",\":country/iso3\":\"COD\",\":country/name\":\"Democratic Republic of the Congo\"},{\":geo/m49\":\"184\",\":country/iso3\":\"COK\",\":country/name\":\"Cook Islands\"},{\":geo/m49\":\"188\",\":country/iso3\":\"CRI\",\":country/name\":\"Costa Rica\"},{\":geo/m49\":\"191\",\":country/iso3\":\"HRV\",\":country/name\":\"Croatia\"},{\":geo/m49\":\"192\",\":country/iso3\":\"CUB\",\":country/name\":\"Cuba\"},{\":geo/m49\":\"196\",\":country/iso3\":\"CYP\",\":country/name\":\"Cyprus\"},{\":geo/m49\":\"203\",\":country/iso3\":\"CZE\",\":country/name\":\"Czechia\"},{\":geo/m49\":\"204\",\":country/iso3\":\"BEN\",\":country/name\":\"Benin\"},{\":geo/m49\":\"208\",\":country/iso3\":\"DNK\",\":country/name\":\"Denmark\"},{\":geo/m49\":\"212\",\":country/iso3\":\"DMA\",\":country/name\":\"Dominica\"},{\":geo/m49\":\"214\",\":country/iso3\":\"DOM\",\":country/name\":\"Dominican Republic\"},{\":geo/m49\":\"218\",\":country/iso3\":\"ECU\",\":country/name\":\"Ecuador\"},{\":geo/m49\":\"222\",\":country/iso3\":\"SLV\",\":country/name\":\"El Salvador\"},{\":geo/m49\":\"226\",\":country/iso3\":\"GNQ\",\":country/name\":\"Equatorial Guinea\"},{\":geo/m49\":\"231\",\":country/iso3\":\"ETH\",\":country/name\":\"Ethiopia\"},{\":geo/m49\":\"232\",\":country/iso3\":\"ERI\",\":country/name\":\"Eritrea\"},{\":geo/m49\":\"233\",\":country/iso3\":\"EST\",\":country/name\":\"Estonia\"},{\":geo/m49\":\"234\",\":country/iso3\":\"FRO\",\":country/name\":\"Faroe Islands\"},{\":geo/m49\":\"238\",\":country/iso3\":\"FLK\",\":country/name\":\"Falkland Islands (Malvinas)\"},{\":geo/m49\":\"239\",\":country/iso3\":\"SGS\",\":country/name\":\"South Georgia and the South Sandwich Islands\"},{\":geo/m49\":\"242\",\":country/iso3\":\"FJI\",\":country/name\":\"Fiji\"},{\":geo/m49\":\"246\",\":country/iso3\":\"FIN\",\":country/name\":\"Finland\"},{\":geo/m49\":\"248\",\":country/iso3\":\"ALA\",\":country/name\":\"&#197;land Islands\"},{\":geo/m49\":\"250\",\":country/iso3\":\"FRA\",\":country/name\":\"France\"},{\":geo/m49\":\"254\",\":country/iso3\":\"GUF\",\":country/name\":\"French Guiana\"},{\":geo/m49\":\"258\",\":country/iso3\":\"PYF\",\":country/name\":\"French Polynesia\"},{\":geo/m49\":\"260\",\":country/iso3\":\"ATF\",\":country/name\":\"French Southern Territories\"},{\":geo/m49\":\"262\",\":country/iso3\":\"DJI\",\":country/name\":\"Djibouti\"},{\":geo/m49\":\"266\",\":country/iso3\":\"GAB\",\":country/name\":\"Gabon\"},{\":geo/m49\":\"268\",\":country/iso3\":\"GEO\",\":country/name\":\"Georgia\"},{\":geo/m49\":\"270\",\":country/iso3\":\"GMB\",\":country/name\":\"Gambia\"},{\":geo/m49\":\"275\",\":country/iso3\":\"PSE\",\":country/name\":\"State of Palestine\"},{\":geo/m49\":\"276\",\":country/iso3\":\"DEU\",\":country/name\":\"Germany\"},{\":geo/m49\":\"288\",\":country/iso3\":\"GHA\",\":country/name\":\"Ghana\"},{\":geo/m49\":\"292\",\":country/iso3\":\"GIB\",\":country/name\":\"Gibraltar\"},{\":geo/m49\":\"296\",\":country/iso3\":\"KIR\",\":country/name\":\"Kiribati\"},{\":geo/m49\":\"300\",\":country/iso3\":\"GRC\",\":country/name\":\"Greece\"},{\":geo/m49\":\"304\",\":country/iso3\":\"GRL\",\":country/name\":\"Greenland\"},{\":geo/m49\":\"308\",\":country/iso3\":\"GRD\",\":country/name\":\"Grenada\"},{\":geo/m49\":\"312\",\":country/iso3\":\"GLP\",\":country/name\":\"Guadeloupe\"},{\":geo/m49\":\"316\",\":country/iso3\":\"GUM\",\":country/name\":\"Guam\"},{\":geo/m49\":\"320\",\":country/iso3\":\"GTM\",\":country/name\":\"Guatemala\"},{\":geo/m49\":\"324\",\":country/iso3\":\"GIN\",\":country/name\":\"Guinea\"},{\":geo/m49\":\"328\",\":country/iso3\":\"GUY\",\":country/name\":\"Guyana\"},{\":geo/m49\":\"332\",\":country/iso3\":\"HTI\",\":country/name\":\"Haiti\"},{\":geo/m49\":\"334\",\":country/iso3\":\"HMD\",\":country/name\":\"Heard Island and McDonald Islands\"},{\":geo/m49\":\"336\",\":country/iso3\":\"VAT\",\":country/name\":\"Holy See\"},{\":geo/m49\":\"340\",\":country/iso3\":\"HND\",\":country/name\":\"Honduras\"},{\":geo/m49\":\"344\",\":country/iso3\":\"HKG\",\":country/name\":\"China, Hong Kong Special Administrative Region\"},{\":geo/m49\":\"348\",\":country/iso3\":\"HUN\",\":country/name\":\"Hungary\"},{\":geo/m49\":\"352\",\":country/iso3\":\"ISL\",\":country/name\":\"Iceland\"},{\":geo/m49\":\"356\",\":country/iso3\":\"IND\",\":country/name\":\"India\"},{\":geo/m49\":\"360\",\":country/iso3\":\"IDN\",\":country/name\":\"Indonesia\"},{\":geo/m49\":\"364\",\":country/iso3\":\"IRN\",\":country/name\":\"Iran (Islamic Republic of)\"},{\":geo/m49\":\"368\",\":country/iso3\":\"IRQ\",\":country/name\":\"Iraq\"},{\":geo/m49\":\"372\",\":country/iso3\":\"IRL\",\":country/name\":\"Ireland\"},{\":geo/m49\":\"376\",\":country/iso3\":\"ISR\",\":country/name\":\"Israel\"},{\":geo/m49\":\"380\",\":country/iso3\":\"ITA\",\":country/name\":\"Italy\"},{\":geo/m49\":\"384\",\":country/iso3\":\"CIV\",\":country/name\":\"C&#244;te d’Ivoire\"},{\":geo/m49\":\"388\",\":country/iso3\":\"JAM\",\":country/name\":\"Jamaica\"},{\":geo/m49\":\"392\",\":country/iso3\":\"JPN\",\":country/name\":\"Japan\"},{\":geo/m49\":\"398\",\":country/iso3\":\"KAZ\",\":country/name\":\"Kazakhstan\"},{\":geo/m49\":\"400\",\":country/iso3\":\"JOR\",\":country/name\":\"Jordan\"},{\":geo/m49\":\"404\",\":country/iso3\":\"KEN\",\":country/name\":\"Kenya\"},{\":geo/m49\":\"408\",\":country/iso3\":\"PRK\",\":country/name\":\"Democratic People's Republic of Korea\"},{\":geo/m49\":\"410\",\":country/iso3\":\"KOR\",\":country/name\":\"Republic of Korea\"},{\":geo/m49\":\"414\",\":country/iso3\":\"KWT\",\":country/name\":\"Kuwait\"},{\":geo/m49\":\"417\",\":country/iso3\":\"KGZ\",\":country/name\":\"Kyrgyzstan\"},{\":geo/m49\":\"418\",\":country/iso3\":\"LAO\",\":country/name\":\"Lao People's Democratic Republic\"},{\":geo/m49\":\"422\",\":country/iso3\":\"LBN\",\":country/name\":\"Lebanon\"},{\":geo/m49\":\"426\",\":country/iso3\":\"LSO\",\":country/name\":\"Lesotho\"},{\":geo/m49\":\"428\",\":country/iso3\":\"LVA\",\":country/name\":\"Latvia\"},{\":geo/m49\":\"430\",\":country/iso3\":\"LBR\",\":country/name\":\"Liberia\"},{\":geo/m49\":\"434\",\":country/iso3\":\"LBY\",\":country/name\":\"Libya\"},{\":geo/m49\":\"438\",\":country/iso3\":\"LIE\",\":country/name\":\"Liechtenstein\"},{\":geo/m49\":\"440\",\":country/iso3\":\"LTU\",\":country/name\":\"Lithuania\"},{\":geo/m49\":\"442\",\":country/iso3\":\"LUX\",\":country/name\":\"Luxembourg\"},{\":geo/m49\":\"446\",\":country/iso3\":\"MAC\",\":country/name\":\"China, Macao Special Administrative Region\"},{\":geo/m49\":\"450\",\":country/iso3\":\"MDG\",\":country/name\":\"Madagascar\"},{\":geo/m49\":\"454\",\":country/iso3\":\"MWI\",\":country/name\":\"Malawi\"},{\":geo/m49\":\"458\",\":country/iso3\":\"MYS\",\":country/name\":\"Malaysia\"},{\":geo/m49\":\"462\",\":country/iso3\":\"MDV\",\":country/name\":\"Maldives\"},{\":geo/m49\":\"466\",\":country/iso3\":\"MLI\",\":country/name\":\"Mali\"},{\":geo/m49\":\"470\",\":country/iso3\":\"MLT\",\":country/name\":\"Malta\"},{\":geo/m49\":\"474\",\":country/iso3\":\"MTQ\",\":country/name\":\"Martinique\"},{\":geo/m49\":\"478\",\":country/iso3\":\"MRT\",\":country/name\":\"Mauritania\"},{\":geo/m49\":\"480\",\":country/iso3\":\"MUS\",\":country/name\":\"Mauritius\"},{\":geo/m49\":\"484\",\":country/iso3\":\"MEX\",\":country/name\":\"Mexico\"},{\":geo/m49\":\"492\",\":country/iso3\":\"MCO\",\":country/name\":\"Monaco\"},{\":geo/m49\":\"496\",\":country/iso3\":\"MNG\",\":country/name\":\"Mongolia\"},{\":geo/m49\":\"498\",\":country/iso3\":\"MDA\",\":country/name\":\"Republic of Moldova\"},{\":geo/m49\":\"499\",\":country/iso3\":\"MNE\",\":country/name\":\"Montenegro\"},{\":geo/m49\":\"500\",\":country/iso3\":\"MSR\",\":country/name\":\"Montserrat\"},{\":geo/m49\":\"504\",\":country/iso3\":\"MAR\",\":country/name\":\"Morocco\"},{\":geo/m49\":\"508\",\":country/iso3\":\"MOZ\",\":country/name\":\"Mozambique\"},{\":geo/m49\":\"512\",\":country/iso3\":\"OMN\",\":country/name\":\"Oman\"},{\":geo/m49\":\"516\",\":country/iso3\":\"NAM\",\":country/name\":\"Namibia\"},{\":geo/m49\":\"520\",\":country/iso3\":\"NRU\",\":country/name\":\"Naoero\"},{\":geo/m49\":\"524\",\":country/iso3\":\"NPL\",\":country/name\":\"Nepal\"},{\":geo/m49\":\"528\",\":country/iso3\":\"NLD\",\":country/name\":\"Netherlands (Kingdom of the)\"},{\":geo/m49\":\"531\",\":country/iso3\":\"CUW\",\":country/name\":\"Cura&#231;ao\"},{\":geo/m49\":\"533\",\":country/iso3\":\"ABW\",\":country/name\":\"Aruba\"},{\":geo/m49\":\"534\",\":country/iso3\":\"SXM\",\":country/name\":\"Sint Maarten (Dutch part)\"},{\":geo/m49\":\"535\",\":country/iso3\":\"BES\",\":country/name\":\"Bonaire, Sint Eustatius and Saba\"},{\":geo/m49\":\"540\",\":country/iso3\":\"NCL\",\":country/name\":\"New Caledonia\"},{\":geo/m49\":\"548\",\":country/iso3\":\"VUT\",\":country/name\":\"Vanuatu\"},{\":geo/m49\":\"554\",\":country/iso3\":\"NZL\",\":country/name\":\"New Zealand\"},{\":geo/m49\":\"558\",\":country/iso3\":\"NIC\",\":country/name\":\"Nicaragua\"},{\":geo/m49\":\"562\",\":country/iso3\":\"NER\",\":country/name\":\"Niger\"},{\":geo/m49\":\"566\",\":country/iso3\":\"NGA\",\":country/name\":\"Nigeria\"},{\":geo/m49\":\"570\",\":country/iso3\":\"NIU\",\":country/name\":\"Niue\"},{\":geo/m49\":\"574\",\":country/iso3\":\"NFK\",\":country/name\":\"Norfolk Island\"},{\":geo/m49\":\"578\",\":country/iso3\":\"NOR\",\":country/name\":\"Norway\"},{\":geo/m49\":\"580\",\":country/iso3\":\"MNP\",\":country/name\":\"Northern Mariana Islands\"},{\":geo/m49\":\"581\",\":country/iso3\":\"UMI\",\":country/name\":\"United States Minor Outlying Islands\"},{\":geo/m49\":\"583\",\":country/iso3\":\"FSM\",\":country/name\":\"Micronesia (Federated States of)\"},{\":geo/m49\":\"584\",\":country/iso3\":\"MHL\",\":country/name\":\"Marshall Islands\"},{\":geo/m49\":\"585\",\":country/iso3\":\"PLW\",\":country/name\":\"Palau\"},{\":geo/m49\":\"586\",\":country/iso3\":\"PAK\",\":country/name\":\"Pakistan\"},{\":geo/m49\":\"591\",\":country/iso3\":\"PAN\",\":country/name\":\"Panama\"},{\":geo/m49\":\"598\",\":country/iso3\":\"PNG\",\":country/name\":\"Papua New Guinea\"},{\":geo/m49\":\"600\",\":country/iso3\":\"PRY\",\":country/name\":\"Paraguay\"},{\":geo/m49\":\"604\",\":country/iso3\":\"PER\",\":country/name\":\"Peru\"},{\":geo/m49\":\"608\",\":country/iso3\":\"PHL\",\":country/name\":\"Philippines\"},{\":geo/m49\":\"612\",\":country/iso3\":\"PCN\",\":country/name\":\"Pitcairn\"},{\":geo/m49\":\"616\",\":country/iso3\":\"POL\",\":country/name\":\"Poland\"},{\":geo/m49\":\"620\",\":country/iso3\":\"PRT\",\":country/name\":\"Portugal\"},{\":geo/m49\":\"624\",\":country/iso3\":\"GNB\",\":country/name\":\"Guinea-Bissau\"},{\":geo/m49\":\"626\",\":country/iso3\":\"TLS\",\":country/name\":\"Timor-Leste\"},{\":geo/m49\":\"630\",\":country/iso3\":\"PRI\",\":country/name\":\"Puerto Rico\"},{\":geo/m49\":\"634\",\":country/iso3\":\"QAT\",\":country/name\":\"Qatar\"},{\":geo/m49\":\"638\",\":country/iso3\":\"REU\",\":country/name\":\"R&#233;union\"},{\":geo/m49\":\"642\",\":country/iso3\":\"ROU\",\":country/name\":\"Romania\"},{\":geo/m49\":\"643\",\":country/iso3\":\"RUS\",\":country/name\":\"Russian Federation\"},{\":geo/m49\":\"646\",\":country/iso3\":\"RWA\",\":country/name\":\"Rwanda\"},{\":geo/m49\":\"652\",\":country/iso3\":\"BLM\",\":country/name\":\"Saint Barth&#233;lemy\"},{\":geo/m49\":\"654\",\":country/iso3\":\"SHN\",\":country/name\":\"Saint Helena\"},{\":geo/m49\":\"659\",\":country/iso3\":\"KNA\",\":country/name\":\"Saint Kitts and Nevis\"},{\":geo/m49\":\"660\",\":country/iso3\":\"AIA\",\":country/name\":\"Anguilla\"},{\":geo/m49\":\"662\",\":country/iso3\":\"LCA\",\":country/name\":\"Saint Lucia\"},{\":geo/m49\":\"663\",\":country/iso3\":\"MAF\",\":country/name\":\"Saint Martin (French Part)\"},{\":geo/m49\":\"666\",\":country/iso3\":\"SPM\",\":country/name\":\"Saint Pierre and Miquelon\"},{\":geo/m49\":\"670\",\":country/iso3\":\"VCT\",\":country/name\":\"Saint Vincent and the Grenadines\"},{\":geo/m49\":\"674\",\":country/iso3\":\"SMR\",\":country/name\":\"San Marino\"},{\":geo/m49\":\"678\",\":country/iso3\":\"STP\",\":country/name\":\"Sao Tome and Principe\"},{\":geo/m49\":\"682\",\":country/iso3\":\"SAU\",\":country/name\":\"Saudi Arabia\"},{\":geo/m49\":\"686\",\":country/iso3\":\"SEN\",\":country/name\":\"Senegal\"},{\":geo/m49\":\"688\",\":country/iso3\":\"SRB\",\":country/name\":\"Serbia\"},{\":geo/m49\":\"690\",\":country/iso3\":\"SYC\",\":country/name\":\"Seychelles\"},{\":geo/m49\":\"694\",\":country/iso3\":\"SLE\",\":country/name\":\"Sierra Leone\"},{\":geo/m49\":\"702\",\":country/iso3\":\"SGP\",\":country/name\":\"Singapore\"},{\":geo/m49\":\"703\",\":country/iso3\":\"SVK\",\":country/name\":\"Slovakia\"},{\":geo/m49\":\"704\",\":country/iso3\":\"VNM\",\":country/name\":\"Viet Nam\"},{\":geo/m49\":\"705\",\":country/iso3\":\"SVN\",\":country/name\":\"Slovenia\"},{\":geo/m49\":\"706\",\":country/iso3\":\"SOM\",\":country/name\":\"Somalia\"},{\":geo/m49\":\"710\",\":country/iso3\":\"ZAF\",\":country/name\":\"South Africa\"},{\":geo/m49\":\"716\",\":country/iso3\":\"ZWE\",\":country/name\":\"Zimbabwe\"},{\":geo/m49\":\"724\",\":country/iso3\":\"ESP\",\":country/name\":\"Spain\"},{\":geo/m49\":\"728\",\":country/iso3\":\"SSD\",\":country/name\":\"South Sudan\"},{\":geo/m49\":\"729\",\":country/iso3\":\"SDN\",\":country/name\":\"Sudan\"},{\":geo/m49\":\"732\",\":country/iso3\":\"ESH\",\":country/name\":\"Western Sahara\"},{\":geo/m49\":\"740\",\":country/iso3\":\"SUR\",\":country/name\":\"Suriname\"},{\":geo/m49\":\"744\",\":country/iso3\":\"SJM\",\":country/name\":\"Svalbard and Jan Mayen Islands\"},{\":geo/m49\":\"748\",\":country/iso3\":\"SWZ\",\":country/name\":\"Eswatini\"},{\":geo/m49\":\"752\",\":country/iso3\":\"SWE\",\":country/name\":\"Sweden\"},{\":geo/m49\":\"756\",\":country/iso3\":\"CHE\",\":country/name\":\"Switzerland\"},{\":geo/m49\":\"760\",\":country/iso3\":\"SYR\",\":country/name\":\"Syrian Arab Republic\"},{\":geo/m49\":\"762\",\":country/iso3\":\"TJK\",\":country/name\":\"Tajikistan\"},{\":geo/m49\":\"764\",\":country/iso3\":\"THA\",\":country/name\":\"Thailand\"},{\":geo/m49\":\"768\",\":country/iso3\":\"TGO\",\":country/name\":\"Togo\"},{\":geo/m49\":\"772\",\":country/iso3\":\"TKL\",\":country/name\":\"Tokelau\"},{\":geo/m49\":\"776\",\":country/iso3\":\"TON\",\":country/name\":\"Tonga\"},{\":geo/m49\":\"780\",\":country/iso3\":\"TTO\",\":country/name\":\"Trinidad and Tobago\"},{\":geo/m49\":\"784\",\":country/iso3\":\"ARE\",\":country/name\":\"United Arab Emirates\"},{\":geo/m49\":\"788\",\":country/iso3\":\"TUN\",\":country/name\":\"Tunisia\"},{\":geo/m49\":\"792\",\":country/iso3\":\"TUR\",\":country/name\":\"T&#252;rkiye\"},{\":geo/m49\":\"795\",\":country/iso3\":\"TKM\",\":country/name\":\"Turkmenistan\"},{\":geo/m49\":\"796\",\":country/iso3\":\"TCA\",\":country/name\":\"Turks and Caicos Islands\"},{\":geo/m49\":\"798\",\":country/iso3\":\"TUV\",\":country/name\":\"Tuvalu\"},{\":geo/m49\":\"800\",\":country/iso3\":\"UGA\",\":country/name\":\"Uganda\"},{\":geo/m49\":\"804\",\":country/iso3\":\"UKR\",\":country/name\":\"Ukraine\"},{\":geo/m49\":\"807\",\":country/iso3\":\"MKD\",\":country/name\":\"North Macedonia\"},{\":geo/m49\":\"818\",\":country/iso3\":\"EGY\",\":country/name\":\"Egypt\"},{\":geo/m49\":\"826\",\":country/iso3\":\"GBR\",\":country/name\":\"United Kingdom of Great Britain and Northern Ireland\"},{\":geo/m49\":\"831\",\":country/iso3\":\"GGY\",\":country/name\":\"Guernsey\"},{\":geo/m49\":\"832\",\":country/iso3\":\"JEY\",\":country/name\":\"Jersey\"},{\":geo/m49\":\"833\",\":country/iso3\":\"IMN\",\":country/name\":\"Isle of Man\"},{\":geo/m49\":\"834\",\":country/iso3\":\"TZA\",\":country/name\":\"United Republic of Tanzania\"},{\":geo/m49\":\"840\",\":country/iso3\":\"USA\",\":country/name\":\"United States of America\"},{\":geo/m49\":\"850\",\":country/iso3\":\"VIR\",\":country/name\":\"United States Virgin Islands\"},{\":geo/m49\":\"854\",\":country/iso3\":\"BFA\",\":country/name\":\"Burkina Faso\"},{\":geo/m49\":\"858\",\":country/iso3\":\"URY\",\":country/name\":\"Uruguay\"},{\":geo/m49\":\"860\",\":country/iso3\":\"UZB\",\":country/name\":\"Uzbekistan\"},{\":geo/m49\":\"862\",\":country/iso3\":\"VEN\",\":country/name\":\"Venezuela (Bolivarian Republic of)\"},{\":geo/m49\":\"876\",\":country/iso3\":\"WLF\",\":country/name\":\"Wallis and Futuna Islands\"},{\":geo/m49\":\"882\",\":country/iso3\":\"WSM\",\":country/name\":\"Samoa\"},{\":geo/m49\":\"887\",\":country/iso3\":\"YEM\",\":country/name\":\"Yemen\"},{\":geo/m49\":\"894\",\":country/iso3\":\"ZMB\",\":country/name\":\"Zambia\"}]"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[0]",
      "geoM49": "004",
      "countryIso3": "AFG",
      "countryName": "Afghanistan"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[1]",
      "geoM49": "008",
      "countryIso3": "ALB",
      "countryName": "Albania"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[2]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[2]",
      "geoM49": "010",
      "countryIso3": "ATA",
      "countryName": "Antarctica"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[3]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[3]",
      "geoM49": "012",
      "countryIso3": "DZA",
      "countryName": "Algeria"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[4]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[4]",
      "geoM49": "016",
      "countryIso3": "ASM",
      "countryName": "American Samoa"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[5]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[5]",
      "geoM49": "020",
      "countryIso3": "AND",
      "countryName": "Andorra"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[6]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[6]",
      "geoM49": "024",
      "countryIso3": "AGO",
      "countryName": "Angola"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[7]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[7]",
      "geoM49": "028",
      "countryIso3": "ATG",
      "countryName": "Antigua and Barbuda"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[8]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[8]",
      "geoM49": "031",
      "countryIso3": "AZE",
      "countryName": "Azerbaijan"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[9]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[9]",
      "geoM49": "032",
      "countryIso3": "ARG",
      "countryName": "Argentina"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[10]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[10]",
      "geoM49": "036",
      "countryIso3": "AUS",
      "countryName": "Australia"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[11]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[11]",
      "geoM49": "040",
      "countryIso3": "AUT",
      "countryName": "Austria"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[12]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[12]",
      "geoM49": "044",
      "countryIso3": "BHS",
      "countryName": "Bahamas"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[13]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[13]",
      "geoM49": "048",
      "countryIso3": "BHR",
      "countryName": "Bahrain"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[14]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[14]",
      "geoM49": "050",
      "countryIso3": "BGD",
      "countryName": "Bangladesh"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[15]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[15]",
      "geoM49": "051",
      "countryIso3": "ARM",
      "countryName": "Armenia"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[16]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[16]",
      "geoM49": "052",
      "countryIso3": "BRB",
      "countryName": "Barbados"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[17]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[17]",
      "geoM49": "056",
      "countryIso3": "BEL",
      "countryName": "Belgium"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[18]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[18]",
      "geoM49": "060",
      "countryIso3": "BMU",
      "countryName": "Bermuda"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[19]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[19]",
      "geoM49": "064",
      "countryIso3": "BTN",
      "countryName": "Bhutan"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[20]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[20]",
      "geoM49": "068",
      "countryIso3": "BOL",
      "countryName": "Bolivia (Plurinational State of)"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[21]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[21]",
      "geoM49": "070",
      "countryIso3": "BIH",
      "countryName": "Bosnia and Herzegovina"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[22]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[22]",
      "geoM49": "072",
      "countryIso3": "BWA",
      "countryName": "Botswana"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[23]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[23]",
      "geoM49": "074",
      "countryIso3": "BVT",
      "countryName": "Bouvet Island"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[24]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[24]",
      "geoM49": "076",
      "countryIso3": "BRA",
      "countryName": "Brazil"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[25]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[25]",
      "geoM49": "084",
      "countryIso3": "BLZ",
      "countryName": "Belize"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[26]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[26]",
      "geoM49": "086",
      "countryIso3": "IOT",
      "countryName": "British Indian Ocean Territory"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[27]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[27]",
      "geoM49": "090",
      "countryIso3": "SLB",
      "countryName": "Solomon Islands"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[28]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[28]",
      "geoM49": "092",
      "countryIso3": "VGB",
      "countryName": "British Virgin Islands"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[29]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[29]",
      "geoM49": "096",
      "countryIso3": "BRN",
      "countryName": "Brunei Darussalam"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[30]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[30]",
      "geoM49": "100",
      "countryIso3": "BGR",
      "countryName": "Bulgaria"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[31]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[31]",
      "geoM49": "104",
      "countryIso3": "MMR",
      "countryName": "Myanmar"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[32]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[32]",
      "geoM49": "108",
      "countryIso3": "BDI",
      "countryName": "Burundi"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[33]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[33]",
      "geoM49": "112",
      "countryIso3": "BLR",
      "countryName": "Belarus"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[34]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[34]",
      "geoM49": "116",
      "countryIso3": "KHM",
      "countryName": "Cambodia"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[35]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[35]",
      "geoM49": "120",
      "countryIso3": "CMR",
      "countryName": "Cameroon"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[36]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[36]",
      "geoM49": "124",
      "countryIso3": "CAN",
      "countryName": "Canada"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[37]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[37]",
      "geoM49": "132",
      "countryIso3": "CPV",
      "countryName": "Cabo Verde"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[38]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[38]",
      "geoM49": "136",
      "countryIso3": "CYM",
      "countryName": "Cayman Islands"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[39]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[39]",
      "geoM49": "140",
      "countryIso3": "CAF",
      "countryName": "Central African Republic"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[40]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[40]",
      "geoM49": "144",
      "countryIso3": "LKA",
      "countryName": "Sri Lanka"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[41]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[41]",
      "geoM49": "148",
      "countryIso3": "TCD",
      "countryName": "Chad"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[42]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[42]",
      "geoM49": "152",
      "countryIso3": "CHL",
      "countryName": "Chile"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[43]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[43]",
      "geoM49": "156",
      "countryIso3": "CHN",
      "countryName": "China"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[44]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[44]",
      "geoM49": "162",
      "countryIso3": "CXR",
      "countryName": "Christmas Island"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[45]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[45]",
      "geoM49": "166",
      "countryIso3": "CCK",
      "countryName": "Cocos (Keeling) Islands"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[46]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[46]",
      "geoM49": "170",
      "countryIso3": "COL",
      "countryName": "Colombia"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[47]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[47]",
      "geoM49": "174",
      "countryIso3": "COM",
      "countryName": "Comoros"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[48]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[48]",
      "geoM49": "175",
      "countryIso3": "MYT",
      "countryName": "Mayotte"
    }
  },
  {
    "objectApiName": "Obj20261121M49Iso3CrosswalkEntriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[49]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::derived/2026-11-21/m49-iso3.edn#:crosswalk/entries[49]",
      "geoM49": "178",
      "countryIso3": "COG",
      "countryName": "Congo"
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
          "name": "id",
          "ns": "crosswalk"
        },
        {
          "$edn": "kw",
          "name": "un-m49-to-iso3"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "source",
          "ns": "crosswalk"
        },
        {
          "$edn": "kw",
          "ns": "source",
          "name": "un-m49-overview"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "source-url",
          "ns": "crosswalk"
        },
        "https://unstats.un.org/unsd/methodology/m49/overview/"
      ],
      [
        {
          "$edn": "kw",
          "name": "retrieved-at",
          "ns": "crosswalk"
        },
        "2026-11-21"
      ],
      [
        {
          "$edn": "kw",
          "name": "entries",
          "ns": "crosswalk"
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
                  "004"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "AFG"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Afghanistan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "008"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ALB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Albania"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "010"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ATA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Antarctica"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "012"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "DZA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Algeria"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "016"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ASM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "American Samoa"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "020"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "AND"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Andorra"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "024"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "AGO"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Angola"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "028"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ATG"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Antigua and Barbuda"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "031"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "AZE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Azerbaijan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "032"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ARG"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Argentina"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "036"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "AUS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Australia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "040"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "AUT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Austria"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "044"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BHS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Bahamas"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "048"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BHR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Bahrain"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "050"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BGD"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Bangladesh"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "051"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ARM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Armenia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "052"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BRB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Barbados"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "056"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BEL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Belgium"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "060"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BMU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Bermuda"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "064"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BTN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Bhutan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "068"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BOL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Bolivia (Plurinational State of)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "070"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BIH"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Bosnia and Herzegovina"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "072"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BWA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Botswana"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "074"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BVT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Bouvet Island"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "076"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BRA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Brazil"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "084"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BLZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Belize"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "086"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "IOT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "British Indian Ocean Territory"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "090"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SLB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Solomon Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "092"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "VGB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "British Virgin Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "096"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BRN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Brunei Darussalam"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "100"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BGR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Bulgaria"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "104"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MMR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Myanmar"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "108"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BDI"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Burundi"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "112"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BLR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Belarus"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "116"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "KHM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Cambodia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "120"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CMR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Cameroon"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "124"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CAN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Canada"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "132"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CPV"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Cabo Verde"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "136"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CYM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Cayman Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "140"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CAF"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Central African Republic"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "144"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "LKA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Sri Lanka"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "148"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TCD"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Chad"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "152"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CHL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Chile"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "156"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CHN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "China"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "162"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CXR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Christmas Island"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "166"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CCK"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Cocos (Keeling) Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "170"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "COL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Colombia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "174"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "COM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Comoros"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "175"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MYT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Mayotte"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "178"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "COG"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Congo"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "180"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "COD"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Democratic Republic of the Congo"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "184"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "COK"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Cook Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "188"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CRI"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Costa Rica"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "191"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "HRV"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Croatia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "192"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CUB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Cuba"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "196"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CYP"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Cyprus"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "203"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CZE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Czechia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "204"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BEN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Benin"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "208"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "DNK"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Denmark"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "212"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "DMA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Dominica"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "214"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "DOM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Dominican Republic"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "218"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ECU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Ecuador"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "222"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SLV"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "El Salvador"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "226"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GNQ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Equatorial Guinea"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "231"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ETH"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Ethiopia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "232"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ERI"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Eritrea"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "233"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "EST"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Estonia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "234"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "FRO"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Faroe Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "238"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "FLK"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Falkland Islands (Malvinas)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "239"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SGS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "South Georgia and the South Sandwich Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "242"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "FJI"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Fiji"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "246"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "FIN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Finland"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "248"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ALA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "&#197;land Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "250"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "FRA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "France"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "254"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GUF"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "French Guiana"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "258"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PYF"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "French Polynesia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "260"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ATF"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "French Southern Territories"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "262"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "DJI"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Djibouti"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "266"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GAB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Gabon"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "268"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GEO"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Georgia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "270"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GMB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Gambia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "275"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PSE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "State of Palestine"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "276"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "DEU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Germany"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "288"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GHA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Ghana"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "292"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GIB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Gibraltar"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "296"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "KIR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Kiribati"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "300"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GRC"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Greece"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "304"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GRL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Greenland"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "308"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GRD"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Grenada"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "312"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GLP"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Guadeloupe"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "316"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GUM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Guam"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "320"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GTM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Guatemala"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "324"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GIN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Guinea"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "328"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GUY"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Guyana"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "332"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "HTI"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Haiti"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "334"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "HMD"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Heard Island and McDonald Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "336"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "VAT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Holy See"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "340"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "HND"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Honduras"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "344"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "HKG"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "China, Hong Kong Special Administrative Region"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "348"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "HUN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Hungary"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "352"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ISL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Iceland"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "356"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "IND"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "India"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "360"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "IDN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Indonesia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "364"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "IRN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Iran (Islamic Republic of)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "368"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "IRQ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Iraq"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "372"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "IRL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Ireland"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "376"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ISR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Israel"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "380"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ITA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Italy"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "384"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CIV"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "C&#244;te d’Ivoire"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "388"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "JAM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Jamaica"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "392"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Japan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "398"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "KAZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Kazakhstan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "400"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "JOR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Jordan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "404"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "KEN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Kenya"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "408"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PRK"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Democratic People's Republic of Korea"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "410"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "KOR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Republic of Korea"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "414"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "KWT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Kuwait"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "417"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "KGZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Kyrgyzstan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "418"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "LAO"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Lao People's Democratic Republic"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "422"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "LBN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Lebanon"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "426"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "LSO"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Lesotho"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "428"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "LVA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Latvia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "430"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "LBR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Liberia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "434"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "LBY"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Libya"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "438"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "LIE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Liechtenstein"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "440"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "LTU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Lithuania"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "442"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "LUX"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Luxembourg"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "446"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MAC"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "China, Macao Special Administrative Region"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "450"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MDG"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Madagascar"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "454"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MWI"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Malawi"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "458"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MYS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Malaysia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "462"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MDV"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Maldives"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "466"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MLI"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Mali"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "470"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MLT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Malta"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "474"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MTQ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Martinique"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "478"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MRT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Mauritania"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "480"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MUS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Mauritius"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "484"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MEX"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Mexico"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "492"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MCO"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Monaco"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "496"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MNG"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Mongolia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "498"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MDA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Republic of Moldova"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "499"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MNE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Montenegro"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "500"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MSR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Montserrat"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "504"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MAR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Morocco"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "508"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MOZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Mozambique"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "512"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "OMN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Oman"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "516"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "NAM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Namibia"
                ]
              ]
            },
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
                    "ns": "country",
                    "name": "name"
                  },
                  "Naoero"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "524"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "NPL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Nepal"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "528"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "NLD"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Netherlands (Kingdom of the)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "531"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CUW"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Cura&#231;ao"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "533"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ABW"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Aruba"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "534"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SXM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Sint Maarten (Dutch part)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "535"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BES"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Bonaire, Sint Eustatius and Saba"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "540"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "NCL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "New Caledonia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "548"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "VUT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Vanuatu"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "554"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "NZL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "New Zealand"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "558"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "NIC"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Nicaragua"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "562"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "NER"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Niger"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "566"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "NGA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Nigeria"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "570"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "NIU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Niue"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "574"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "NFK"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Norfolk Island"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "578"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "NOR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Norway"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "580"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MNP"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Northern Mariana Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "581"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "UMI"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "United States Minor Outlying Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "583"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "FSM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Micronesia (Federated States of)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "584"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MHL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Marshall Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "585"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PLW"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Palau"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "586"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PAK"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Pakistan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "591"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PAN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Panama"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "598"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PNG"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Papua New Guinea"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "600"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PRY"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Paraguay"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "604"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PER"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Peru"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "608"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PHL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Philippines"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "612"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PCN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Pitcairn"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "616"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "POL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Poland"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "620"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PRT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Portugal"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "624"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GNB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Guinea-Bissau"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "626"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TLS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Timor-Leste"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "630"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "PRI"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Puerto Rico"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "634"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "QAT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Qatar"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "638"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "REU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "R&#233;union"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "642"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ROU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Romania"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "643"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "RUS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Russian Federation"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "646"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "RWA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Rwanda"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "652"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BLM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Saint Barth&#233;lemy"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "654"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SHN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Saint Helena"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "659"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "KNA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Saint Kitts and Nevis"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "660"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "AIA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Anguilla"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "662"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "LCA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Saint Lucia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "663"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MAF"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Saint Martin (French Part)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "666"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SPM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Saint Pierre and Miquelon"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "670"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "VCT"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Saint Vincent and the Grenadines"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "674"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SMR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "San Marino"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "678"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "STP"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Sao Tome and Principe"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "682"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SAU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Saudi Arabia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "686"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SEN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Senegal"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "688"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SRB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Serbia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "690"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SYC"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Seychelles"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "694"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SLE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Sierra Leone"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "702"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SGP"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Singapore"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "703"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SVK"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Slovakia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "704"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "VNM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Viet Nam"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "705"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SVN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Slovenia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "706"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SOM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Somalia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "710"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ZAF"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "South Africa"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "716"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ZWE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Zimbabwe"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "724"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ESP"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Spain"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "728"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SSD"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "South Sudan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "729"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SDN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Sudan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "732"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ESH"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Western Sahara"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "740"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SUR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Suriname"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "744"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SJM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Svalbard and Jan Mayen Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "748"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SWZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Eswatini"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "752"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SWE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Sweden"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "756"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "CHE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Switzerland"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "760"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "SYR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Syrian Arab Republic"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "762"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TJK"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Tajikistan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "764"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "THA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Thailand"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "768"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TGO"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Togo"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "772"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TKL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Tokelau"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "776"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TON"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Tonga"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "780"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TTO"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Trinidad and Tobago"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "784"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ARE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "United Arab Emirates"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "788"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TUN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Tunisia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "792"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TUR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "T&#252;rkiye"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "795"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TKM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Turkmenistan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "796"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TCA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Turks and Caicos Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "798"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TUV"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Tuvalu"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "800"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "UGA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Uganda"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "804"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "UKR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Ukraine"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "807"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "MKD"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "North Macedonia"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "818"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "EGY"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Egypt"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "826"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GBR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "United Kingdom of Great Britain and Northern Ireland"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "831"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "GGY"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Guernsey"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "832"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "JEY"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Jersey"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "833"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "IMN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Isle of Man"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "834"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "TZA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "United Republic of Tanzania"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "840"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "United States of America"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "850"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "VIR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "United States Virgin Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "854"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "BFA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Burkina Faso"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "858"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "URY"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Uruguay"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "860"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "UZB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Uzbekistan"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "862"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "VEN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Venezuela (Bolivarian Republic of)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "876"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "WLF"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Wallis and Futuna Islands"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "882"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "WSM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Samoa"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "887"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "YEM"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Yemen"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "geo",
                    "name": "m49"
                  },
                  "894"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "iso3"
                  },
                  "ZMB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "country",
                    "name": "name"
                  },
                  "Zambia"
                ]
              ]
            }
          ]
        }
      ]
    ],
    "defaultNs": "crosswalk"
  }
] as const;
