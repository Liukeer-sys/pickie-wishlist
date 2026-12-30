# Pickie · 港迪特卖心愿单

- [GitHub 静态版](GitHub静态版/)包含商品图鉴、买家心愿单和卖家采购清单。`index.html` 是入口，心愿单和采购进度保存在当前浏览器。
- [完整源代码](完整源代码/)保留应用、Worker、数据库迁移、构建脚本和原始资源。[源码维护说明](完整源代码/README.md)包含开发环境和构建命令。

GitHub Pages 使用 [发布工作流](.github/workflows/pages.yml)。向 `main` 推送静态版改动后，工作流会将 `GitHub静态版/` 发布到站点根目录。也可以在 GitHub 的 Actions 页面手动发布。静态版无需安装依赖或运行构建。
