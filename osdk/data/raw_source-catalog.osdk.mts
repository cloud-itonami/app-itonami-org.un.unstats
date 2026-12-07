// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-org.un.unstats :: raw/source-catalog.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-org.un.unstats",
  "relativePath": "raw/source-catalog.edn",
  "sourceSha256": "f7b340bd5f3b905c4a28e5efe9788c1e083acfbed03d3d446cbb32a37c7d8100",
  "artifactKind": "catalog",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:39:51.784Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "RawSourceCatalogRecord",
  "RawSourceCatalogSourcesItem",
  "RawSourceCatalogConsumersItem",
  "RawSourceCatalogSeriesItem",
  "RawSourceCatalogSnapshotsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":Location",
    "keyKind": "keyword",
    "localName": "Location",
    "osdkProperty": "location",
    "occurrences": 2
  },
  {
    "ednKey": ":Reporting-Type",
    "keyKind": "keyword",
    "localName": "Reporting-Type",
    "osdkProperty": "reportingType",
    "occurrences": 4
  },
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 29
  },
  {
    "ednKey": ":catalog/id",
    "keyKind": "keyword",
    "namespace": "catalog",
    "localName": "id",
    "osdkProperty": "catalogId",
    "occurrences": 1
  },
  {
    "ednKey": ":catalog/retrieved-at",
    "keyKind": "keyword",
    "namespace": "catalog",
    "localName": "retrieved-at",
    "osdkProperty": "catalogRetrievedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":catalog/source-domain",
    "keyKind": "keyword",
    "namespace": "catalog",
    "localName": "source-domain",
    "osdkProperty": "catalogSourceDomain",
    "occurrences": 1
  },
  {
    "ednKey": ":consumer/id",
    "keyKind": "keyword",
    "namespace": "consumer",
    "localName": "id",
    "osdkProperty": "consumerId",
    "occurrences": 1
  },
  {
    "ednKey": ":consumers",
    "keyKind": "keyword",
    "localName": "consumers",
    "osdkProperty": "consumers",
    "occurrences": 1
  },
  {
    "ednKey": ":derived-path",
    "keyKind": "keyword",
    "localName": "derived-path",
    "osdkProperty": "derivedPath",
    "occurrences": 2
  },
  {
    "ednKey": ":indicator",
    "keyKind": "keyword",
    "localName": "indicator",
    "osdkProperty": "indicator",
    "occurrences": 30
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 1
  },
  {
    "ednKey": ":observation-year",
    "keyKind": "keyword",
    "localName": "observation-year",
    "osdkProperty": "observationYear",
    "occurrences": 4
  },
  {
    "ednKey": ":observed-at",
    "keyKind": "keyword",
    "localName": "observed-at",
    "osdkProperty": "observedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":page-number",
    "keyKind": "keyword",
    "localName": "page-number",
    "osdkProperty": "pageNumber",
    "occurrences": 28
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 32
  },
  {
    "ednKey": ":projection-filter",
    "keyKind": "keyword",
    "localName": "projection-filter",
    "osdkProperty": "projectionFilter",
    "occurrences": 4
  },
  {
    "ednKey": ":projection-note",
    "keyKind": "keyword",
    "localName": "projection-note",
    "osdkProperty": "projectionNote",
    "occurrences": 1
  },
  {
    "ednKey": ":reads",
    "keyKind": "keyword",
    "localName": "reads",
    "osdkProperty": "reads",
    "occurrences": 1
  },
  {
    "ednKey": ":reference",
    "keyKind": "keyword",
    "localName": "reference",
    "osdkProperty": "reference",
    "occurrences": 2
  },
  {
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 1
  },
  {
    "ednKey": ":retrieved-at",
    "keyKind": "keyword",
    "localName": "retrieved-at",
    "osdkProperty": "retrievedAt",
    "occurrences": 29
  },
  {
    "ednKey": ":revision",
    "keyKind": "keyword",
    "localName": "revision",
    "osdkProperty": "revision",
    "occurrences": 1
  },
  {
    "ednKey": ":series",
    "keyKind": "keyword",
    "localName": "series",
    "osdkProperty": "series",
    "occurrences": 31
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 32
  },
  {
    "ednKey": ":snapshots",
    "keyKind": "keyword",
    "localName": "snapshots",
    "osdkProperty": "snapshots",
    "occurrences": 1
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  },
  {
    "ednKey": ":time-period",
    "keyKind": "keyword",
    "localName": "time-period",
    "osdkProperty": "timePeriod",
    "occurrences": 26
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 30
  },
  {
    "ednKey": ":total-elements",
    "keyKind": "keyword",
    "localName": "total-elements",
    "osdkProperty": "totalElements",
    "occurrences": 28
  },
  {
    "ednKey": ":total-pages",
    "keyKind": "keyword",
    "localName": "total-pages",
    "osdkProperty": "totalPages",
    "occurrences": 28
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 30
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "RawSourceCatalogRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#root",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#root",
      "catalogId": "org.un.unstats",
      "catalogSourceDomain": "unstats.un.org",
      "catalogRetrievedAt": "2026-07-10",
      "sources": "[{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":observation-year\":2022,\":path\":\"raw/sdg/electricity-access-2022.json\",\":sha256\":\"da652f422202a5674cf7e65c5733fcb46e82f65fb4dfa2c320a0a11b3042b881\",\":projection-filter\":{\":Location\":\"ALLAREA\",\":Reporting-Type\":\"G\"}},{\":indicator\":\"7.2.1\",\":series\":\"EG_FEC_RNEW\",\":title\":\"Renewable energy share in total final energy consumption (%)\",\":observation-year\":2022,\":path\":\"raw/sdg/renewable-final-energy-share-2022.json\",\":sha256\":\"f387ef0ecba7c14e7a84ae3c28a15289ea289489d6138e886a71e1744d3ac325\",\":projection-filter\":{\":Reporting-Type\":\"G\"}},{\":reference\":\"UN M49 Standard country or area codes for statistical use\",\":path\":\"raw/m49/overview-en.html\",\":sha256\":\"748f6ff7380c8a50ea9448f068b79e3a1ee31be63207249e8cc89bf1eb969d11\",\":url\":\"https://unstats.un.org/unsd/methodology/m49/overview/\",\":derived-path\":\"derived/m49-iso3.edn\"}]",
      "projectionNote": "原典が提供する M49 と国名を保持する。ISO3への変換は独立した標準参照データで行い、名称照合だけで推定しない。",
      "consumers": "[{\":consumer/id\":\":consumer/energy-projection\",\":repository\":\"cloud-itonami/app-itonami-global-energy-datoms\",\":revision\":\"f964d66759863f5cf6fa94a414f4a6d5e9f90901\",\":observed-at\":\"2026-12-03\",\":reads\":\"no-arg default of pinned consumer selects 2026-11-21; production invocation unverified\",\":note\":\"Downstream pointer (ZB18-R3-BR01; App QA #620). Revision is the consumer main HEAD observed on 2026-12-03; advancing it is the owner's decision. Dataset switch is the owner's decision; no switch here. Keep the qualified post-move repo name.\"}]",
      "series": "[{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":1,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=1&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p1.json\",\":sha256\":\"640202d023441c194d32420f1cc184fb22fa976de249142c8d2ffcdc727be607\",\":bytes\":555662,\":retrieved-at\":\"2026-11-21T02:30:52Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":2,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=2&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p2.json\",\":sha256\":\"1408d0c25a0a495624a2ef9b219b13107d7b2f99a112396c56e270bc35b68508\",\":bytes\":552401,\":retrieved-at\":\"2026-11-21T02:31:21Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":3,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=3&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p3.json\",\":sha256\":\"64a56d9c93f694890ea6d58edec4e681d23ed7585dd8a89be088be9dee9d41f4\",\":bytes\":554782,\":retrieved-at\":\"2026-11-21T02:31:35Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":4,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=4&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p4.json\",\":sha256\":\"3392113957901ebdb4004b731e5824ed6bb9147b259b05cdd076dcf99bb19434\",\":bytes\":558521,\":retrieved-at\":\"2026-11-21T02:31:44Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":5,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=5&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p5.json\",\":sha256\":\"342594c36772ca2512df3c23058209b6686d68efad55cad3598e3b430835b59b\",\":bytes\":559912,\":retrieved-at\":\"2026-11-21T02:31:53Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":6,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=6&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p6.json\",\":sha256\":\"4745b40269d3708298f943ffc00609cdaa90fe135bd0f5142dfeb2cab8409e8f\",\":bytes\":553200,\":retrieved-at\":\"2026-11-21T02:32:03Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":7,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=7&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p7.json\",\":sha256\":\"198b80ecc0bb4aa71171592b87ad04a0d004a51bd50232ccf776bb742a5ff565\",\":bytes\":552294,\":retrieved-at\":\"2026-11-21T02:32:13Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":8,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=8&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p8.json\",\":sha256\":\"1f968474df5db79f2972b97f549bd7bcbcd0af8f1860782947763665af4c7911\",\":bytes\":552015,\":retrieved-at\":\"2026-11-21T02:32:23Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":9,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=9&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p9.json\",\":sha256\":\"2c1aec9433385ebd5dffc4058a250dc84b894a35c1b403f06799780b993fc492\",\":bytes\":557667,\":retrieved-at\":\"2026-11-21T02:32:32Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":10,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=10&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p10.json\",\":sha256\":\"cd034aed747f8d14e85d703b0f1efc4f810750997bb439b7c83fb702487ded66\",\":bytes\":552409,\":retrieved-at\":\"2026-11-21T02:32:40Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":11,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=11&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p11.json\",\":sha256\":\"75882189e92019337d195959a7714cdb4bda863f0c0cb08e71b93d720dbb8453\",\":bytes\":553344,\":retrieved-at\":\"2026-11-21T02:32:49Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":12,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=12&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p12.json\",\":sha256\":\"3317c9e19b1834dda1bab0522b5dc7bd915dc76f723a8394a078cde87be7d5ad\",\":bytes\":558053,\":retrieved-at\":\"2026-11-21T02:32:57Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":13,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=13&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p13.json\",\":sha256\":\"213a3508f2ac3be43053aedcd47ced10c9de961cca55d19317563eb6bc013190\",\":bytes\":552932,\":retrieved-at\":\"2026-11-21T02:33:05Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":14,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=14&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p14.json\",\":sha256\":\"a6f943d18508cdc9ee60d35d7a380d0750ff93e6613447566d390fc4c6fac97d\",\":bytes\":558544,\":retrieved-at\":\"2026-11-21T02:33:14Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":15,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=15&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p15.json\",\":sha256\":\"174e0b14299bf8a6e84aa3b798dacd6563040e5c3f77dc36a92cc66fa47a0a82\",\":bytes\":556939,\":retrieved-at\":\"2026-11-21T02:33:22Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":16,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=16&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p16.json\",\":sha256\":\"fb7e95e44be044248140a1747f9840a62c54c5d7f26e97124fc5fc75f2989bd0\",\":bytes\":554717,\":retrieved-at\":\"2026-11-21T02:33:32Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":17,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=17&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p17.json\",\":sha256\":\"8d308cd66a899099d0ac5bef4bd93a5800925f818747f2bb010f5e8f2ff951c8\",\":bytes\":556734,\":retrieved-at\":\"2026-11-21T02:33:40Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":18,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=18&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p18.json\",\":sha256\":\"830ae405d5325accd3ad99ea11fc89d91ff58d38d394995a15feae57d6e339a5\",\":bytes\":557016,\":retrieved-at\":\"2026-11-21T02:33:48Z\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":time-period\":\"2000:2023\",\":page-number\":19,\":total-pages\":19,\":total-elements\":18072,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=19&pageSize=1000\",\":path\":\"raw/sdg-series/electricity-access-2000-2023.p19.json\",\":sha256\":\"1ce4dcd38641a58a1e7f43c6010ac77001f02af2a2c34f2d05c6930c402e73ef\",\":bytes\":40557,\":retrieved-at\":\"2026-11-21T02:33:54Z\"},{\":indicator\":\"7.2.1\",\":series\":\"EG_FEC_RNEW\",\":title\":\"Renewable energy share in total final energy consumption (%)\",\":time-period\":\"2000:2023\",\":page-number\":1,\":total-pages\":7,\":total-elements\":6504,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=1&pageSize=1000\",\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json\",\":sha256\":\"f0fd5a383b57210ba118ab4f28230b289d7d9104a65ea1e51fa397f442ed7af5\",\":bytes\":557440,\":retrieved-at\":\"2026-11-21T02:31:01Z\"},{\":indicator\":\"7.2.1\",\":series\":\"EG_FEC_RNEW\",\":title\":\"Renewable energy share in total final energy consumption (%)\",\":time-period\":\"2000:2023\",\":page-number\":2,\":total-pages\":7,\":total-elements\":6504,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=2&pageSize=1000\",\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json\",\":sha256\":\"83315d90373d070c6107644e91a717598f2d423804bc78a279d1472ca4d7f279\",\":bytes\":568170,\":retrieved-at\":\"2026-11-21T02:34:02Z\"},{\":indicator\":\"7.2.1\",\":series\":\"EG_FEC_RNEW\",\":title\":\"Renewable energy share in total final energy consumption (%)\",\":time-period\":\"2000:2023\",\":page-number\":3,\":total-pages\":7,\":total-elements\":6504,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=3&pageSize=1000\",\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json\",\":sha256\":\"64cab352ecd8ba4c1a76e2ec02613cb12dcf4aa6160ec91f6980999ccc0669ce\",\":bytes\":554446,\":retrieved-at\":\"2026-11-21T02:34:10Z\"},{\":indicator\":\"7.2.1\",\":series\":\"EG_FEC_RNEW\",\":title\":\"Renewable energy share in total final energy consumption (%)\",\":time-period\":\"2000:2023\",\":page-number\":4,\":total-pages\":7,\":total-elements\":6504,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=4&pageSize=1000\",\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json\",\":sha256\":\"0ba488b4bac0997c1de1ba2fc2ebd625f62f0728ae2101c48fb0febab3739158\",\":bytes\":561596,\":retrieved-at\":\"2026-11-21T02:34:18Z\"},{\":indicator\":\"7.2.1\",\":series\":\"EG_FEC_RNEW\",\":title\":\"Renewable energy share in total final energy consumption (%)\",\":time-period\":\"2000:2023\",\":page-number\":5,\":total-pages\":7,\":total-elements\":6504,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=5&pageSize=1000\",\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json\",\":sha256\":\"5a14d90b1b13b1c24cf0d268976ebce24314219b4300e7e7453fe676ff53c792\",\":bytes\":563338,\":retrieved-at\":\"2026-11-21T02:34:26Z\"},{\":indicator\":\"7.2.1\",\":series\":\"EG_FEC_RNEW\",\":title\":\"Renewable energy share in total final energy consumption (%)\",\":time-period\":\"2000:2023\",\":page-number\":6,\":total-pages\":7,\":total-elements\":6504,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=6&pageSize=1000\",\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json\",\":sha256\":\"4451264ffaf37b8aa6d1564c4d270ad129dbc3d2d099ba031dad224eb6d29302\",\":bytes\":563321,\":retrieved-at\":\"2026-11-21T02:34:33Z\"},{\":indicator\":\"7.2.1\",\":series\":\"EG_FEC_RNEW\",\":title\":\"Renewable energy share in total final energy consumption (%)\",\":time-period\":\"2000:2023\",\":page-number\":7,\":total-pages\":7,\":total-elements\":6504,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=7&pageSize=1000\",\":path\":\"raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json\",\":sha256\":\"20ca27c0c3f4d0dd1c731e834b34763e0b7b1b2363bf2d5d7834db3a82c393d9\",\":bytes\":285323,\":retrieved-at\":\"2026-11-21T02:34:39Z\"}]",
      "snapshots": "[{\":reference\":\"UN M49 Standard country or area codes for statistical use\",\":path\":\"raw/m49/2026-11-21/overview-en.html\",\":sha256\":\"b9048114f6e7f2abda83bf03d4263c9d7cd1bd7230e3d0461025ee7839a7a1fb\",\":bytes\":1721575,\":url\":\"https://unstats.un.org/unsd/methodology/m49/overview/\",\":retrieved-at\":\"2026-11-21T02:46:32Z\",\":derived-path\":\"derived/2026-11-21/m49-iso3.edn\"},{\":indicator\":\"7.1.1\",\":series\":\"EG_ACS_ELEC\",\":title\":\"Proportion of population with access to electricity (%)\",\":observation-year\":2022,\":page-number\":1,\":total-pages\":1,\":total-elements\":753,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2022&page=1&pageSize=1000\",\":path\":\"raw/sdg/2026-11-21/electricity-access-2022.p1.json\",\":sha256\":\"f35489cee6945c6963592ae04c06210cdb2ed1db02dca3e1a7ae8b2be7210115\",\":bytes\":418410,\":retrieved-at\":\"2026-11-21T02:47:03Z\",\":projection-filter\":{\":Location\":\"ALLAREA\",\":Reporting-Type\":\"G\"}},{\":indicator\":\"7.2.1\",\":series\":\"EG_FEC_RNEW\",\":title\":\"Renewable energy share in total final energy consumption (%)\",\":observation-year\":2022,\":page-number\":1,\":total-pages\":1,\":total-elements\":271,\":url\":\"https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2022&page=1&pageSize=1000\",\":path\":\"raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json\",\":sha256\":\"348e4be79c41b1759d40d031344331614a6208517d4a2df28fc50a39cb29874d\",\":bytes\":152651,\":retrieved-at\":\"2026-11-21T02:47:10Z\",\":projection-filter\":{\":Reporting-Type\":\"G\"}}]"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:sources[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:sources[0]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "observationYear": 2022,
      "path": "raw/sdg/electricity-access-2022.json",
      "sha256": "da652f422202a5674cf7e65c5733fcb46e82f65fb4dfa2c320a0a11b3042b881",
      "projectionFilter": "{\":Location\":\"ALLAREA\",\":Reporting-Type\":\"G\"}",
      "reference": "",
      "url": "",
      "derivedPath": ""
    }
  },
  {
    "objectApiName": "RawSourceCatalogSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:sources[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:sources[1]",
      "indicator": "7.2.1",
      "series": "EG_FEC_RNEW",
      "observationYear": 2022,
      "path": "raw/sdg/renewable-final-energy-share-2022.json",
      "sha256": "f387ef0ecba7c14e7a84ae3c28a15289ea289489d6138e886a71e1744d3ac325",
      "projectionFilter": "{\":Reporting-Type\":\"G\"}",
      "reference": "",
      "url": "",
      "derivedPath": ""
    }
  },
  {
    "objectApiName": "RawSourceCatalogSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:sources[2]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:sources[2]",
      "indicator": "",
      "series": "",
      "observationYear": 0,
      "path": "raw/m49/overview-en.html",
      "sha256": "748f6ff7380c8a50ea9448f068b79e3a1ee31be63207249e8cc89bf1eb969d11",
      "projectionFilter": "",
      "reference": "UN M49 Standard country or area codes for statistical use",
      "url": "https://unstats.un.org/unsd/methodology/m49/overview/",
      "derivedPath": "derived/m49-iso3.edn"
    }
  },
  {
    "objectApiName": "RawSourceCatalogConsumersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:consumers[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:consumers[0]",
      "consumerId": ":consumer/energy-projection",
      "repository": "cloud-itonami/app-itonami-global-energy-datoms",
      "revision": "f964d66759863f5cf6fa94a414f4a6d5e9f90901",
      "observedAt": "2026-12-03",
      "reads": "no-arg default of pinned consumer selects 2026-11-21; production invocation unverified",
      "note": "Downstream pointer (ZB18-R3-BR01; App QA #620). Revision is the consumer main HEAD observed on 2026-12-03; advancing it is the owner's decision. Dataset switch is the owner's decision; no switch here. Keep the qualified post-move repo name."
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[0]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 1,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=1&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p1.json",
      "sha256": "640202d023441c194d32420f1cc184fb22fa976de249142c8d2ffcdc727be607",
      "bytes": 555662,
      "retrievedAt": "2026-11-21T02:30:52Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[1]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 2,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=2&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p2.json",
      "sha256": "1408d0c25a0a495624a2ef9b219b13107d7b2f99a112396c56e270bc35b68508",
      "bytes": 552401,
      "retrievedAt": "2026-11-21T02:31:21Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[2]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[2]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 3,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=3&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p3.json",
      "sha256": "64a56d9c93f694890ea6d58edec4e681d23ed7585dd8a89be088be9dee9d41f4",
      "bytes": 554782,
      "retrievedAt": "2026-11-21T02:31:35Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[3]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[3]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 4,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=4&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p4.json",
      "sha256": "3392113957901ebdb4004b731e5824ed6bb9147b259b05cdd076dcf99bb19434",
      "bytes": 558521,
      "retrievedAt": "2026-11-21T02:31:44Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[4]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[4]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 5,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=5&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p5.json",
      "sha256": "342594c36772ca2512df3c23058209b6686d68efad55cad3598e3b430835b59b",
      "bytes": 559912,
      "retrievedAt": "2026-11-21T02:31:53Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[5]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[5]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 6,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=6&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p6.json",
      "sha256": "4745b40269d3708298f943ffc00609cdaa90fe135bd0f5142dfeb2cab8409e8f",
      "bytes": 553200,
      "retrievedAt": "2026-11-21T02:32:03Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[6]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[6]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 7,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=7&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p7.json",
      "sha256": "198b80ecc0bb4aa71171592b87ad04a0d004a51bd50232ccf776bb742a5ff565",
      "bytes": 552294,
      "retrievedAt": "2026-11-21T02:32:13Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[7]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[7]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 8,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=8&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p8.json",
      "sha256": "1f968474df5db79f2972b97f549bd7bcbcd0af8f1860782947763665af4c7911",
      "bytes": 552015,
      "retrievedAt": "2026-11-21T02:32:23Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[8]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[8]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 9,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=9&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p9.json",
      "sha256": "2c1aec9433385ebd5dffc4058a250dc84b894a35c1b403f06799780b993fc492",
      "bytes": 557667,
      "retrievedAt": "2026-11-21T02:32:32Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[9]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[9]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 10,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=10&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p10.json",
      "sha256": "cd034aed747f8d14e85d703b0f1efc4f810750997bb439b7c83fb702487ded66",
      "bytes": 552409,
      "retrievedAt": "2026-11-21T02:32:40Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[10]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[10]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 11,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=11&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p11.json",
      "sha256": "75882189e92019337d195959a7714cdb4bda863f0c0cb08e71b93d720dbb8453",
      "bytes": 553344,
      "retrievedAt": "2026-11-21T02:32:49Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[11]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[11]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 12,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=12&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p12.json",
      "sha256": "3317c9e19b1834dda1bab0522b5dc7bd915dc76f723a8394a078cde87be7d5ad",
      "bytes": 558053,
      "retrievedAt": "2026-11-21T02:32:57Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[12]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[12]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 13,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=13&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p13.json",
      "sha256": "213a3508f2ac3be43053aedcd47ced10c9de961cca55d19317563eb6bc013190",
      "bytes": 552932,
      "retrievedAt": "2026-11-21T02:33:05Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[13]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[13]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 14,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=14&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p14.json",
      "sha256": "a6f943d18508cdc9ee60d35d7a380d0750ff93e6613447566d390fc4c6fac97d",
      "bytes": 558544,
      "retrievedAt": "2026-11-21T02:33:14Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[14]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[14]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 15,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=15&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p15.json",
      "sha256": "174e0b14299bf8a6e84aa3b798dacd6563040e5c3f77dc36a92cc66fa47a0a82",
      "bytes": 556939,
      "retrievedAt": "2026-11-21T02:33:22Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[15]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[15]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 16,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=16&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p16.json",
      "sha256": "fb7e95e44be044248140a1747f9840a62c54c5d7f26e97124fc5fc75f2989bd0",
      "bytes": 554717,
      "retrievedAt": "2026-11-21T02:33:32Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[16]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[16]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 17,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=17&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p17.json",
      "sha256": "8d308cd66a899099d0ac5bef4bd93a5800925f818747f2bb010f5e8f2ff951c8",
      "bytes": 556734,
      "retrievedAt": "2026-11-21T02:33:40Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[17]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[17]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 18,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=18&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p18.json",
      "sha256": "830ae405d5325accd3ad99ea11fc89d91ff58d38d394995a15feae57d6e339a5",
      "bytes": 557016,
      "retrievedAt": "2026-11-21T02:33:48Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[18]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[18]",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "timePeriod": "2000:2023",
      "pageNumber": 19,
      "totalPages": 19,
      "totalElements": 18072,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=19&pageSize=1000",
      "path": "raw/sdg-series/electricity-access-2000-2023.p19.json",
      "sha256": "1ce4dcd38641a58a1e7f43c6010ac77001f02af2a2c34f2d05c6930c402e73ef",
      "bytes": 40557,
      "retrievedAt": "2026-11-21T02:33:54Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[19]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[19]",
      "indicator": "7.2.1",
      "series": "EG_FEC_RNEW",
      "timePeriod": "2000:2023",
      "pageNumber": 1,
      "totalPages": 7,
      "totalElements": 6504,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=1&pageSize=1000",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p1.json",
      "sha256": "f0fd5a383b57210ba118ab4f28230b289d7d9104a65ea1e51fa397f442ed7af5",
      "bytes": 557440,
      "retrievedAt": "2026-11-21T02:31:01Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[20]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[20]",
      "indicator": "7.2.1",
      "series": "EG_FEC_RNEW",
      "timePeriod": "2000:2023",
      "pageNumber": 2,
      "totalPages": 7,
      "totalElements": 6504,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=2&pageSize=1000",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p2.json",
      "sha256": "83315d90373d070c6107644e91a717598f2d423804bc78a279d1472ca4d7f279",
      "bytes": 568170,
      "retrievedAt": "2026-11-21T02:34:02Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[21]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[21]",
      "indicator": "7.2.1",
      "series": "EG_FEC_RNEW",
      "timePeriod": "2000:2023",
      "pageNumber": 3,
      "totalPages": 7,
      "totalElements": 6504,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=3&pageSize=1000",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p3.json",
      "sha256": "64cab352ecd8ba4c1a76e2ec02613cb12dcf4aa6160ec91f6980999ccc0669ce",
      "bytes": 554446,
      "retrievedAt": "2026-11-21T02:34:10Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[22]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[22]",
      "indicator": "7.2.1",
      "series": "EG_FEC_RNEW",
      "timePeriod": "2000:2023",
      "pageNumber": 4,
      "totalPages": 7,
      "totalElements": 6504,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=4&pageSize=1000",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p4.json",
      "sha256": "0ba488b4bac0997c1de1ba2fc2ebd625f62f0728ae2101c48fb0febab3739158",
      "bytes": 561596,
      "retrievedAt": "2026-11-21T02:34:18Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[23]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[23]",
      "indicator": "7.2.1",
      "series": "EG_FEC_RNEW",
      "timePeriod": "2000:2023",
      "pageNumber": 5,
      "totalPages": 7,
      "totalElements": 6504,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=5&pageSize=1000",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p5.json",
      "sha256": "5a14d90b1b13b1c24cf0d268976ebce24314219b4300e7e7453fe676ff53c792",
      "bytes": 563338,
      "retrievedAt": "2026-11-21T02:34:26Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[24]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[24]",
      "indicator": "7.2.1",
      "series": "EG_FEC_RNEW",
      "timePeriod": "2000:2023",
      "pageNumber": 6,
      "totalPages": 7,
      "totalElements": 6504,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=6&pageSize=1000",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p6.json",
      "sha256": "4451264ffaf37b8aa6d1564c4d270ad129dbc3d2d099ba031dad224eb6d29302",
      "bytes": 563321,
      "retrievedAt": "2026-11-21T02:34:33Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSeriesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[25]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:series[25]",
      "indicator": "7.2.1",
      "series": "EG_FEC_RNEW",
      "timePeriod": "2000:2023",
      "pageNumber": 7,
      "totalPages": 7,
      "totalElements": 6504,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=7&pageSize=1000",
      "path": "raw/sdg-series/renewable-final-energy-share-2000-2023.p7.json",
      "sha256": "20ca27c0c3f4d0dd1c731e834b34763e0b7b1b2363bf2d5d7834db3a82c393d9",
      "bytes": 285323,
      "retrievedAt": "2026-11-21T02:34:39Z"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSnapshotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:snapshots[0]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:snapshots[0]",
      "reference": "UN M49 Standard country or area codes for statistical use",
      "path": "raw/m49/2026-11-21/overview-en.html",
      "sha256": "b9048114f6e7f2abda83bf03d4263c9d7cd1bd7230e3d0461025ee7839a7a1fb",
      "bytes": 1721575,
      "url": "https://unstats.un.org/unsd/methodology/m49/overview/",
      "retrievedAt": "2026-11-21T02:46:32Z",
      "derivedPath": "derived/2026-11-21/m49-iso3.edn",
      "indicator": "",
      "series": "",
      "observationYear": 0,
      "pageNumber": 0,
      "totalPages": 0,
      "totalElements": 0,
      "projectionFilter": ""
    }
  },
  {
    "objectApiName": "RawSourceCatalogSnapshotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:snapshots[1]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:snapshots[1]",
      "reference": "",
      "path": "raw/sdg/2026-11-21/electricity-access-2022.p1.json",
      "sha256": "f35489cee6945c6963592ae04c06210cdb2ed1db02dca3e1a7ae8b2be7210115",
      "bytes": 418410,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2022&page=1&pageSize=1000",
      "retrievedAt": "2026-11-21T02:47:03Z",
      "derivedPath": "",
      "indicator": "7.1.1",
      "series": "EG_ACS_ELEC",
      "observationYear": 2022,
      "pageNumber": 1,
      "totalPages": 1,
      "totalElements": 753,
      "projectionFilter": "{\":Location\":\"ALLAREA\",\":Reporting-Type\":\"G\"}"
    }
  },
  {
    "objectApiName": "RawSourceCatalogSnapshotsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:snapshots[2]",
      "artifactId": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn",
      "title": "cloud-itonami/app-itonami-org.un.unstats::raw/source-catalog.edn#:snapshots[2]",
      "reference": "",
      "path": "raw/sdg/2026-11-21/renewable-final-energy-share-2022.p1.json",
      "sha256": "348e4be79c41b1759d40d031344331614a6208517d4a2df28fc50a39cb29874d",
      "bytes": 152651,
      "url": "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2022&page=1&pageSize=1000",
      "retrievedAt": "2026-11-21T02:47:10Z",
      "derivedPath": "",
      "indicator": "7.2.1",
      "series": "EG_FEC_RNEW",
      "observationYear": 2022,
      "pageNumber": 1,
      "totalPages": 1,
      "totalElements": 271,
      "projectionFilter": "{\":Reporting-Type\":\"G\"}"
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
          "ns": "catalog",
          "name": "id"
        },
        "org.un.unstats"
      ],
      [
        {
          "$edn": "kw",
          "ns": "catalog",
          "name": "source-domain"
        },
        "unstats.un.org"
      ],
      [
        {
          "$edn": "kw",
          "ns": "catalog",
          "name": "retrieved-at"
        },
        "2026-07-10"
      ],
      [
        {
          "$edn": "kw",
          "name": "sources"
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
                    "name": "indicator"
                  },
                  "7.1.1"
                ],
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
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "observation-year"
                  },
                  2022
                ],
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
                    "name": "sha256"
                  },
                  "da652f422202a5674cf7e65c5733fcb46e82f65fb4dfa2c320a0a11b3042b881"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "projection-filter"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "Location"
                        },
                        "ALLAREA"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "Reporting-Type"
                        },
                        "G"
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
                    "name": "indicator"
                  },
                  "7.2.1"
                ],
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
                    "name": "title"
                  },
                  "Renewable energy share in total final energy consumption (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "observation-year"
                  },
                  2022
                ],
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
                    "name": "sha256"
                  },
                  "f387ef0ecba7c14e7a84ae3c28a15289ea289489d6138e886a71e1744d3ac325"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "projection-filter"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "Reporting-Type"
                        },
                        "G"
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
                    "name": "reference"
                  },
                  "UN M49 Standard country or area codes for statistical use"
                ],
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
                    "name": "sha256"
                  },
                  "748f6ff7380c8a50ea9448f068b79e3a1ee31be63207249e8cc89bf1eb969d11"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/unsd/methodology/m49/overview/"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "derived-path"
                  },
                  "derived/m49-iso3.edn"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "projection-note"
        },
        "原典が提供する M49 と国名を保持する。ISO3への変換は独立した標準参照データで行い、名称照合だけで推定しない。"
      ],
      [
        {
          "$edn": "kw",
          "name": "consumers"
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
                    "ns": "consumer",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "energy-projection"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "repository"
                  },
                  "cloud-itonami/app-itonami-global-energy-datoms"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "revision"
                  },
                  "f964d66759863f5cf6fa94a414f4a6d5e9f90901"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "observed-at"
                  },
                  "2026-12-03"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reads"
                  },
                  "no-arg default of pinned consumer selects 2026-11-21; production invocation unverified"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "Downstream pointer (ZB18-R3-BR01; App QA #620). Revision is the consumer main HEAD observed on 2026-12-03; advancing it is the owner's decision. Dataset switch is the owner's decision; no switch here. Keep the qualified post-move repo name."
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "series"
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
                    "name": "indicator"
                  },
                  "7.1.1"
                ],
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
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=1&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "640202d023441c194d32420f1cc184fb22fa976de249142c8d2ffcdc727be607"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:30:52Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  2
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=2&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "1408d0c25a0a495624a2ef9b219b13107d7b2f99a112396c56e270bc35b68508"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:31:21Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  3
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=3&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "64a56d9c93f694890ea6d58edec4e681d23ed7585dd8a89be088be9dee9d41f4"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:31:35Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  4
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=4&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "3392113957901ebdb4004b731e5824ed6bb9147b259b05cdd076dcf99bb19434"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:31:44Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  5
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=5&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "342594c36772ca2512df3c23058209b6686d68efad55cad3598e3b430835b59b"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:31:53Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  6
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=6&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "4745b40269d3708298f943ffc00609cdaa90fe135bd0f5142dfeb2cab8409e8f"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:32:03Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  7
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=7&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "198b80ecc0bb4aa71171592b87ad04a0d004a51bd50232ccf776bb742a5ff565"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:32:13Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  8
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=8&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "1f968474df5db79f2972b97f549bd7bcbcd0af8f1860782947763665af4c7911"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:32:23Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  9
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=9&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "2c1aec9433385ebd5dffc4058a250dc84b894a35c1b403f06799780b993fc492"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:32:32Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  10
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=10&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "cd034aed747f8d14e85d703b0f1efc4f810750997bb439b7c83fb702487ded66"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:32:40Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  11
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=11&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "75882189e92019337d195959a7714cdb4bda863f0c0cb08e71b93d720dbb8453"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:32:49Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  12
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=12&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "3317c9e19b1834dda1bab0522b5dc7bd915dc76f723a8394a078cde87be7d5ad"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:32:57Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  13
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=13&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "213a3508f2ac3be43053aedcd47ced10c9de961cca55d19317563eb6bc013190"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:33:05Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  14
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=14&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "a6f943d18508cdc9ee60d35d7a380d0750ff93e6613447566d390fc4c6fac97d"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:33:14Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  15
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=15&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "174e0b14299bf8a6e84aa3b798dacd6563040e5c3f77dc36a92cc66fa47a0a82"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:33:22Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  16
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=16&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "fb7e95e44be044248140a1747f9840a62c54c5d7f26e97124fc5fc75f2989bd0"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:33:32Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  17
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=17&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "8d308cd66a899099d0ac5bef4bd93a5800925f818747f2bb010f5e8f2ff951c8"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:33:40Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  18
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=18&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "830ae405d5325accd3ad99ea11fc89d91ff58d38d394995a15feae57d6e339a5"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:33:48Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  19
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  18072
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=19&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "1ce4dcd38641a58a1e7f43c6010ac77001f02af2a2c34f2d05c6930c402e73ef"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:33:54Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_FEC_RNEW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Renewable energy share in total final energy consumption (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  7
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=1&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "f0fd5a383b57210ba118ab4f28230b289d7d9104a65ea1e51fa397f442ed7af5"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:31:01Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_FEC_RNEW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Renewable energy share in total final energy consumption (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  2
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  7
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=2&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "83315d90373d070c6107644e91a717598f2d423804bc78a279d1472ca4d7f279"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:34:02Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_FEC_RNEW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Renewable energy share in total final energy consumption (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  3
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  7
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=3&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "64cab352ecd8ba4c1a76e2ec02613cb12dcf4aa6160ec91f6980999ccc0669ce"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:34:10Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_FEC_RNEW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Renewable energy share in total final energy consumption (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  4
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  7
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=4&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "0ba488b4bac0997c1de1ba2fc2ebd625f62f0728ae2101c48fb0febab3739158"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:34:18Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_FEC_RNEW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Renewable energy share in total final energy consumption (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  5
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  7
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=5&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "5a14d90b1b13b1c24cf0d268976ebce24314219b4300e7e7453fe676ff53c792"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:34:26Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_FEC_RNEW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Renewable energy share in total final energy consumption (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  6
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  7
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=6&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "4451264ffaf37b8aa6d1564c4d270ad129dbc3d2d099ba031dad224eb6d29302"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:34:33Z"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_FEC_RNEW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Renewable energy share in total final energy consumption (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "time-period"
                  },
                  "2000:2023"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  7
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  7
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  6504
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2000&timePeriod=2001&timePeriod=2002&timePeriod=2003&timePeriod=2004&timePeriod=2005&timePeriod=2006&timePeriod=2007&timePeriod=2008&timePeriod=2009&timePeriod=2010&timePeriod=2011&timePeriod=2012&timePeriod=2013&timePeriod=2014&timePeriod=2015&timePeriod=2016&timePeriod=2017&timePeriod=2018&timePeriod=2019&timePeriod=2020&timePeriod=2021&timePeriod=2022&timePeriod=2023&page=7&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "20ca27c0c3f4d0dd1c731e834b34763e0b7b1b2363bf2d5d7834db3a82c393d9"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:34:39Z"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "snapshots"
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
                    "name": "reference"
                  },
                  "UN M49 Standard country or area codes for statistical use"
                ],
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
                    "name": "sha256"
                  },
                  "b9048114f6e7f2abda83bf03d4263c9d7cd1bd7230e3d0461025ee7839a7a1fb"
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
                    "name": "url"
                  },
                  "https://unstats.un.org/unsd/methodology/m49/overview/"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:46:32Z"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "derived-path"
                  },
                  "derived/2026-11-21/m49-iso3.edn"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "series"
                  },
                  "EG_ACS_ELEC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Proportion of population with access to electricity (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "observation-year"
                  },
                  2022
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  753
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_ACS_ELEC&timePeriod=2022&page=1&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "f35489cee6945c6963592ae04c06210cdb2ed1db02dca3e1a7ae8b2be7210115"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:47:03Z"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "projection-filter"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "Location"
                        },
                        "ALLAREA"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "Reporting-Type"
                        },
                        "G"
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
                    "name": "indicator"
                  },
                  "7.2.1"
                ],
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
                    "name": "title"
                  },
                  "Renewable energy share in total final energy consumption (%)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "observation-year"
                  },
                  2022
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "page-number"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-pages"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "total-elements"
                  },
                  271
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "url"
                  },
                  "https://unstats.un.org/sdgapi/v1/sdg/Series/Data?seriesCode=EG_FEC_RNEW&timePeriod=2022&page=1&pageSize=1000"
                ],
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
                    "name": "sha256"
                  },
                  "348e4be79c41b1759d40d031344331614a6208517d4a2df28fc50a39cb29874d"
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
                    "name": "retrieved-at"
                  },
                  "2026-11-21T02:47:10Z"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "projection-filter"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "Reporting-Type"
                        },
                        "G"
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
] as const;
