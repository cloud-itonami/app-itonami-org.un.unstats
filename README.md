# org.un.unstats

`unstats.un.org` の UN SDG API から取得した、世界のSDG 7エネルギー指標 snapshot を保全する DataLad dataset です。地域識別子は国連 M49 (`geoAreaCode`) を原典どおり保存します。統合 datom は `cloud-itonami/app-itonami-global-energy-datoms` が生成します。

この dataset は、電力アクセス（SDG 7.1.1）と最終消費に占める再生可能エネルギー比率（SDG 7.2.1）を保持します。都市部・農村部の内訳を含む7.1.1について、統合層は国全体を表す `ALLAREA` のみを投影します。

## 2000–2023 snapshot（`:series`）

`raw/sdg-series/` に2系列の2000–2023年 snapshot を原典の応答のまま保全します。取得 endpoint は UN SDG API v1 の `GET https://unstats.un.org/sdgapi/v1/sdg/Series/Data`（応答は `ApiObservationPage` 形式で `totalElements` / `totalPages` / `pageNumber` / `size` / `data` を含み、既存 snapshot と同形）です。`seriesCode` と年一覧（`timePeriod` を2000から2023まで繰り返し指定）、`page`、`pageSize=1000` で取得しました。`timePeriodStart` / `timePeriodEnd` による範囲指定は server 側で end が無視されるため使っていません。

* `EG_ACS_ELEC`（7.1.1、電力アクセス）: 19ページ、18072件、年別753件×24年、地域251
* `EG_FEC_RNEW`（7.2.1、再生可能エネルギー比率）: 7ページ、6504件、年別271件×24年、地域271

取得前の検証として2022年単年を同条件で要求し、件数が既存ファイルと一致することを確認しました（`EG_ACS_ELEC` 753件、`EG_FEC_RNEW` 271件、改訂なし）。要求 URL・sha256・バイト数・取得時刻（UTC）は `raw/source-catalog.edn` の `:series` に記録しています。検証は `nbb bin/verify-source-catalog.cljk`（file 読みのみ、network なし）で行います。

## 2026-11-21 snapshot（`:snapshots`）

2026-11-21 の drift 報告で M49 overview page が pinned hash と一致しなくなったため、同ページと2系列の2022年応答を新しい dated set として保全します。既存ファイルは一切上書きしません。pinned 2026-07-10 set はそのまま残し、新 set へ移るかは owner が決めます（切替は行いません）。固定 consumer（`cloud-itonami/app-itonami-global-energy-datoms@f964d667`）は引数なし既定で `2026-11-21` を選択しますが、実際の稼働引数は未確認です。

* `raw/m49/2026-11-21/overview-en.html`: catalogued `:url` の再取得（1 request、redirect なし）。新 sha256 は `:snapshots` に記録。旧ページとの差分は表記の1列のみで、M49 `520` の国名が `Nauru` → `Naoero` に変わっています（各言語の翻訳表も同変更）。
* `raw/sdg/2026-11-21/`: 2系列の2022年を `pageSize=1000` で再取得。各1ページ（`EG_ACS_ELEC` 753件、`EG_FEC_RNEW` 271件、件数は旧 snapshot と一致）。値の改訂はありません。旧 snapshot との差分は `520` の `geoAreaName` のみで、応答 metadata の `dimensions` に `Reporting Type` の `Regional` code が増えています。
* `derived/2026-11-21/m49-iso3.edn`: `kbb bin/build-m49-crosswalk.cljk <input-html> <output-edn> <retrieved-at>` で新ページから再生成（引数なしの既定動作は従来どおり `derived/m49-iso3.edn` を再現します）。248件で、旧 crosswalk との差分は `520` の国名のみです。手編集はしていません。
* `derived/2026-11-21/DIFF.edn`: 旧 set と新 set の測定差分（crosswalk の件数・新旧いずれかのみに存在する M49 code・ISO3 差分・国名差分、系列ごとの新旧件数と値が異なる area code 数）。
* 検証: `nbb bin/verify-source-catalog.cljk` は `:snapshots` 行の sha256・バイト数、dated directory 配下の未登録 file の有無、snapshot page の `pageNumber` / `totalElements` / 件数も確認します。

