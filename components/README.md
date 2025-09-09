# 页面组件复用指南

这个项目使用了JavaScript动态加载技术来实现页面组件的复用，主要用于导航栏和页脚等公共元素。

## 实现原理

1. 将公共组件（如导航栏、页脚）抽取为独立的HTML文件
2. 使用JavaScript的Fetch API动态加载这些组件
3. 将加载的HTML内容插入到页面的指定容器中
4. 在组件加载完成后初始化相关的交互逻辑

## 组件文件结构

```
components/
├── nav-component.html    # 导航栏组件
└── footer-component.html # 页脚组件
```

## 组件加载器

`js/component-loader.js` 是负责加载组件的核心脚本，它提供了以下功能：

- 动态加载导航栏和页脚组件
- 初始化导航栏高亮
- 在组件加载完成后调用必要的初始化函数

## 如何在新页面中使用组件

要在新页面中使用这些组件，请按照以下步骤操作：

1. 在页面的 `<head>` 标签中添加必要的CSS文件：
   ```html
   <link rel="stylesheet" href="../css/reset.css">
   <link rel="stylesheet" href="../css/main.css">
   <link rel="stylesheet" href="../css/nav.css">
   ```

2. 在页面的适当位置添加组件容器：
   ```html
   <!-- 导航栏将通过JavaScript动态加载到这里 -->
   <div id="nav-container"></div>
   
   <!-- 页面主要内容 -->
   
   <!-- 页脚将通过JavaScript动态加载到这里 -->
   <div id="footer-container"></div>
   ```

3. 在页面底部引入必要的JavaScript文件：
   ```html
   <!-- 引入组件加载脚本 -->
   <script src="../js/component-loader.js"></script>
   <!-- 引入导航交互脚本 -->
   <script src="../js/nav.js"></script>
   ```

## 修改组件内容

如果需要修改导航栏或页脚的内容，只需要修改对应的组件文件：

- 修改导航栏：编辑 `components/nav-component.html`
- 修改页脚：编辑 `components/footer-component.html`

这样修改后，所有使用这些组件的页面都会自动更新。

## 组件交互逻辑

组件的交互逻辑主要在以下文件中实现：

- 导航交互：`js/nav.js`
- 组件加载逻辑：`js/component-loader.js`

如果需要添加或修改组件的交互功能，请编辑这些文件。

## 注意事项

1. 组件加载是异步的，因此在组件加载完成前，相关的DOM元素可能不存在
2. 所有需要在组件加载后执行的代码应该放在组件加载完成的回调函数中
3. 确保组件文件的路径正确，否则组件将无法加载
4. 组件中引用的CSS和JavaScript文件路径应该是相对于使用组件的页面的