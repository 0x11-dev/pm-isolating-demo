import { Schema } from 'prosemirror-model'

// PPT风格的schema
// 结构: doc -> slide+ -> (slide_title, slide_content) -> paragraph+ -> text

const nodes = {
  // doc: 文档根节点，只能包含slide
  doc: {
    content: "slide+"
  },
  
  // slide: 幻灯片节点，包含标题和内容区域
  slide: {
    content: "slide_title slide_content",
    isolating: true, // 防止跨slide的选择和操作
    parseDOM: [{ tag: "div.slide" }],
    toDOM() { 
      return ["div", { class: "slide" }, 0] 
    }
  },
  
  // slide_title: 标题区域，可编辑
  slide_title: {
    content: "paragraph",
    isolating: true,
    parseDOM: [{ tag: "div.slide-title" }],
    toDOM() { 
      return ["div", { class: "slide-title" }, 0] 
    }
  },
  
  // slide_content: 内容区域，可编辑
  slide_content: {
    content: "paragraph+",
    isolating: true,
    parseDOM: [{ tag: "div.slide-content" }],
    toDOM() { 
      return ["div", { class: "slide-content" }, 0] 
    }
  },
  
  // paragraph: 段落节点
  paragraph: {
    content: "inline*",
    parseDOM: [{ tag: "p" }],
    toDOM() { 
      return ["p", 0] 
    }
  },
  
  // text: 文本节点
  text: {
    group: "inline"
  }
}

// 定义marks（可选）
const marks = {}

// 创建并导出schema
export const slideSchema = new Schema({
  nodes,
  marks
})