## M49 crosswalk pin（AWAI-3805）

`derived/m49-iso3.edn`（取得日 2026-07-10、248件、単一行）の件数と、dated copy `derived/2026-11-21/m49-iso3.edn`（取得日 2026-11-21、248件）との M49 code 集合・ISO3 対応の一致を `nbb bin/verify-m49-crosswalk-pin.cljk` で固定します（file 読みのみ、network なし）。M49 改訂で mapping が変わるとこの検証が落ちるのが仕様で、crosswalk の更新は既存 file の上書きではなく新しい dated set の追加で行います。byte 比較は参考表示です（最低でも `:retrieved-at` が異なるため一致しない）。国名差分（`520` Nauru → Naoero）は `derived/2026-11-21/DIFF.edn` に記録済みで、この検証は落としません。出どころはどちらも `https://unstats.un.org/unsd/methodology/m49/overview/`（取得日は各 file の `:crosswalk/retrieved-at` を正とします）。

この repo で作った部分（`bin/verify-m49-crosswalk-pin.cljk`）の license は権利者の決定待ち。`raw/`・`derived/` の原典 data は各出典の条件のまま。

## SDG gap list（AWAI-3806）

`derived/m49-iso3.edn` に ISO3 対応がないまま観測に現れる SDG 地域（M49 地域集計と `412` Kosovo）を `derived/sdg-aggregates-without-iso3.edn` に列挙します（42行、各行は M49 code・名称・出現 file と件数）。自作の一覧のみで、第三者の分類文は転載しません。地域集計に ISO3 を推測で付けることはしません。`nbb bin/verify-sdg-gap-list.cljk`（file 読みのみ、network なし）が `raw/sdg/`・`raw/sdg/2026-11-21/`・`raw/sdg-series/` の30観測 file と crosswalk から再計算し、不一致・未列挙・ISO3 を得た行があると落とします。残余が空（未列挙ゼロ）であることが pass 条件です。出どころは UN SDG API v1（`raw/source-catalog.edn` の `:series`・`:snapshots` に URL と取得日を記録）。AWAI-3805（M49 pin）に mapping の安定性を依存します。

この repo で作った部分（`bin/verify-sdg-gap-list.cljk`、`derived/sdg-aggregates-without-iso3.edn`）の license は権利者の決定待ち。`raw/`・`derived/` の原典 data は各出典の条件のまま。

## 負の対照 harness（ZB18-R3、AWAI-3618）

`nbb test/run.cljk`（repo root から、file 読みと local verifier 実行のみ、network なし）が既存 3 本の verifier に加え、hash drift 時の dated set + `DIFF.edn` 強制（NG02）、dated set 無断利用防止（NG03）、`derived/*.edn` への出典伝播（NG04、`bin/verify-attribution.cljk`）、国名入替検査（NG05）、下流ポインタ pin と正名（BR01、`raw/source-catalog.edn` の `:consumers`）、set-level pin 表明（DR01）、series 追加手順（SG01、`bin/verify-series-addition.cljk`）、license-pending 隔離（`bin/verify-license-isolation.cljk`）を検証します。fixture は `test/fixtures/` の synthetic data のみです。LICENSE は権利者決定（item #121）まで追加しません。

## Sources

Country/area and regional codes and names: UNSD M49 Standard Country or Area Codes for Statistical Use, https://unstats.un.org/unsd/methodology/m49/overview/ (retrieved 2026-07-10; retrieved again 2026-11-21). Indicator data: UN SDG Global Database (UNSD) via the SDG API v1, https://unstats.un.org/sdgapi (retrieved 2026-07-10 for the pinned 2022 snapshots; 2026-11-21 for the 2000–2023 series and the dated snapshots). Terms of use are unconfirmed; no permission is inferred. Alpha-3 codes are ISO 3166-1, maintained by ISO. Not endorsed by the United Nations. The designations used do not imply any opinion concerning the legal status of any country or area.
