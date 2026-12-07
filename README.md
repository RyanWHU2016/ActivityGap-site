# ActivityGap presentation website

Live website: **https://ziruihan.github.io/ActivityGap-site/**

This public presentation edition uses Fengze's existing ActivityGap website, including its
layout, navigation, figures, aggregate results and full interactive county atlas. The initial website source revision is
`9a9a7cb51bbb755ffc84fd06945bf0fbf274baf1`. Research code and history, source data, processed
tables remain outside this repository. The user has authorized public release of the county predictions in the atlas.

`atlas.html` is the complete `results-site-atlas.html` release attachment prepared for Fengze's website,
copied byte for byte (SHA-256 `399c1b79989e134d3e8213076a52f6670e6a5cece9c387cf493a6a9984432e10`).
It contains the interactive maps and embedded county predictions. `publication.json` records its checksum,
the source revision and export time. Results remain draft
research findings from an unpublished snapshot; publishing the website does not finalize them.

## Updates

Pushing to this repository's `main` branch automatically validates and deploys the website via
`.github/workflows/pages.yml`. GitHub Pages may take a few minutes to reflect a successful deployment.
The project also has a proposed private-to-public sync workflow, pending the team's shared-file review.
Once enabled, update the website in the private project's `d/results-site` branch; its reviewed export
updates this repository. Direct edits to exported HTML and figures may be replaced by a later sync.

The exporter synchronizes website files, not model computation. After new analysis, update the website's
tables, text and figures before publishing. No private-repository credential is stored in this repository.

To check a local copy:

```sh
python3 scripts/build_pages.py --output _site
python3 -m http.server 8000 --directory _site
```

Website design and research: Fengze, Zirui, Yu, Leafred and the ActivityGap team.
