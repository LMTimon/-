# 上线发布

本项目是纯静态 Vue/Vite 应用，不需要服务器数据库。生产目录为 `dist/`。

## 发布前检查

```bash
npm install
npm run test
npm run build
npm run preview
```

## 方案一：Vercel

1. 将项目推送到 GitHub、GitLab 或 Bitbucket。
2. 登录 Vercel，选择 **Add New → Project** 并导入仓库。
3. Framework 选择 **Vite**；Build Command 使用 `npm run build`；Output Directory 使用 `dist`。
4. 点击 Deploy。仓库后续每次推送都会自动重新部署。
5. 在项目的 Domains 设置中绑定自定义域名，并按提示添加 DNS 记录。

项目已包含 `vercel.json`，无需额外填写路由规则。

## 方案二：Netlify

1. 将项目推送到 Git 仓库。
2. 在 Netlify 选择 **Add new site → Import an existing project**。
3. Build Command 使用 `npm run build`；Publish Directory 使用 `dist`。
4. 点击 Deploy，并在 Domain management 中绑定域名。

项目已包含 `netlify.toml`。

## 国内正式站点

若主要用户位于中国大陆，建议把 `dist/` 上传到国内对象存储或静态网站托管并接入 CDN。使用中国大陆服务器和域名通常需要先完成 ICP 备案；具体要求以云厂商和当地主管部门规则为准。

## 注意事项

- `src/data/idiom-index.json` 较大，但构建后是按需加载的独立资源；CDN 应开启 Brotli 或 Gzip。
- `src/assets/idiom-scenes-3d.png` 约 2.5 MB，建议托管端设置长期缓存。
- 所有页面路由都应回退到 `index.html`，配置文件已包含该规则。
