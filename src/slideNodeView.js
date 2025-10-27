import { NodeSelection } from 'prosemirror-state'

// 自定义的Slide NodeView，添加左上角句柄
export class SlideNodeView {
  constructor(node, view, getPos) {
    this.node = node
    this.view = view
    this.getPos = getPos
    
    // 创建DOM结构
    this.dom = document.createElement('div')
    this.dom.className = 'slide'
    
    // 创建左上角句柄
    this.handle = document.createElement('div')
    this.handle.className = 'slide-handle'
    this.handle.contentEditable = 'false'
    this.handle.title = '点击选中整个幻灯片'
    
    // 创建句柄图标（使用Unicode字符）
    this.handle.innerHTML = '⬚'
    
    // 句柄点击事件
    this.handle.addEventListener('mousedown', (e) => {
      e.preventDefault()
      e.stopPropagation()
      
      const pos = this.getPos()
      const tr = this.view.state.tr.setSelection(
        NodeSelection.create(this.view.state.doc, pos)
      )
      this.view.dispatch(tr)
    })
    
    // 内容容器（ProseMirror会在这里渲染子节点）
    this.contentDOM = document.createElement('div')
    this.contentDOM.className = 'slide-inner'
    
    // 组装DOM
    this.dom.appendChild(this.handle)
    this.dom.appendChild(this.contentDOM)
  }
  
  // 当节点更新时调用
  update(node) {
    if (node.type !== this.node.type) {
      return false
    }
    this.node = node
    return true
  }
  
  // 选中整个节点时添加类名
  selectNode() {
    this.dom.classList.add('slide-selected')
  }
  
  // 取消选中时移除类名
  deselectNode() {
    this.dom.classList.remove('slide-selected')
  }
  
  // 销毁时清理
  destroy() {
    this.handle.removeEventListener('mousedown', this.handleClick)
  }
}
