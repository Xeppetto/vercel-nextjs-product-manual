import { Header } from '@/components/header'
import { Sidebar } from '@/components/sidebar'
import { Footer } from '@/components/footer'
import { getContentStructure, getSortedSidebarItems } from '@/lib/markdown'
import { config } from '../../config'

export default function Home() {
  const contentStructure = getContentStructure()

  const sidebarItems = getSortedSidebarItems(contentStructure, config.menuOrder)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar items={sidebarItems} />
        <main className="flex-1 px-8 py-6">
          <div className="w-full">
            <h1 className="text-4xl font-bold mb-6">{config.homeTitle}</h1>
            <p className="text-lg text-foreground/70 mb-8">
              {config.homeDescription}
            </p>
            
            <div className="grid gap-6 md:grid-cols-2">
              {Object.entries(contentStructure).map(([category, items]) => {
                // menuOrder에서 displayName을 찾기, 없으면 기본 변환 사용
                const menuItem = config.menuOrder.find(item => item.directory === category)
                const displayName = menuItem?.displayName || category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')

                return (
                  <div key={category} className="p-6 border rounded-lg bg-accent/50">
                    <h2 className="text-xl font-semibold mb-3">
                      {displayName}
                    </h2>
                  <p className="text-foreground/70 mb-4">
                    {items.length} articles available
                  </p>
                  <ul className="space-y-2">
                    {items.slice(0, 3).map(item => (
                      <li key={item.slug}>
                        <a 
                          href={`/${category}/${item.slug}`}
                          className="text-sm text-foreground/80 hover:text-foreground hover:underline"
                        >
                          {item.metadata.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                )
              })}
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
