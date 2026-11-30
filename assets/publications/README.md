# Publication figures

Upload one figure per file. PDF, PNG, JPG, and WebP are supported. For a PDF, the first page is used as the thumbnail, so crop the page to the figure before uploading.

In the matching entry in [data/publications.json](../../data/publications.json), set `image` to the uploaded file path and describe the figure in `imageAlt`.

```json
"image": "assets/publications/my-paper.pdf",
"imageAlt": "Overview of the framework"
```

If you have a separate image thumbnail, set `image` to the thumbnail and `imageSource` to the full-size PDF. VCR uses this option. Its files are from Figure 2 by Yuxuan Weng, Wenhan Luo, and Qijia Shao, under CC BY 4.0. [Original figure](https://arxiv.org/html/2605.18837v1#S2.F2)
