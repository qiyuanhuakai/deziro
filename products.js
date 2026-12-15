// Each package is pinned to a published release. Array order: x64, ARM64.
const products = [
  {
    id:'dezirclip', name:'DezirClip', icon:'clip.png', type:'剪贴板管理',
    description:'找回复制过的文字、图片和文件，固定常用内容，一键粘贴回原窗口。',
    features:[
      ['找回上一条复制记录','按内容或类型查找，给常用片段加标签，把总要用到的地址和模板置顶。'],
      ['粘贴回原来的位置','打开历史面板选中条目，送回刚才的输入框。系统权限不足时可以先复制，再手动粘贴。'],
      ['选择界面','Windows 和 Linux 可选原生版或 Tauri 版。macOS 预览版从菜单栏打开。']
    ],
    shot:'clipboard.png', caption:'MyGo Native 版的剪贴板历史与分类筛选',
    doc:'blob/master/README.zh-CN.md', version:'0.2.0',
    packages:{
      windows:{files:['DezirClip-v0.2.0-windows-x64-MyGo-setup.exe','DezirClip-v0.2.0-windows-arm64-MyGo-setup.exe'],note:'MyGo Native'},
      mac:{version:'0.3.0-beta.14',files:['DezirClip-MyGo_0.3.0-beta.14_x86_64.dmg','DezirClip-MyGo_0.3.0-beta.14_aarch64.dmg'],note:'MyGo Native · 预览版'},
      linux:{files:['DezirClip-MyGo_0.2.0_amd64.AppImage','DezirClip-MyGo_0.2.0_aarch64.AppImage'],note:'MyGo Native · AppImage'}
    }
  },
  {
    id:'dezirotransito', name:'DeziroTransito', icon:'transito.png', type:'文件中转',
    description:'先把不同窗口里的文件拖到临时文件架，腾出鼠标切换窗口，再一起拖走。',
    features:[
      ['分批收集，一次拖出','把散落在多个目录里的图片和文档放到一起，用标签区分批次，重启后还能继续整理。'],
      ['原件和副本分开管理','默认只记原件的位置。临时文件要被清理时，可以先保留一份副本。'],
      ['重新定位','原件改名或移动后，文件架会尝试找回它。跨盘移动等情况可以手动指定新位置。']
    ],
    shot:'shelf.png',caption:'文件架里的文档、图片和文件夹',version:'0.4.4',
    packages:{
      windows:{files:['dezirotransito-setup-0.4.4-amd64.exe','dezirotransito-setup-0.4.4-arm64.exe']},
      mac:{files:['dezirotransito-0.4.4-amd64.dmg','dezirotransito-0.4.4-arm64.dmg']},
      linux:{files:['dezirotransito_0.4.4_amd64.deb','dezirotransito_0.4.4_arm64.deb'],note:'Debian / Ubuntu · DEB'}
    }
  },
  {
    id:'deziromenu', name:'DeziroMenu', icon:'menu.png', type:'启动台与本地搜索',
    description:'双击 Ctrl 搜文件，双击 Alt 打开启动台。只记得文档里的一句话，也能从正文找起。',
    features:[
      ['按文件名或正文搜索','默认建立文件名索引。选择目录启用正文搜索后，可查找纯文本、HTML、PDF 和 Office Open XML 文档。'],
      ['启动应用','在启动台和搜索之间按 Tab 切换。习惯用组合键的话，也能更换默认快捷键。'],
      ['自己决定索引范围','按目录暂停索引或隐藏最近记录。清除正文索引后，保留目录选择和原始文件。']
    ],
    visual:'keys',version:'0.1.10',
    packages:{
      windows:{files:['deziromenu-0.1.10-windows-amd64-setup.exe','deziromenu-0.1.10-windows-arm64-setup.exe'],note:'Windows 11'},
      linux:{files:['deziromenu_0.1.10_amd64.deb','deziromenu_0.1.10_arm64.deb'],note:'Debian / Ubuntu · DEB'}
    }
  },
  {
    id:'dezirobroso', name:'Dezirobroso', icon:'broso.png', type:'绘画与像素动画',
    description:'分层画出角色、场景和动作，逐帧检查衔接，把画稿做成像素动画。',
    features:[
      ['分层绘制，逐帧修订','保留独立的背景、角色与特效图层。动作检查会标出可能错位的帧，方便回看。'],
      ['交付原稿或成片','导出 Aseprite 文件，继续调整图层、帧时长和分镜标签，或直接导出 MP4。'],
      ['与命令行共用画稿','Windows 安装包带有绘画工作台和 CLI，也可以通过 Agent Skill 调用绘画引擎。']
    ],
    shot:'peach.webp',caption:'《桃花精灵》短片的四个镜头，原片含 8 个分镜、750 帧原稿',
    video:'releases/download/v0.2.3/peach-fairy-short.mp4',version:'0.3.5',
    packages:{windows:{files:['dezirobroso-0.3.5-windows-x64-setup.exe'],note:'Windows 10 / 11'}}
  },
  {
    id:'dezirojoy', name:'DeziroJoy', icon:'joy.png', type:'手柄映射',
    description:'用手柄控制鼠标和键盘，校准摇杆漂移，让不同应用自动切换按键预设。',
    features:[
      ['一个按键，多种手势','为单击、双击和长按分别指定动作，把常用的键盘组合键放到手柄上。'],
      ['处理摇杆漂移','松开摇杆后采集回中读数，按建议调整死区。光标移动和精细定位可以分别设置。'],
      ['随应用切换','给不同程序指定不同映射，或手动锁定当前配置。Windows 优先，Linux 仍在实验阶段。']
    ],
    visual:'pad',version:'0.0.5-alpha.7',
    packages:{
      windows:{files:['DeziroJoy-0.0.5-alpha.7-win-x64-setup.exe','DeziroJoy-0.0.5-alpha.7-win-arm64-setup.exe'],note:'Alpha 预览版'},
      linux:{files:['DeziroJoy-0.0.5-alpha.7-x86_64.AppImage','DeziroJoy-0.0.5-alpha.7-aarch64.AppImage'],note:'实验性支持 · AppImage'}
    }
  },
  {
    id:'deziro-ui',name:'Deziro UI',icon:'ui.svg',type:'桌面组件库',
    description:'用同一份主题配置，为 React 和 MyGo Native 应用设置颜色、字体、尺寸和材质。',
    features:[
      ['从阅读清单开始','两份示例使用相同的 Harbor 主题。切换明暗、添加条目、打开菜单，对照两端控件的表现。'],
      ['先选渲染器','React 组件适用于 React 19 和能导入 CSS 的构建环境。Go 项目可直接引用原生控件。'],
      ['按组件查看许可','React 组件和主题预设使用 GPLv3，原生基础控件使用 MIT 许可。']
    ],
    shot:'components.png',caption:'使用 Harbor 主题的 MyGo Native 阅读清单示例',version:'0.7.3',
    examples:{
      React:{path:'react',command:'pnpm add https://github.com/qiyuanhuakai/deziro-ui/releases/download/v0.7.3/deziro-ui-react-0.7.3.tgz'},
      'MyGo Native':{path:'native',command:'go get github.com/qiyuanhuakai/deziro-ui/packages/ui-native/controls@v0.7.3'}
    }
  }
];
