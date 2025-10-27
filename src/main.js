import { EditorState } from 'prosemirror-state'
import { EditorView } from 'prosemirror-view'
import { slideSchema } from './schema'
import { slidePlugin, createEmptySlide, addSlideCommand } from './slidePlugin'
import { SlideNodeView } from './slideNodeView'
import { keymap } from 'prosemirror-keymap'
import { baseKeymap } from 'prosemirror-commands'

// 创建初始文档：包含3个slide示例
const doc = slideSchema.node('doc', null, [
  // 第一个slide
  slideSchema.node('slide', null, [
    slideSchema.node('slide_title', null, 
      slideSchema.node('paragraph', null, slideSchema.text('欢迎使用PPT编辑器'))
    ),
    slideSchema.node('slide_content', null, [
      slideSchema.node('paragraph', null, slideSchema.text('这是一个类似PowerPoint的编辑器')),
      slideSchema.node('paragraph', null, slideSchema.text('每个幻灯片包含标题和内容区域'))
    ])
  ]),
  
  // 第二个slide
  slideSchema.node('slide', null, [
    slideSchema.node('slide_title', null, 
      slideSchema.node('paragraph', null, slideSchema.text('编辑功能'))
    ),
    slideSchema.node('slide_content', null, [
      slideSchema.node('paragraph', null, slideSchema.text('• 标题和内容区域可以自由编辑')),
      slideSchema.node('paragraph', null, slideSchema.text('• 点击幻灯片边缘可以选中整个幻灯片')),
      slideSchema.node('paragraph', null, slideSchema.text('• 选中后按Delete/Backspace可以删除'))
    ])
  ]),
  
  // 第三个slide
  slideSchema.node('slide', null, [
    slideSchema.node('slide_title', null, 
      slideSchema.node('paragraph', null, slideSchema.text('快捷键'))
    ),
    slideSchema.node('slide_content', null, [
      slideSchema.node('paragraph', null, slideSchema.text('• Ctrl+Enter (Mac: Cmd+Enter): 添加新幻灯片')),
      slideSchema.node('paragraph', null, slideSchema.text('• Delete/Backspace: 删除选中的幻灯片'))
    ])
  ])
])

// 创建编辑器状态
const state = EditorState.create({
  doc,
  schema: slideSchema,
  plugins: [
    slidePlugin(),
    // 基础键盘快捷键（包括回车创建段落、删除等）
    keymap(baseKeymap),
    // 自定义快捷键
    keymap({
      // Ctrl+Enter (Mac: Cmd+Enter) 添加新slide
      'Mod-Enter': addSlideCommand
    })
  ]
})

// 创建编辑器视图并挂载到DOM
const view = new EditorView(document.querySelector('#editor'), {
  state,
  nodeViews: {
    slide(node, view, getPos) {
      return new SlideNodeView(node, view, getPos)
    }
  }
})

// 将view和工具函数暴露到window上，方便调试和扩展
window.view = view
window.addSlide = () => {
  addSlideCommand(view.state, view.dispatch)
}

console.log('PPT编辑器已初始化')
console.log('Schema节点类型:', Object.keys(slideSchema.nodes))
console.log('使用 window.addSlide() 添加新幻灯片')
