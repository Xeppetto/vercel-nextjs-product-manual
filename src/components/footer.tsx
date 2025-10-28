import Image from 'next/image'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-auto" style={{ backgroundColor: '#1e293b' }}>
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between">
          <div className="flex flex-col">
            <div className="flex-shrink-0">
              <Image
                src="/laonpeople-logo-scaled.png"
                alt="LAON PEOPLE"
                width={200}
                height={40}
                style={{ height: "auto", width: "auto" }}
                className="h-10"
              />
            </div>
            
            <div className="mt-20 ml-8 flex flex-col text-sm space-y-1" style={{ color: '#e2e8f0' }}>
              <div className="space-y-1">
                <div>Tel : 1899-3058</div>
                <div>E-mail : service@laonpeople.com</div>
                <div>경기 과천시 과천대로나길 60, 과천어반허브 C동 5층/6층 (13840)</div>
              </div>
            </div>
            
            <div className="mt-5 ml-8 text-sm" style={{ color: '#94a3b8' }}>
              © {currentYear} laonpeople. All rights reserved.
            </div>
          </div>

          <div className="mt-20 md:mt-0 flex flex-col text-sm">
            <div className="font-semibold space-y-1" style={{ color: '#f1f5f9' }}>
              <div>EZ PLANET for Vision</div>
              <div>AIOps for Multi-modal</div>
              <div>문의하기</div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-12"></div>
    </footer>
  )
}