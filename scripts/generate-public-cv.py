"""Generate the fixed public CV from reviewed content. Run from the project root."""
import json, sys
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether

content=json.loads(Path('src/content/public-cv.json').read_text())
output=sys.argv[1] if len(sys.argv)>1 else '/tmp/public-cv/Dev-Lochan-Public-CV.pdf'
forest=colors.HexColor('#29483e')
styles={
 'name':ParagraphStyle('name',fontName='Times-Roman',fontSize=29,leading=32,textColor=forest,spaceAfter=6),
 'sub':ParagraphStyle('sub',fontName='Helvetica',fontSize=9,leading=12,textColor=colors.HexColor('#55554f'),spaceAfter=8),
 'section':ParagraphStyle('section',fontName='Helvetica-Bold',fontSize=9,leading=12,textColor=forest,spaceBefore=12,spaceAfter=7),
 'title':ParagraphStyle('title',fontName='Helvetica-Bold',fontSize=9,leading=12,spaceAfter=2),
 'context':ParagraphStyle('context',fontName='Helvetica',fontSize=8,leading=10,textColor=forest,spaceAfter=3),
 'body':ParagraphStyle('body',fontName='Helvetica',fontSize=8.5,leading=11.5,textColor=colors.HexColor('#45453f'),spaceAfter=7),
}
flow=[Paragraph(escape(content['name']),styles['name']),Paragraph(escape(content['subtitle']),styles['sub'])]
for section in content['sections']:
 flow.append(Paragraph(escape(section['title'].upper()),styles['section']))
 for entry in section['entries']:
  flow.append(KeepTogether([Paragraph(escape(entry['title']),styles['title']),Paragraph(escape(entry['context']),styles['context']),Paragraph(escape(entry['description']),styles['body'])]))
flow.append(Spacer(1,9))
for url in content['contact']:
 flow.append(Paragraph(f'<link href="{escape(url)}" color="#29483e">{escape(url)}</link>',styles['context']))
def footer(c,doc):
 c.setStrokeColor(colors.HexColor('#d8d7ce'));c.line(46,40,566,40)
 c.setFont('Helvetica',7);c.setFillColor(colors.HexColor('#66665f'));c.drawString(46,27,'Selected public curriculum vitae | Updated '+content['updated']);c.drawRightString(566,27,str(doc.page))
SimpleDocTemplate(output,pagesize=letter,rightMargin=46,leftMargin=46,topMargin=39,bottomMargin=53,title='Dev Lochan — Public Curriculum Vitae',author='Dev Lochan').build(flow,onFirstPage=footer,onLaterPages=footer)
print(output)
