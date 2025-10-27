import { Plugin, PluginKey, NodeSelection } from 'prosemirror-state'

const slidePluginKey = new PluginKey('slidePlugin')

// 创建slide插件，处理特殊的编辑行为
export function slidePlugin() {
  return new Plugin({
    key: slidePluginKey,
    
    props: {
      // 处理键盘事件
      handleKeyDown(view, event) {
        const { state } = view
        const { selection } = state
        
        // 处理删除键：如果选中的是整个slide，删除它
        if ((event.key === 'Backspace' || event.key === 'Delete') && 
            selection instanceof NodeSelection && 
            selection.node.type.name === 'slide') {
          
          const tr = state.tr.delete(selection.from, selection.to)
          
          // 如果删除后文档为空，创建一个新的空slide
          if (tr.doc.childCount === 0) {
            const newSlide = createEmptySlide(state.schema)
            tr.insert(0, newSlide)
            tr.setSelection(NodeSelection.create(tr.doc, 0))
          }
          
          view.dispatch(tr)
          return true
        }
        
        return false
      },
      
      // 注意：装饰器和点击处理现在由SlideNodeView处理
    }
  })
}

// 创建一个空的slide节点
export function createEmptySlide(schema) {
  return schema.nodes.slide.create(null, [
    schema.nodes.slide_title.create(null, 
      schema.nodes.paragraph.create(null, schema.text('标题'))
    ),
    schema.nodes.slide_content.create(null, 
      schema.nodes.paragraph.create(null, schema.text('内容'))
    )
  ])
}

// 添加新slide的命令
export function addSlideCommand(state, dispatch) {
  if (dispatch) {
    const newSlide = createEmptySlide(state.schema)
    const tr = state.tr.insert(state.doc.content.size, newSlide)
    
    // 将光标移动到新slide的标题区域
    const newSlidePos = state.doc.content.size
    tr.setSelection(NodeSelection.create(tr.doc, newSlidePos))
    
    dispatch(tr)
  }
  return true
}
