from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
for k in ['Regular','Semibold','Bold']:
    pdfmetrics.registerFont(TTFont(k,'/usr/share/fonts/truetype/open-sans/OpenSans-'+k+'.ttf'))
w,h=A4
c=Canvas('public/Kevin-Shehan-Resume.pdf', pagesize=A4)
c.setTitle('Kevin Shehan | Professional résumé')
c.setAuthor('Kevin Shehan')
ink='#151129'
violet='#6838bd'
gray='#433f55'
def txt(x,y,s,size=11,col=gray,font='Regular'):
    c.setFont(font,size)
    c.setFillColor(HexColor(col))
    c.drawString(x,h-y,s)
def lines(y,copy,x=44,width=w-88):
    for line in simpleSplit(copy,'Regular',11,width):
        txt(x,y,line)
        y+=16
    return y
def section(y,title):
    txt(44,y,title,15.3,violet,'Bold')
    c.setStrokeColor(HexColor('#d9d6e6'))
    c.setLineWidth(.65)
    c.line(44,h-y-10,w-44,h-y-10)
def project(y,title,tags,desc):
    txt(44,y,title,12.7,ink,'Bold')
    txt(w-44-pdfmetrics.stringWidth(tags,'Semibold',10),y,tags,10,violet,'Semibold')
    return lines(y+20,desc)+21
c.setFillColor(HexColor(ink))
c.rect(0,h-136,w,136,stroke=0,fill=1)
txt(44,59,'Kevin Shehan',32,'#ffffff','Bold')
txt(45,88,'IT Administrator    /    Network Administrator    /    Software Developer',12.7,'#dbcbff','Semibold')
txt(45,112,'Sri Lanka',11,'#ffffff')
lines(169,'I manage workstations, servers and networks, and build software for sales and inventory teams. My projects include PHP web applications and a C# desktop integration for an online store.')
section(231,'Technical skills')
for i,(key,desc) in enumerate([
('Systems','Windows Server, Windows Deployment Services, Ubuntu'),
('Networking','DNS, Cloudflare, iPXE network boot, connectivity troubleshooting'),
('Development','PHP, Laravel, React, JavaScript, C#, Windows Forms'),
('Data and integration','MySQL, Microsoft Access, PrestaShop web services')]):
    txt(44,266+i*23,key,11,ink,'Semibold')
    txt(190,266+i*23,desc)
section(382,'Selected projects')
y=project(418,'Quotation Manager','PHP   /   MySQL','Built a customer and quotation workflow with separate access for sales, technical, and admin staff. Quotes include item quantities, warranty terms, discounts and expiry dates.')
y=project(y,'Inventory & Billing','Laravel   /   MySQL   /   Chart.js','Developed an application for an animal feed business covering stock receipts, barcode lookup, billing, returns, customer balances and sales reports.')
y=project(y,'PrestaShop Sync','C#   /   Windows Forms   /   Access','Built a desktop integration that reads existing product records, maps brands and categories, and queues product updates for a PrestaShop store.')
section(y+6,'Education and outreach')
txt(44,y+41,'Bachelor of Information Technology (BIT)',12,ink,'Semibold')
txt(44,y+69,'Kevic ICT Academy',12,ink,'Semibold')
lines(y+88,'I create educational YouTube videos about computers, networking and software.')
txt(44,y+119,'Professional interest',11,ink,'Semibold')
txt(173,y+119,'Quality assurance and automated browser testing with Selenium.')
assert y+119 < h-28
c.showPage()
c.save()
