# Pickie · 港迪特卖心愿单

- [公开网站](https://pickie-hk-wishlist.pickie-hk.workers.dev/)运行完整应用，包含商品图鉴、买家心愿单、卖家采购清单和管理员统计。
- [GitHub 静态版](GitHub静态版/)包含商品图鉴、买家心愿单和卖家采购清单。`index.html` 是入口，心愿单和采购进度保存在当前浏览器。
- [完整源代码](完整源代码/)保留应用、Worker、数据库迁移、构建脚本和原始资源。[源码维护说明](完整源代码/README.md)包含开发环境和构建命令。

正式站由 Cloudflare Workers 和 D1 提供服务。[独立部署说明](完整源代码/README.md#独立部署-pickie)涵盖数据库和管理员配置。GitHub Pages 的旧入口通过 [发布工作流](.github/workflows/pages.yml)把访客送到正式站。静态版可直接运行。
