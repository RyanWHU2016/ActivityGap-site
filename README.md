# ActivityGap presentation website

Live website: **https://ziruihan.github.io/ActivityGap-site/**

This public presentation edition uses Fengze's existing ActivityGap website, including its
layout, navigation, figures and aggregate results. The initial website source revision is
`9a9a7cb51bbb755ffc84fd06945bf0fbf274baf1`. Research code and history, source data, processed
tables and individual county predictions remain outside this repository.

`atlas.html` is an explanatory placeholder. It does not contain the interactive county predictions.
`publication.json` records which source revision was exported and when. Results remain draft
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
