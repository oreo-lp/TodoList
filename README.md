1. 创建项目
npm create vite@latest
2. 启动项目
npm run dev

sudo npm install --save react-router react-router-dom
3. 使用tailwindcss
(1) 安装：npm install tailwindcss @tailwindcss/vite
(2) 配置：在vite.config.ts中添加 tailwindcss()
(3) index.css中添加：@import "tailwindcss";
(4) 在tsx文件中导入import index.css;

参考地址：
    1. https://tailwindcss.com/docs/installation/using-vite