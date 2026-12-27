// The WhatsApp link uses country code plus number, digits only.
export const whatsappNumber = '94702327328'
export const whatsappLink = message =>
  'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message)

export const channel = 'https://www.youtube.com/@KevinS_Techn'
export const roles = ['IT Administrator', 'Network Administrator', 'Software Developer', 'YouTube Creator']

// Add only approved quotes as { name, role, quote }. No submissions are published automatically.
export const testimonials = []

// Label, detail, logo identifier and brand colour
export const stacks = {
  Development: [
    ['React', 'Interfaces', 'react', '#43c9f0'],
    ['JavaScript', 'Browser logic', 'javascript', '#f6d93e'],
    ['PHP', 'Web apps', 'php', '#9398d7'],
    ['Laravel', 'Backend', 'laravel', '#ff544b'],
    ['C# / .NET', 'Desktop apps', 'dotnet', '#a678ff'],
    ['MySQL', 'Databases', 'mysql', '#5cbdea']
  ],
  Systems: [
    ['Windows Server', 'Administration', 'windows', '#40adff'],
    ['Ubuntu', 'Linux servers', 'ubuntu', '#ff642d'],
    ['Cloudflare', 'DNS records', 'cloudflare', '#ff9832'],
    ['WDS', 'OS deployment', 'server', '#779bff'],
    ['iPXE', 'Network boot', 'network', '#ba90ff'],
    ['Apache', 'Web server', 'apache', '#ee6682']
  ],
  Tools: [
    ['VS Code', 'Code editor', 'vscode', '#31aeff'],
    ['Vite', 'Builds', 'vite', '#aa7dff'],
    ['cPanel', 'Web hosting', 'cpanel', '#ff8148'],
    ['PrestaShop', 'Online store', 'prestashop', '#e478bb'],
    ['Git', 'Version control', 'git', '#fd6247'],
    ['Tailwind CSS', 'Styling', 'tailwindcss', '#37c8dc']
  ]
}

// Curated lessons from @KevinS_Techn. Each local thumbnail comes from
// https://i.ytimg.com/vi/<id>/maxresdefault.jpg for the same video ID.
export const lessons = [
  {id:'b3wYd4jxEug', title:'Building a Ryzen 5 gaming PC', topic:'Hardware', duration:'22:37'},
  {id:'mJn-nGuKtL0', title:'Configuring EIGRP on Cisco routers', topic:'Networking', duration:'17:10'},
  {id:'r3Yv9_xWeY0', title:'Java arrays in BIT past papers', topic:'Programming', duration:'19:59'},
  {id:'jCzWz-LCSzA', title:'How OSPF works, part 1', topic:'Networking', duration:'23:32'},
  {id:'szdzhVGcnN4', title:'Introductory mathematics, question 3', topic:'BIT past papers', duration:'16:56'},
  {id:'jWNva1KNHKo', title:'IP addressing, part 2', topic:'Computer networks', duration:'27:34'}
]
export const watchLink = id => 'https://www.youtube.com/watch?v=' + id
