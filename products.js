// Product copy and preferred package formats. Versions come from releases.js.
const products = [
  {
    id:'dezirclip', name:'DezirClip', icon:'clip.png', type:'剪贴板管理',
    exactArch:true, migrationTag:'v0.3.3',
    description:'搜索剪贴板里的文字、图片和文件，把常用内容置顶，再粘贴回原来的窗口。',
    features:[
      ['找回上一条复制记录','按内容或类型查找，给常用片段加标签，把总要用到的地址和模板置顶。'],
      ['粘贴回原来的位置','打开历史面板选中条目，送回刚才的输入框。系统权限不足时可以先复制，再手动粘贴。'],
      ['转到 MyGo Native','v0.3.3 是最后一版 Tauri。换用原生版前，请先备份数据，关闭旧版自启并从托盘退出。早期 MyGo 用户请先更新到 v0.3.3。']
    ],
    shot:'clipboard.png', caption:'MyGo Native 版的剪贴板历史与分类筛选',
    doc:'blob/master/README.zh-CN.md',
    downloads:{
      windows:{format:'exe',variant:'MyGo',note:'MyGo Native'},
      mac:{format:'dmg',variant:'MyGo',note:'MyGo Native'},
      linux:{format:'AppImage',variant:'MyGo',note:'MyGo Native'}
    }
  },
  {
    id:'dezirotransito', name:'DeziroTransito', icon:'transito.png', type:'文件中转',
    status:'稳定版',
    description:'用临时文件架收集分散在多个窗口里的文件，再一次拖到目标位置。',
    features:[
      ['分批收集，一次拖出','把散落在多个目录里的图片和文档放到一起，用标签区分批次，重启后还能继续整理。'],
      ['原件和副本分开管理','默认只记原件的位置。临时文件要被清理时，可以先保留一份副本。'],
      ['重新定位','原件改名或移动后，文件架会尝试找回它。跨盘移动等情况可以手动指定新位置。']
    ],
    shot:'shelf.png',caption:'文件架里的文档、图片和文件夹',
    downloads:{windows:{format:'exe'},mac:{format:'dmg'},linux:{format:'deb',note:'Debian / Ubuntu'}}
  },
  {
    id:'deziromenu', name:'DeziroMenu', icon:'menu.png', type:'启动台与本地搜索',
    description:'双击 Ctrl 搜索文件名和已索引的正文，双击 Alt 打开应用启动台。',
    features:[
      ['按文件名或正文搜索','默认建立文件名索引。选择目录启用正文搜索后，可查找纯文本、HTML、PDF 和 Office Open XML 文档。'],
      ['启动应用','在启动台和搜索之间按 Tab 切换。习惯用组合键的话，也能更换默认快捷键。'],
      ['自己决定索引范围','按目录暂停索引或隐藏最近记录。清除正文索引后，保留目录选择和原始文件。']
    ],
    visual:'keys',
    downloads:{windows:{format:'exe',note:'Windows 11'},linux:{format:'deb',note:'Debian / Ubuntu'}}
  },
  {
    id:'dezirobroso', name:'Dezirobroso', icon:'broso.png', type:'绘画与像素动画',
    description:'分层绘制角色和场景，逐帧检查动作，导出可编辑画稿或像素短片。',
    features:[
      ['分层绘制，逐帧修订','保留独立的背景、角色与特效图层。动作检查会标出可能错位的帧，方便回看。'],
      ['交付原稿或成片','导出 Aseprite 文件，继续调整图层、帧时长和分镜标签，或直接导出 MP4。'],
      ['与命令行共用画稿','Windows 安装包带有绘画工作台和 CLI，也可以通过 Agent Skill 调用绘画引擎。']
    ],
    shot:'peach.webp',caption:'《桃花精灵》短片的四个镜头，原片含 8 个分镜、750 帧原稿',
    video:'releases/download/v0.2.3/peach-fairy-short.mp4',
    downloads:{windows:{format:'exe',note:'Windows 10 / 11'}}
  },
  {
    id:'dezirocanvas',name:'DeziroCanvas',icon:'canvas.svg',type:'透明白板',
    description:'直接在幻灯片、网页或桌面上书写批注，保留笔迹的同时继续操作底层窗口。',
    features:[
      ['在原画面上书写','在透明画布和白板间切换。启用穿透后，可翻页或操作底层应用，已有笔迹仍然可见。'],
      ['用键盘落笔','按住空格或 Z 落笔，松开即抬笔，也可以像平时一样按住鼠标左键书写。'],
      ['放大细节','在局部放大书写盒中写小字，再按比例放回主画布。']
    ],
    visual:'canvas',
    downloads:{windows:{format:'zip'},mac:{format:'tar.gz',note:'macOS 14+'},linux:{format:'tar.gz',note:'需要 GTK 4'}}
  },
  {
    id:'deziroslides',name:'DeziroSlides',icon:'slides.png',type:'交互式演示',
    description:'按讲解步骤编排图形和动画，将整场演示导出成可在浏览器离线播放的 HTML。',
    features:[
      ['逐步讲解','为页面上的对象添加步骤，安排文字、图形和标注随讲解出现。'],
      ['人工编辑与自动化','在桌面编辑器调整文稿，也可以用 CLI 和 MCP 批量编辑、检查版式和导出。'],
      ['按场景交付','用 .dzs 保留可编辑文稿，或分享带动画与互动的独立 HTML。']
    ],
    shot:'slides-report.png',caption:'汇报示例中的表格和柱状图共用同一份数据',
    demoAsset:'DeziroSlides-demo.html',
    downloads:{windows:{format:'exe'},linux:{format:'deb',note:'Ubuntu 24.04'}}
  },
  {
    id:'dezirojoy', name:'DeziroJoy', icon:'joy.png', type:'手柄映射',
    status:'停止开发',
    description:'把手柄按键和摇杆映射成键盘、鼠标操作，为不同应用设定各自的配置。',
    features:[
      ['一个按键，多种手势','为单击、双击和长按分别指定动作，把常用的键盘组合键放到手柄上。'],
      ['处理摇杆漂移','松开摇杆后采集回中读数，按建议调整死区。光标移动和精细定位可以分别设置。'],
      ['随应用切换','给不同程序指定不同映射，或手动锁定当前配置。Linux 上的功能支持以发布说明为准。']
    ],
    visual:'pad',
    downloads:{windows:{format:'exe',preview:true},linux:{format:'AppImage',preview:true,note:'实验性支持'}}
  },
  {
    id:'deziro-ui',name:'Deziro UI',icon:'ui.svg',type:'桌面组件库',
    description:'为 React 和 MyGo Native 应用提供桌面控件，并共用一份配色、字体与材质配置。',
    features:[
      ['从阅读清单开始','两份示例使用相同的 Harbor 主题。切换明暗、添加条目、打开菜单，对照两端控件的表现。'],
      ['先选渲染器','React 组件适用于 React 19 和能导入 CSS 的构建环境。Go 项目可直接引用原生控件。'],
      ['按组件查看许可','React 组件使用 GPLv3。原生控件可选择 MITNC-1.0 或 GPLv3，主题配方以各自声明为准。']
    ],
    shot:'components.png',caption:'使用 Harbor 主题的 MyGo Native 阅读清单示例',
    examples:{
      React:{path:'react'},
      'MyGo Native':{path:'native'}
    }
  }
];
