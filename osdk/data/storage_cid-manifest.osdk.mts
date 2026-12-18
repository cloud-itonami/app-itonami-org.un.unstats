// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: storage/cid-manifest.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "storage/cid-manifest.edn",
  "sourceSha256": "f0442c39bfab392b1e60ea72947b00c6878ec43d051a0453ff813336363d925f",
  "artifactKind": "manifest",
  "schemaKind": "manifest-spec",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "StorageCidManifestRecord",
  "StorageCidManifestFilesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 36
  },
  {
    "ednKey": ":cid",
    "keyKind": "keyword",
    "localName": "cid",
    "osdkProperty": "cid",
    "occurrences": 37
  },
  {
    "ednKey": ":codec",
    "keyKind": "keyword",
    "localName": "codec",
    "osdkProperty": "codec",
    "occurrences": 1
  },
  {
    "ednKey": ":codec-code",
    "keyKind": "keyword",
    "localName": "codec-code",
    "osdkProperty": "codecCode",
    "occurrences": 1
  },
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 1
  },
  {
    "ednKey": ":manifest/version",
    "keyKind": "keyword",
    "namespace": "manifest",
    "localName": "version",
    "osdkProperty": "manifestVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":multibase",
    "keyKind": "keyword",
    "localName": "multibase",
    "osdkProperty": "multibase",
    "occurrences": 1
  },
  {
    "ednKey": ":multihash",
    "keyKind": "keyword",
    "localName": "multihash",
    "osdkProperty": "multihash",
    "occurrences": 1
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 36
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 36
  },
  {
    "ednKey": ":version",
    "keyKind": "keyword",
    "localName": "version",
    "osdkProperty": "version",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "StorageCidManifestRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#root",
      "manifestVersion": 1,
      "cid": "{\":version\":1,\":codec\":\"raw\",\":codec-code\":85,\":multihash\":\"sha2-256\",\":multibase\":\"base32-lower-no-padding\"}",
      "files": "[{\":path\":\"derived/2026-11-21/DIFF.edn\",\":bytes\":3625,\":sha256\":\"345ef71c7fbd264b811dd6aab090cec6097a75730b8195975c1d6846d594a850\",\":cid\":\"bafkreibul33ry755ezfychowvkyjbtwgbf5hk4ylqgkzoxa5nbdnlffika\"},{\":path\":\"derived/2026-11-21/m49-iso3.edn\",\":bytes\":16968,\":sha256\":\"c3fc4c27847d6650987154e9362415d71c08c8b713a13209455c3b67c26c731f\",\":cid\":\"bafkreigd7rgcpbd5mzijq4ku5e3cifoxdqemrnytuezasrk4hnt4e3dtd4\"},{\":path\":\"derived/m49-iso3.edn\",\":bytes\":16967,\":sha256\":\"6cbbf0ce170f0cf0268becc3f5c9608c1b7d317c2c19b6915b085a28b634526b\",\":cid\":\"bafkreidmxpym4fypbtycnc7myp24syemdn6tc7bmdg3jcwyiliulmncsnm\"},{\":path\":\"raw/m49/2026-11-21/overview-en.html\",\":bytes\":1721575,\":sha256\":\"b9048114f6e7f2abda83bf03d4263c9d7cd1bd7230e3d0461025ee7839a7a1fb\",\":cid\":\"bafkreifzasarj5xh6kv5va57apkcmpe5pti324rq4piemebf5z4dtj5b7m\"},{\":path\":\"raw/m49/overview-en.html\",\":bytes\":1721568,\":sha256\":\"748f6ff7380c8a50ea9448f068b79e3a1ee31be63207249e8cc89bf1eb969d11\",\":cid\":\"bafkreidur5x7ooamrjiovfci6bulphr2d3rrxzrsa4sj5dgitpy6xfu5ce\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p1.json\",\":bytes\":555662,\":sha256\":\"640202d023441c194d32420f1cc184fb22fa976de249142c8d2ffcdc727be607\",\":cid\":\"bafkreideaibnai2edqmu2mscb4omdbh3el5jo3pcjekczdjp7tohe67ga4\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p10.json\",\":bytes\":552409,\":sha256\":\"cd034aed747f8d14e85d703b0f1efc4f810750997bb439b7c83fb702487ded66\",\":cid\":\"bafkreignanfo25d7rukoqxlqhmhr57cpqedvbgl3wq43psb7w4beq7pnmy\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p11.json\",\":bytes\":553344,\":sha256\":\"75882189e92019337d195959a7714cdb4bda863f0c0cb08e71b93d720dbb8453\",\":cid\":\"bafkreidvraqyt2jadezx2gkzlgtxctg3jpnimpymbsyi44nzhvza3o4ekm\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p12.json\",\":bytes\":558053,\":sha256\":\"3317c9e19b1834dda1bab0522b5dc7bd915dc76f723a8394a078cde87be7d5ad\",\":cid\":\"bafkreibtc7e6dgyygto2dovqkivv3r55sfo4o33shkbzjidyzxuhxz6vvu\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p13.json\",\":bytes\":552932,\":sha256\":\"213a3508f2ac3be43053aedcd47ced10c9de961cca55d19317563eb6bc013190\",\":cid\":\"bafkreibbhi2qr4vmhpsdau5o3tkhz3iqzhpjmhgkkxizgf2wh23lyajrsa\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p14.json\",\":bytes\":558544,\":sha256\":\"a6f943d18508cdc9ee60d35d7a380d0750ff93e6613447566d390fc4c6fac97d\",\":cid\":\"bafkreifg7fb5dbiizxe64ygtlv5dqdihkd7zhztbgrdvm3jzb7cmn6wjpu\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p15.json\",\":bytes\":556939,\":sha256\":\"174e0b14299bf8a6e84aa3b798dacd6563040e5c3f77dc36a92cc66fa47a0a82\",\":cid\":\"bafkreiaxjyfrikm37ctoqsvdw6mnvtlfmmca4xb7o7odnkjmyzx2i6qkqi\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\":bytes\":554717,\":sha256\":\"fb7e95e44be044248140a1747f9840a62c54c5d7f26e97124fc5fc75f2989bd0\",\":cid\":\"bafkreih3p2k6is7aiqsicqfbor7zqqfgfrkmlv7sn2lret6f7r27fge32a\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p17.json\",\":bytes\":556734,\":sha256\":\"8d308cd66a899099d0ac5bef4bd93a5800925f818747f2bb010f5e8f2ff951c8\",\":cid\":\"bafkreiengcgnm2ujscm5blc355f5sosyacjf7amhi7zlwaipl2hs76krza\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p18.json\",\":bytes\":557016,\":sha256\":\"830ae405d5325accd3ad99ea11fc89d91ff58d38d394995a15feae57d6e339a5\",\":cid\":\"bafkreiedblsalvjsllgnhlmz5ii7zcozd72y2ogtssmvufp6vzl5nyzzuu\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p19.json\",\":bytes\":40557,\":sha256\":\"1ce4dcd38641a58a1e7f43c6010ac77001f02af2a2c34f2d05c6930c402e73ef\",\":cid\":\"bafkreia44tonhbsbuwfb472dyyaqvr3qahycv4vcynhs2bogsmgealtt54\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p2.json\",\":bytes\":552401,\":sha256\":\"1408d0c25a0a495624a2ef9b219b13107d7b2f99a112396c56e270bc35b68508\",\":cid\":\"bafkreiaubdimewqkjflcjixptmqzweyqpv5s7gnbci4wyvxcoc6dlnufba\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p3.json\",\":bytes\":554782,\":sha256\":\"64a56d9c93f694890ea6d58edec4e681d23ed7585dd8a89be088be9dee9d41f4\",\":cid\":\"bafkreideuvwzze7wsseq5jwvr3pmjzub2i7nowc53cujxyeix2o65hkb6q\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p4.json\",\":bytes\":558521,\":sha256\":\"3392113957901ebdb4004b731e5824ed6bb9147b259b05cdd076dcf99bb19434\",\":cid\":\"bafkreibtsiitsv4qd263iaclompfqjhnno4ri6zftmc43udw3t4zxmmugq\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p5.json\",\":bytes\":559912,\":sha256\":\"342594c36772ca2512df3c23058209b6686d68efad55cad3598e3b430835b59b\",\":cid\":\"bafkreibuewkmgz3szisrfxz4emcyecnwnbwwr35nkxfngwmohnbqqnnvtm\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p6.json\",\":bytes\":553200,\":sha256\":\"4745b40269d3708298f943ffc00609cdaa90fe135bd0f5142dfeb2cab8409e8f\",\":cid\":\"bafkreichiw2ae2otocbjr6kd77aamconvkip4e232d2rilp6wlflqqe6r4\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p7.json\",\":bytes\":552294,\":sha256\":\"198b80ecc0bb4aa71171592b87ad04a0d004a51bd50232ccf776bb742a5ff565\",\":cid\":\"bafkreiazroaozqf3jktrc4kzfod22bfa2ackkg6vaizmz53wxn2cux7vmu\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p8.json\",\":bytes\":552015,\":sha256\":\"1f968474df5db79f2972b97f549bd7bcbcd0af8f1860782947763665af4c7911\",\":cid\":\"bafkreia7s2chjx25w6pss4vzp5kjxv54xtik7dyymb4csr3wgzs26tdzce\"},{\":path\":\"raw/sdg-series/electricity-access-2000-2023.p9.json\",\":bytes\":557667,\":sha256\":\"2c1aec9433385ebd5dffc4058a250dc84b894a35c1b403f06799780b993fc492\",\":cid\":\"bafkreibmdlwjimzyl26v376eawfckdoijoeuunobwqb7az4zpafzsp6esi\"},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json\",\":bytes\":557440,\":sha256\":\"f0fd5a383b57210ba118ab4f28230b289d7d9104a65ea1e51fa397f442ed7af5\",\":cid\":\"bafkreihq7vndqo2xeef2cgflj4ucgczitv6zcbfgl2q6kh5ds72ef3l26u\"},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\":bytes\":568170,\":sha256\":\"83315d90373d070c6107644e91a717598f2d423804bc78a279d1472ca4d7f279\",\":cid\":\"bafkreiedgfozanz5a4ggcb3ej2i2of2zr4wueoaexr4ke6ori4wkjv7spe\"},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json\",\":bytes\":554446,\":sha256\":\"64cab352ecd8ba4c1a76e2ec02613cb12dcf4aa6160ec91f6980999ccc0669ce\",\":cid\":\"bafkreidezkzvf3gyxjgbu5xc5qbgcpfrfxhuvjqwb3er62matgomybtjzy\"},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\":bytes\":561596,\":sha256\":\"0ba488b4bac0997c1de1ba2fc2ebd625f62f0728ae2101c48fb0febab3739158\",\":cid\":\"bafkreialuseljowatf6b3yn2f7boxvrf6yxqokfoeea4jd5q725lg44rla\"},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\":bytes\":563338,\":sha256\":\"5a14d90b1b13b1c24cf0d268976ebce24314219b4300e7e7453fe676ff53c792\",\":cid\":\"bafkreic2ctmqwgytwhbez4gsnclw5phcimkcdg2dadt6orj74z3p6u6hsi\"},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\":bytes\":563321,\":sha256\":\"4451264ffaf37b8aa6d1564c4d270ad129dbc3d2d099ba031dad224eb6d29302\",\":cid\":\"bafkreicekete76xtpofknukwjrgsocwrfhn4huwqtg5aghnnejhlnuutai\"},{\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json\",\":bytes\":285323,\":sha256\":\"20ca27c0c3f4d0dd1c731e834b34763e0b7b1b2363bf2d5d7834db3a82c393d9\",\":cid\":\"bafkreibazit4bq7u2dory4y6qnfti5r6bn5rwi3dx4wv26bu3m5ifq4t3e\"},{\":path\":\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\":bytes\":418410,\":sha256\":\"f35489cee6945c6963592ae04c06210cdb2ed1db02dca3e1a7ae8b2be7210115\",\":cid\":\"bafkreihtkse45zuulruwgwjk4bgamiim3mxndwyc3sr6dj5ormv6oiibcu\"},{\":path\":\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\":bytes\":152651,\":sha256\":\"348e4be79c41b1759d40d031344331614a6208517d4a2df28fc50a39cb29874d\",\":cid\":\"bafkreiburzf6phcbwf2z2qgqge2egmlbjjraqul5jiw7fd6fbi44wkmhju\"},{\":path\":\"raw/sdg/electricity-access-2022.json\",\":bytes\":418358,\":sha256\":\"da652f422202a5674cf7e65c5733fcb46e82f65fb4dfa2c320a0a11b3042b881\",\":cid\":\"bafkreig2muxueiqcuvtuz57glrlth7fun2bpmx5u36rmgifauentaqvyqe\"},{\":path\":\"raw/sdg/renewable-final-energy-share-2022.json\",\":bytes\":152601,\":sha256\":\"f387ef0ecba7c14e7a84ae3c28a15289ea289489d6138e886a71e1744d3ac325\",\":cid\":\"bafkreihtq7xq5s5hyfhhvbfohqukcuuj5iujjcowcohiq2tr4f2e2owdeu\"},{\":path\":\"raw/source-catalog.edn\",\":bytes\":25091,\":sha256\":\"904710a8e794f3b1c2b88680ce48ee1d5cef37b5109507f193d28016fc7a8fa6\",\":cid\":\"bafkreieqi4ikrz4u6oy4foegqdher3q5ltxtpniqsud7de6sqalpy6upuy\"}]"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[0]",
      "path": "derived/2026-11-21/DIFF.edn",
      "bytes": 3625,
      "sha256": "345ef71c7fbd264b811dd6aab090cec6097a75730b8195975c1d6846d594a850",
      "cid": "bafkreibul33ry755ezfychowvkyjbtwgbf5hk4ylqgkzoxa5nbdnlffika"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[1]",
      "path": "derived/2026-11-21/m49-iso3.edn",
      "bytes": 16968,
      "sha256": "c3fc4c27847d6650987154e9362415d71c08c8b713a13209455c3b67c26c731f",
      "cid": "bafkreigd7rgcpbd5mzijq4ku5e3cifoxdqemrnytuezasrk4hnt4e3dtd4"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[2]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[2]",
      "path": "derived/m49-iso3.edn",
      "bytes": 16967,
      "sha256": "6cbbf0ce170f0cf0268becc3f5c9608c1b7d317c2c19b6915b085a28b634526b",
      "cid": "bafkreidmxpym4fypbtycnc7myp24syemdn6tc7bmdg3jcwyiliulmncsnm"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[3]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[3]",
      "path": "raw/m49/2026-11-21/overview-en.html",
      "bytes": 1721575,
      "sha256": "b9048114f6e7f2abda83bf03d4263c9d7cd1bd7230e3d0461025ee7839a7a1fb",
      "cid": "bafkreifzasarj5xh6kv5va57apkcmpe5pti324rq4piemebf5z4dtj5b7m"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[4]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[4]",
      "path": "raw/m49/overview-en.html",
      "bytes": 1721568,
      "sha256": "748f6ff7380c8a50ea9448f068b79e3a1ee31be63207249e8cc89bf1eb969d11",
      "cid": "bafkreidur5x7ooamrjiovfci6bulphr2d3rrxzrsa4sj5dgitpy6xfu5ce"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[5]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[5]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p1.json",
      "bytes": 555662,
      "sha256": "640202d023441c194d32420f1cc184fb22fa976de249142c8d2ffcdc727be607",
      "cid": "bafkreideaibnai2edqmu2mscb4omdbh3el5jo3pcjekczdjp7tohe67ga4"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[6]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[6]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p10.json",
      "bytes": 552409,
      "sha256": "cd034aed747f8d14e85d703b0f1efc4f810750997bb439b7c83fb702487ded66",
      "cid": "bafkreignanfo25d7rukoqxlqhmhr57cpqedvbgl3wq43psb7w4beq7pnmy"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[7]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[7]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p11.json",
      "bytes": 553344,
      "sha256": "75882189e92019337d195959a7714cdb4bda863f0c0cb08e71b93d720dbb8453",
      "cid": "bafkreidvraqyt2jadezx2gkzlgtxctg3jpnimpymbsyi44nzhvza3o4ekm"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[8]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[8]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p12.json",
      "bytes": 558053,
      "sha256": "3317c9e19b1834dda1bab0522b5dc7bd915dc76f723a8394a078cde87be7d5ad",
      "cid": "bafkreibtc7e6dgyygto2dovqkivv3r55sfo4o33shkbzjidyzxuhxz6vvu"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[9]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[9]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p13.json",
      "bytes": 552932,
      "sha256": "213a3508f2ac3be43053aedcd47ced10c9de961cca55d19317563eb6bc013190",
      "cid": "bafkreibbhi2qr4vmhpsdau5o3tkhz3iqzhpjmhgkkxizgf2wh23lyajrsa"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[10]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[10]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p14.json",
      "bytes": 558544,
      "sha256": "a6f943d18508cdc9ee60d35d7a380d0750ff93e6613447566d390fc4c6fac97d",
      "cid": "bafkreifg7fb5dbiizxe64ygtlv5dqdihkd7zhztbgrdvm3jzb7cmn6wjpu"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[11]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[11]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p15.json",
      "bytes": 556939,
      "sha256": "174e0b14299bf8a6e84aa3b798dacd6563040e5c3f77dc36a92cc66fa47a0a82",
      "cid": "bafkreiaxjyfrikm37ctoqsvdw6mnvtlfmmca4xb7o7odnkjmyzx2i6qkqi"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[12]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[12]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p16.json",
      "bytes": 554717,
      "sha256": "fb7e95e44be044248140a1747f9840a62c54c5d7f26e97124fc5fc75f2989bd0",
      "cid": "bafkreih3p2k6is7aiqsicqfbor7zqqfgfrkmlv7sn2lret6f7r27fge32a"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[13]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[13]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p17.json",
      "bytes": 556734,
      "sha256": "8d308cd66a899099d0ac5bef4bd93a5800925f818747f2bb010f5e8f2ff951c8",
      "cid": "bafkreiengcgnm2ujscm5blc355f5sosyacjf7amhi7zlwaipl2hs76krza"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[14]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[14]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p18.json",
      "bytes": 557016,
      "sha256": "830ae405d5325accd3ad99ea11fc89d91ff58d38d394995a15feae57d6e339a5",
      "cid": "bafkreiedblsalvjsllgnhlmz5ii7zcozd72y2ogtssmvufp6vzl5nyzzuu"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[15]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[15]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p19.json",
      "bytes": 40557,
      "sha256": "1ce4dcd38641a58a1e7f43c6010ac77001f02af2a2c34f2d05c6930c402e73ef",
      "cid": "bafkreia44tonhbsbuwfb472dyyaqvr3qahycv4vcynhs2bogsmgealtt54"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[16]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[16]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p2.json",
      "bytes": 552401,
      "sha256": "1408d0c25a0a495624a2ef9b219b13107d7b2f99a112396c56e270bc35b68508",
      "cid": "bafkreiaubdimewqkjflcjixptmqzweyqpv5s7gnbci4wyvxcoc6dlnufba"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[17]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[17]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p3.json",
      "bytes": 554782,
      "sha256": "64a56d9c93f694890ea6d58edec4e681d23ed7585dd8a89be088be9dee9d41f4",
      "cid": "bafkreideuvwzze7wsseq5jwvr3pmjzub2i7nowc53cujxyeix2o65hkb6q"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[18]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[18]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p4.json",
      "bytes": 558521,
      "sha256": "3392113957901ebdb4004b731e5824ed6bb9147b259b05cdd076dcf99bb19434",
      "cid": "bafkreibtsiitsv4qd263iaclompfqjhnno4ri6zftmc43udw3t4zxmmugq"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[19]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[19]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p5.json",
      "bytes": 559912,
      "sha256": "342594c36772ca2512df3c23058209b6686d68efad55cad3598e3b430835b59b",
      "cid": "bafkreibuewkmgz3szisrfxz4emcyecnwnbwwr35nkxfngwmohnbqqnnvtm"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[20]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[20]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p6.json",
      "bytes": 553200,
      "sha256": "4745b40269d3708298f943ffc00609cdaa90fe135bd0f5142dfeb2cab8409e8f",
      "cid": "bafkreichiw2ae2otocbjr6kd77aamconvkip4e232d2rilp6wlflqqe6r4"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[21]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[21]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p7.json",
      "bytes": 552294,
      "sha256": "198b80ecc0bb4aa71171592b87ad04a0d004a51bd50232ccf776bb742a5ff565",
      "cid": "bafkreiazroaozqf3jktrc4kzfod22bfa2ackkg6vaizmz53wxn2cux7vmu"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[22]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[22]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p8.json",
      "bytes": 552015,
      "sha256": "1f968474df5db79f2972b97f549bd7bcbcd0af8f1860782947763665af4c7911",
      "cid": "bafkreia7s2chjx25w6pss4vzp5kjxv54xtik7dyymb4csr3wgzs26tdzce"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[23]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[23]",
      "path": "raw/sdg-series/electricity-access-2000-2023.p9.json",
      "bytes": 557667,
      "sha256": "2c1aec9433385ebd5dffc4058a250dc84b894a35c1b403f06799780b993fc492",
      "cid": "bafkreibmdlwjimzyl26v376eawfckdoijoeuunobwqb7az4zpafzsp6esi"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[24]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[24]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json",
      "bytes": 557440,
      "sha256": "f0fd5a383b57210ba118ab4f28230b289d7d9104a65ea1e51fa397f442ed7af5",
      "cid": "bafkreihq7vndqo2xeef2cgflj4ucgczitv6zcbfgl2q6kh5ds72ef3l26u"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[25]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[25]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
      "bytes": 568170,
      "sha256": "83315d90373d070c6107644e91a717598f2d423804bc78a279d1472ca4d7f279",
      "cid": "bafkreiedgfozanz5a4ggcb3ej2i2of2zr4wueoaexr4ke6ori4wkjv7spe"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[26]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[26]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json",
      "bytes": 554446,
      "sha256": "64cab352ecd8ba4c1a76e2ec02613cb12dcf4aa6160ec91f6980999ccc0669ce",
      "cid": "bafkreidezkzvf3gyxjgbu5xc5qbgcpfrfxhuvjqwb3er62matgomybtjzy"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[27]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[27]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json",
      "bytes": 561596,
      "sha256": "0ba488b4bac0997c1de1ba2fc2ebd625f62f0728ae2101c48fb0febab3739158",
      "cid": "bafkreialuseljowatf6b3yn2f7boxvrf6yxqokfoeea4jd5q725lg44rla"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[28]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[28]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json",
      "bytes": 563338,
      "sha256": "5a14d90b1b13b1c24cf0d268976ebce24314219b4300e7e7453fe676ff53c792",
      "cid": "bafkreic2ctmqwgytwhbez4gsnclw5phcimkcdg2dadt6orj74z3p6u6hsi"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[29]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[29]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json",
      "bytes": 563321,
      "sha256": "4451264ffaf37b8aa6d1564c4d270ad129dbc3d2d099ba031dad224eb6d29302",
      "cid": "bafkreicekete76xtpofknukwjrgsocwrfhn4huwqtg5aghnnejhlnuutai"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[30]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[30]",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json",
      "bytes": 285323,
      "sha256": "20ca27c0c3f4d0dd1c731e834b34763e0b7b1b2363bf2d5d7834db3a82c393d9",
      "cid": "bafkreibazit4bq7u2dory4y6qnfti5r6bn5rwi3dx4wv26bu3m5ifq4t3e"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[31]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[31]",
      "path": "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
      "bytes": 418410,
      "sha256": "f35489cee6945c6963592ae04c06210cdb2ed1db02dca3e1a7ae8b2be7210115",
      "cid": "bafkreihtkse45zuulruwgwjk4bgamiim3mxndwyc3sr6dj5ormv6oiibcu"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[32]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[32]",
      "path": "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
      "bytes": 152651,
      "sha256": "348e4be79c41b1759d40d031344331614a6208517d4a2df28fc50a39cb29874d",
      "cid": "bafkreiburzf6phcbwf2z2qgqge2egmlbjjraqul5jiw7fd6fbi44wkmhju"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[33]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[33]",
      "path": "raw/sdg/electricity-access-2022.json",
      "bytes": 418358,
      "sha256": "da652f422202a5674cf7e65c5733fcb46e82f65fb4dfa2c320a0a11b3042b881",
      "cid": "bafkreig2muxueiqcuvtuz57glrlth7fun2bpmx5u36rmgifauentaqvyqe"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[34]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[34]",
      "path": "raw/sdg/renewable-final-energy-share-2022.json",
      "bytes": 152601,
      "sha256": "f387ef0ecba7c14e7a84ae3c28a15289ea289489d6138e886a71e1744d3ac325",
      "cid": "bafkreihtq7xq5s5hyfhhvbfohqukcuuj5iujjcowcohiq2tr4f2e2owdeu"
    }
  },
  {
    "objectApiName": "StorageCidManifestFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[35]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::storage/cid-manifest.edn#:files[35]",
      "path": "raw/source-catalog.edn",
      "bytes": 25091,
      "sha256": "904710a8e794f3b1c2b88680ce48ee1d5cef37b5109507f193d28016fc7a8fa6",
      "cid": "bafkreieqi4ikrz4u6oy4foegqdher3q5ltxtpniqsud7de6sqalpy6upuy"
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
          "ns": "manifest",
          "name": "version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "name": "cid"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "version"
              },
              1
            ],
            [
              {
                "$edn": "kw",
                "name": "codec"
              },
              "raw"
            ],
            [
              {
                "$edn": "kw",
                "name": "codec-code"
              },
              85
            ],
            [
              {
                "$edn": "kw",
                "name": "multihash"
              },
              "sha2-256"
            ],
            [
              {
                "$edn": "kw",
                "name": "multibase"
              },
              "base32-lower-no-padding"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "files"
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
                    "name": "path"
                  },
                  "derived/2026-11-21/DIFF.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  3625
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "345ef71c7fbd264b811dd6aab090cec6097a75730b8195975c1d6846d594a850"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreibul33ry755ezfychowvkyjbtwgbf5hk4ylqgkzoxa5nbdnlffika"
                ]
              ]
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
                    "name": "bytes"
                  },
                  16968
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "c3fc4c27847d6650987154e9362415d71c08c8b713a13209455c3b67c26c731f"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreigd7rgcpbd5mzijq4ku5e3cifoxdqemrnytuezasrk4hnt4e3dtd4"
                ]
              ]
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
                    "name": "bytes"
                  },
                  16967
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "6cbbf0ce170f0cf0268becc3f5c9608c1b7d317c2c19b6915b085a28b634526b"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreidmxpym4fypbtycnc7myp24syemdn6tc7bmdg3jcwyiliulmncsnm"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/m49/2026-11-21/overview-en.html"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  1721575
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "b9048114f6e7f2abda83bf03d4263c9d7cd1bd7230e3d0461025ee7839a7a1fb"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreifzasarj5xh6kv5va57apkcmpe5pti324rq4piemebf5z4dtj5b7m"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/m49/overview-en.html"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  1721568
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "748f6ff7380c8a50ea9448f068b79e3a1ee31be63207249e8cc89bf1eb969d11"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreidur5x7ooamrjiovfci6bulphr2d3rrxzrsa4sj5dgitpy6xfu5ce"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p1.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  555662
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "640202d023441c194d32420f1cc184fb22fa976de249142c8d2ffcdc727be607"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreideaibnai2edqmu2mscb4omdbh3el5jo3pcjekczdjp7tohe67ga4"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p10.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  552409
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "cd034aed747f8d14e85d703b0f1efc4f810750997bb439b7c83fb702487ded66"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreignanfo25d7rukoqxlqhmhr57cpqedvbgl3wq43psb7w4beq7pnmy"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p11.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  553344
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "75882189e92019337d195959a7714cdb4bda863f0c0cb08e71b93d720dbb8453"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreidvraqyt2jadezx2gkzlgtxctg3jpnimpymbsyi44nzhvza3o4ekm"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p12.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  558053
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "3317c9e19b1834dda1bab0522b5dc7bd915dc76f723a8394a078cde87be7d5ad"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreibtc7e6dgyygto2dovqkivv3r55sfo4o33shkbzjidyzxuhxz6vvu"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p13.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  552932
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "213a3508f2ac3be43053aedcd47ced10c9de961cca55d19317563eb6bc013190"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreibbhi2qr4vmhpsdau5o3tkhz3iqzhpjmhgkkxizgf2wh23lyajrsa"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p14.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  558544
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "a6f943d18508cdc9ee60d35d7a380d0750ff93e6613447566d390fc4c6fac97d"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreifg7fb5dbiizxe64ygtlv5dqdihkd7zhztbgrdvm3jzb7cmn6wjpu"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p15.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  556939
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "174e0b14299bf8a6e84aa3b798dacd6563040e5c3f77dc36a92cc66fa47a0a82"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreiaxjyfrikm37ctoqsvdw6mnvtlfmmca4xb7o7odnkjmyzx2i6qkqi"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p16.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  554717
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "fb7e95e44be044248140a1747f9840a62c54c5d7f26e97124fc5fc75f2989bd0"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreih3p2k6is7aiqsicqfbor7zqqfgfrkmlv7sn2lret6f7r27fge32a"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p17.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  556734
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "8d308cd66a899099d0ac5bef4bd93a5800925f818747f2bb010f5e8f2ff951c8"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreiengcgnm2ujscm5blc355f5sosyacjf7amhi7zlwaipl2hs76krza"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p18.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  557016
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "830ae405d5325accd3ad99ea11fc89d91ff58d38d394995a15feae57d6e339a5"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreiedblsalvjsllgnhlmz5ii7zcozd72y2ogtssmvufp6vzl5nyzzuu"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p19.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  40557
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "1ce4dcd38641a58a1e7f43c6010ac77001f02af2a2c34f2d05c6930c402e73ef"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreia44tonhbsbuwfb472dyyaqvr3qahycv4vcynhs2bogsmgealtt54"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p2.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  552401
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "1408d0c25a0a495624a2ef9b219b13107d7b2f99a112396c56e270bc35b68508"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreiaubdimewqkjflcjixptmqzweyqpv5s7gnbci4wyvxcoc6dlnufba"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p3.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  554782
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "64a56d9c93f694890ea6d58edec4e681d23ed7585dd8a89be088be9dee9d41f4"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreideuvwzze7wsseq5jwvr3pmjzub2i7nowc53cujxyeix2o65hkb6q"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p4.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  558521
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "3392113957901ebdb4004b731e5824ed6bb9147b259b05cdd076dcf99bb19434"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreibtsiitsv4qd263iaclompfqjhnno4ri6zftmc43udw3t4zxmmugq"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p5.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  559912
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "342594c36772ca2512df3c23058209b6686d68efad55cad3598e3b430835b59b"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreibuewkmgz3szisrfxz4emcyecnwnbwwr35nkxfngwmohnbqqnnvtm"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p6.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  553200
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "4745b40269d3708298f943ffc00609cdaa90fe135bd0f5142dfeb2cab8409e8f"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreichiw2ae2otocbjr6kd77aamconvkip4e232d2rilp6wlflqqe6r4"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p7.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  552294
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "198b80ecc0bb4aa71171592b87ad04a0d004a51bd50232ccf776bb742a5ff565"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreiazroaozqf3jktrc4kzfod22bfa2ackkg6vaizmz53wxn2cux7vmu"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p8.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  552015
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "1f968474df5db79f2972b97f549bd7bcbcd0af8f1860782947763665af4c7911"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreia7s2chjx25w6pss4vzp5kjxv54xtik7dyymb4csr3wgzs26tdzce"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/electricity-access-2000-2023.p9.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  557667
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "2c1aec9433385ebd5dffc4058a250dc84b894a35c1b403f06799780b993fc492"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreibmdlwjimzyl26v376eawfckdoijoeuunobwqb7az4zpafzsp6esi"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  557440
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "f0fd5a383b57210ba118ab4f28230b289d7d9104a65ea1e51fa397f442ed7af5"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreihq7vndqo2xeef2cgflj4ucgczitv6zcbfgl2q6kh5ds72ef3l26u"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  568170
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "83315d90373d070c6107644e91a717598f2d423804bc78a279d1472ca4d7f279"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreiedgfozanz5a4ggcb3ej2i2of2zr4wueoaexr4ke6ori4wkjv7spe"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  554446
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "64cab352ecd8ba4c1a76e2ec02613cb12dcf4aa6160ec91f6980999ccc0669ce"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreidezkzvf3gyxjgbu5xc5qbgcpfrfxhuvjqwb3er62matgomybtjzy"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  561596
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "0ba488b4bac0997c1de1ba2fc2ebd625f62f0728ae2101c48fb0febab3739158"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreialuseljowatf6b3yn2f7boxvrf6yxqokfoeea4jd5q725lg44rla"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  563338
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "5a14d90b1b13b1c24cf0d268976ebce24314219b4300e7e7453fe676ff53c792"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreic2ctmqwgytwhbez4gsnclw5phcimkcdg2dadt6orj74z3p6u6hsi"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  563321
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "4451264ffaf37b8aa6d1564c4d270ad129dbc3d2d099ba031dad224eb6d29302"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreicekete76xtpofknukwjrgsocwrfhn4huwqtg5aghnnejhlnuutai"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  285323
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "20ca27c0c3f4d0dd1c731e834b34763e0b7b1b2363bf2d5d7834db3a82c393d9"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreibazit4bq7u2dory4y6qnfti5r6bn5rwi3dx4wv26bu3m5ifq4t3e"
                ]
              ]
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
                    "name": "bytes"
                  },
                  418410
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "f35489cee6945c6963592ae04c06210cdb2ed1db02dca3e1a7ae8b2be7210115"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreihtkse45zuulruwgwjk4bgamiim3mxndwyc3sr6dj5ormv6oiibcu"
                ]
              ]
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
                    "name": "bytes"
                  },
                  152651
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "348e4be79c41b1759d40d031344331614a6208517d4a2df28fc50a39cb29874d"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreiburzf6phcbwf2z2qgqge2egmlbjjraqul5jiw7fd6fbi44wkmhju"
                ]
              ]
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
                    "name": "bytes"
                  },
                  418358
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "da652f422202a5674cf7e65c5733fcb46e82f65fb4dfa2c320a0a11b3042b881"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreig2muxueiqcuvtuz57glrlth7fun2bpmx5u36rmgifauentaqvyqe"
                ]
              ]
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
                    "name": "bytes"
                  },
                  152601
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "f387ef0ecba7c14e7a84ae3c28a15289ea289489d6138e886a71e1744d3ac325"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreihtq7xq5s5hyfhhvbfohqukcuuj5iujjcowcohiq2tr4f2e2owdeu"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "raw/source-catalog.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  25091
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "904710a8e794f3b1c2b88680ce48ee1d5cef37b5109507f193d28016fc7a8fa6"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreieqi4ikrz4u6oy4foegqdher3q5ltxtpniqsud7de6sqalpy6upuy"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
