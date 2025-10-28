interface BlockSpec {
  icon: string
  backgroundColor: string
  borderColor: string
  iconColor: string
  title: string
}

const blockSpecs: Record<string, BlockSpec> = {
  info: {
    icon: 'ℹ️',
    backgroundColor: '#E3F2FD',
    borderColor: '#2196F3',
    iconColor: '#1976D2',
    title: 'Info'
  },
  warning: {
    icon: '⚠️',
    backgroundColor: '#FFF8E1',
    borderColor: '#FF9800',
    iconColor: '#F57C00',
    title: 'Warning'
  },
  error: {
    icon: '❌',
    backgroundColor: '#FFEBEE',
    borderColor: '#F44336',
    iconColor: '#D32F2F',
    title: 'Error'
  },
  tip: {
    icon: '💡',
    backgroundColor: '#F5F5F5',
    borderColor: '#9E9E9E',
    iconColor: '#616161',
    title: 'Tip'
  }
}

export function remarkCustomBlocks() {
  return function transformer(tree: any) {
    // Process nodes recursively
    const processNode = (node: any, parent: any, index: number) => {
      if (node.type === 'paragraph' && node.children) {
        // Get all text from this paragraph
        const textNodes = node.children.filter((child: any) => child.type === 'text')
        if (textNodes.length > 0) {
          const fullText = textNodes.map((n: any) => n.value).join('')

          // Check for custom block patterns
          const blockRegex = /\[\^(info|warning|error|tip)\]\s*([\s\S]*?)\s*\[\^\/\1\]/g
          const imageTextRegex = /\[\^image-text\|([^\]]+)\]\s*([\s\S]*?)\s*\[\^\/image-text\]/g

          let blockMatch = blockRegex.exec(fullText)
          let imageTextMatch = imageTextRegex.exec(fullText)

          if (blockMatch) {
            const [, blockType, content] = blockMatch
            const spec = blockSpecs[blockType as keyof typeof blockSpecs]
            if (spec) {
              const customBlockNode = {
                type: 'html',
                value: `
                  <div class="custom-block custom-block--${blockType}" style="background-color: ${spec.backgroundColor}; border-left: 4px solid ${spec.borderColor}; padding: 16px; margin: 16px 0; border-radius: 4px; display: flex; align-items: flex-start;">
                    <span class="custom-block__icon" style="color: ${spec.iconColor}; margin-right: 12px; font-size: 16px; flex-shrink: 0; vertical-align: top; line-height: 1; margin-top: 2px;">${spec.icon}</span>
                    <div class="custom-block__content" style="color: #333333; flex: 1;">
                      <p style="margin: 0;">${content.trim().replace(/\n/g, '<br>')}</p>
                    </div>
                  </div>
                `
              }
              parent.children[index] = customBlockNode
              return
            }
          }

          if (imageTextMatch) {
            const [, imagePath, content] = imageTextMatch
            const imageTextNode = {
              type: 'html',
              value: `
                <div class="image-text-layout" style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 24px 0; align-items: start;">
                  <div class="image-text-content" style="padding-right: 12px;">
                    <p style="margin: 0; color: #333333; line-height: 1.6;">${content.trim().replace(/\n/g, '<br>')}</p>
                  </div>
                  <div class="image-text-image" style="text-align: center;">
                    <img src="${imagePath.trim()}" alt="설명 이미지" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);" />
                  </div>
                </div>
              `
            }
            parent.children[index] = imageTextNode
            return
          }
        }
      }

      // Recursively process children
      if (node.children) {
        for (let i = 0; i < node.children.length; i++) {
          processNode(node.children[i], node, i)
        }
      }
    }

    // Process all children of the root node
    if (tree.children) {
      for (let i = 0; i < tree.children.length; i++) {
        processNode(tree.children[i], tree, i)
      }
    }
  }
}