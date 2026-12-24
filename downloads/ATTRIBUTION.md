# Dataset provenance and distribution

## Website examples · 官网示例

The five source datasets below are from the UCI Machine Learning Repository and licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) ([legal code and disclaimer](https://creativecommons.org/licenses/by/4.0/legalcode.en)). Follow the source links for the original records. The internal software terms do not restrict these data. No endorsement is implied. The website uses its own figures and workbench screenshots.

网页使用以下五份 UCI 数据，原始数据适用 CC BY 4.0。软件内部试用条款不限制原始数据的许可权利。图表和截图由项目组制作，不代表数据提供方认可本项目。转载数据时请保留署名、来源、许可及变更说明。

- R. A. Fisher (1936), measurements by Edgar Anderson. [Iris](https://doi.org/10.24432/C56C76). Selected rows and classification results from the adapted bezdekIris file described below. 选取部分记录展示分类、预测和诊断结果。
- R. Quinlan (1993). [Auto MPG](https://doi.org/10.24432/C5859H). Selected rows, regression predictions and intervals after the changes listed below. 选取部分记录展示回归预测和区间。
- T. Brooks, D. Pope and M. Marcolini (1989). [Airfoil Self-Noise](https://doi.org/10.24432/C5VW2C). NASA wind tunnel measurements. The plot includes 180 held-out sound levels paired with rounded predictions. 选取 180 个测试实测值，展示预测、误差和汇总。
- M. Buscema, S. Terzi and W. Tastle (2010). [Steel Plates Faults](https://doi.org/10.24432/C5J88N). Seven indicators converted to class labels. Confusion matrices and macro F1 summarize 486 test observations. 七个指示列转为类别标签，汇总 486 个测试样本。
- [Bias correction of numerical prediction model temperature forecast](https://doi.org/10.24432/C59K76) (2020). Korea Meteorological Administration LDAPS. See [Cho et al. (2020)](https://doi.org/10.1029/2019EA000740). Date split, aggregate errors on 742 next-day high forecasts in August 2017. 按时间划分，汇总次日最高温预报的误差。

## Internal package snapshots · 内部软件示例

The internal software package includes the following ten CSV snapshots. This website does not distribute those CSV files. The third-party data retain their original terms.

| Snapshot | Creators | Source and terms | Changes |
|---|---|---|---|
| iris | R. A. Fisher; measurements by Edgar Anderson | [Publisher](https://archive.ics.uci.edu/dataset/53/iris) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) | UCI bezdekIris measurements. TabCompass uses R-style column names and short species labels. |
| wine | Stefan Aeberhard; M. Forina | [Publisher](https://archive.ics.uci.edu/dataset/109/wine) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) | scikit-learn copy of Wine. Cultivar labels and headers renamed. |
| digits | E. Alpaydin, C. Kaynak | [Publisher](https://archive.ics.uci.edu/dataset/80/optical+recognition+of+handwritten+digits) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) | The 1,797-row test subset distributed by scikit-learn; renamed target. |
| uci_144 | Hans Hofmann | [Publisher](https://archive.ics.uci.edu/dataset/144/statlog+german+credit+data) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) | Standardized CSV serialization. |
| uci_165 | I-Cheng Yeh | [Publisher](https://archive.ics.uci.edu/dataset/165/concrete+compressive+strength) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) | Standardized CSV serialization. |
| uci_17 | William Wolberg; Olvi Mangasarian; Nick Street; W. Street | [Publisher](https://archive.ics.uci.edu/dataset/17/breast+cancer+wisconsin+diagnostic) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) | Identifier ID removed from predictors. |
| uci_291 | Thomas Brooks; D. Pope; Michael Marcolini | [Publisher](https://archive.ics.uci.edu/dataset/291/airfoil+self+noise) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) | Standardized CSV serialization. |
| uci_9 | R. Quinlan | [Publisher](https://archive.ics.uci.edu/dataset/9/auto+mpg) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) | Removed car_name. Encoded origin as USA, Europe or Japan; missing horsepower retained. |
| palmer_penguins | Allison Horst; Alison Hill; Kristen Gorman; Palmer Station LTER | [Publisher](https://allisonhorst.github.io/palmerpenguins/) · [CC0-1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Converted missing cells to empty CSV fields. |
| uci_560 | Sathishkumar Veerappampalayam  Easwaramoorthy | [Publisher](https://archive.ics.uci.edu/dataset/560/seoul+bike+sharing+demand) · [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) | Replaced the date field with elapsed hour_index for a chronological holdout; retained Hour. |

## Data use and publication

The library contains 10 bundled examples and 63 external UCI records. All external entries link to the publisher. When sharing CC BY 4.0 data, credit the creators, link the source and licence, and describe changes. The following additional citation requests apply when publishing research. See the linked records for references.

数据集库包含 10 份随包示例和 63 条 UCI 外部记录。分享 CC BY 4.0 数据时，请保留原作者、来源和许可链接，并说明所做修改。以下发布方还提供了科研引用或致谢指引。

- [Concrete Compressive Strength, UCI 165](https://doi.org/10.24432/C5PK67) — Copyright © Prof. I-Cheng Yeh. Retain this notice and reference as requested in the [original README](https://archive.ics.uci.edu/ml/machine-learning-databases/concrete/compressive/Concrete_Readme.txt). I-Cheng Yeh (1998), “Modeling of strength of high performance concrete using artificial neural networks,” Cement and Concrete Research, 28(12), 1797–1808. 请保留作者版权说明和本条论文引用。
- [Breast Cancer Wisconsin (Original), UCI 15](https://archive.ics.uci.edu/dataset/15/breast+cancer+wisconsin+original) — Acknowledge Dr. William H. Wolberg, University of Wisconsin Hospitals, Madison, and cite one or more listed studies. 请致谢数据提供者，并引用来源页所列的至少一篇研究。
- [Parkinsons, UCI 174](https://archive.ics.uci.edu/dataset/174/parkinsons) — Cite Little et al., on dysphonia measurements for telemonitoring Parkinson's disease. 请引用 Little 等人的语音测量研究。
- [Parkinsons Telemonitoring, UCI 189](https://archive.ics.uci.edu/dataset/189/parkinsons+telemonitoring) — Cite Tsanas et al., on speech tests for telemonitoring disease progression. 请引用 Tsanas 等人的远程监测研究。
- [Seoul Bike Sharing, UCI 560](https://archive.ics.uci.edu/dataset/560/seoul+bike+sharing+demand) — Cite both introductory papers by Sathishkumar, Park and Cho (2020) and Sathishkumar and Cho (2020). 请引用来源页列出的两篇 2020 年研究。
- [Student Dropout and Academic Success, UCI 697](https://archive.ics.uci.edu/dataset/697/predict+students+dropout+and+academic+success) — Cite Martins et al. (2021) for published experiments. 发表相关实验时请引用 Martins 等人（2021）的研究。
- [Palmer Penguins](https://allisonhorst.github.io/palmerpenguins/#additional-data-use-information) — CC0. Credit the data contributors and see the LTER guidance and the authors' request to contact Dr. Kristen Gorman about publication. 请参阅 LTER 的科研使用说明及作者对数据发表与合作的建议。

The catalog descriptions and resource mappings are adapted from the TFM Workbench catalog contributed by 周淇 (Zhou Qi). The accompanying [TFM-Workbench-LICENSE.txt](TFM-Workbench-LICENSE.txt) reproduces its MIT copyright notice.

The model directory links to upstream sources, terms and downloads. The standard packages include no model weights. Optional checkpoints are obtained and verified locally. See checkpoints/SOURCES.md in the Python wheel for their notices and provenance.
