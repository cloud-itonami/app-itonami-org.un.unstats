# Yataverse storage receipts

Each file here is the unmodified output of `yataverse put <file>` for one committed file under `raw/` or `derived/`,
written on 2026-11-21 (AWAI-3665) with the `kotoba-lang/yataverse` CLI at `f3771ee`, against
`https://yataverse.com`. The file name is the path of the source file with `/` written as `--`.

- `cid` is the same identifier as the row for that path in `../cid-manifest.edn`.
- `receipt` is the signed storage receipt returned by the service. Keep these files: reading a receipt
  back by its `receiptCid` was not possible on 2026-11-21 (HTTP 504, observed in AWAI-3623).
- A receipt records that the service accepted the block at `acceptedAt`. It is not a guarantee of
  retention: every receipt here has `retentionUntil` 0, `state` 1 and `storeClass` 1. The git history
  of this repository stays the durable copy of these files.

Check an old receipt against the bytes it was issued for. Receipts below pair
with the files as committed at the fixed commit `c5ac4064457a45260ae17146f80a95e121648bff`
(PR base, before the wording fixes), not with current working files:

    git show c5ac4064457a45260ae17146f80a95e121648bff:raw/source-catalog.edn | shasum -a 256
    # == 904710a8e794f3b1c2b88680ce48ef1d5cef37b5109507f193d28016fc7a8fa6 (manifest row + receipt digest)

Do NOT verify old receipts against current working files: README, DIFF.edn and
the catalog wording changed afterwards (Legal #246/e10536, App QA #620) without
re-fetching bytes. Current bytes are recorded beside the fetched-bytes history
in `../byte-corrections.edn`; corrected bytes are not mapped to old CIDs and
were not re-uploaded (fetches only the service's public keys):

    yataverse verify-receipt storage/yataverse-receipts/raw--source-catalog.edn.json \
      --file <bytes-at-c5ac406> --kind block

Check that a block is still served and hashes to its CID:

    yataverse verify <cid>

On 2026-11-21 all 36 blocks were read back with `yataverse get` and were byte-identical to the
committed files, and every receipt passed `verify-receipt --file`.
