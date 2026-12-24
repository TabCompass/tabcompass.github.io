# TabCompass 1.0.0 · 命令行安装 / Command-line installation

适用包 / Package files: `tabcompass-1.0.0-py3-none-any.whl` · `tabcompass_1.0.0.tar.gz`

仅限已获授权的内部试用。请向项目组获取通用安装包，完整解压后阅读 `packages/LICENSE`、`packages/authorizations.md` 和 `packages/INSTALL-CLI.md`。以下示例适用于包含下列两个文件的构建。即使版本号相同，若文件名不同，请使用随包说明，不要重命名文件。

For approved testers only. Obtain the full archive from the project team, extract it and read `packages/LICENSE`, `packages/authorizations.md` and `packages/INSTALL-CLI.md`. Check both filenames before using the examples below. Older builds may share this version number. If the names differ, follow the enclosed instructions.

## Python

在解压后的 `packages` 目录打开终端，使用独立的 Python 环境。Windows 和 macOS/Linux 均可在环境激活后执行以下命令。

Open a terminal in the extracted `packages` directory. Activate a dedicated Python environment before installing the local wheel.

```sh
python -m pip install ./tabcompass-1.0.0-py3-none-any.whl
tabcompass --help
```

按需查看以下子命令的帮助。 / Inspect the available options before supplying your own data.

```sh
tabcompass datasets --help
tabcompass inspect --help
tabcompass evaluate --help
tabcompass predict --help
tabcompass uq --help
tabcompass history --help
```

## R

在 R 中将工作目录设为解压后的 `packages`，按随包说明准备 jsonlite、processx 和 shiny（至少 1.8）并安装本地源码包。

In R, set the working directory to the extracted `packages` folder and prepare jsonlite, processx and shiny (1.8 or later) as described in the enclosed guide.

```r
install.packages("tabcompass_1.0.0.tar.gz", repos = NULL, type = "source")
```

重启 R 后运行下方命令。 / Restart R, then run the following command.

```r
tabcompass::setup_workbench()
```

## 兼容设置 / Compatibility settings

命令使用 `tabcompass`。为兼容现有缓存，变量名保留旧前缀。不需要自定义路径时可使用默认设置。

The command is `tabcompass`. The following optional variables retain their original names for compatibility with existing installations.

| 变量 / Variable | 用途 / Purpose |
| --- | --- |
| `TABBENCH_HOME` | 存储根目录 / Storage root |
| `TABBENCHR_CACHE_DIR` | 模型缓存目录 / Model cache directory |
| `TABBENCH_PYTHON` | 启动器使用的 Python 绝对路径 / Python executable for the launcher |
| `TABBENCH_RSCRIPT` | Rscript 可执行文件的绝对路径 / Absolute path to Rscript |

无仓库权限也可通过 [nofish@zju.edu.cn](mailto:nofish@zju.edu.cn) 反馈问题。 / You can report problems by email without a GitHub account.
