from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm

pdf_path = '/mnt/data/farmaco_app/guia_bulas_odontologia_uninassau.pdf'
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='Title2', parent=styles['Title'], fontName='Helvetica-Bold', fontSize=20, leading=24, textColor=colors.HexColor('#10264d')))
styles.add(ParagraphStyle(name='Body2', parent=styles['BodyText'], fontName='Helvetica', fontSize=10, leading=14, textColor=colors.HexColor('#24314a')))
styles.add(ParagraphStyle(name='Small2', parent=styles['BodyText'], fontName='Helvetica', fontSize=8.6, leading=11, textColor=colors.HexColor('#4d5a75')))

items = [
    ('Analgésico', 'Ibuprofeno', 'EMS', 'https://www.ems.com.br/arquivos/produtos/bulas/bula_ibuprofeno_1471_1627.pdf'),
    ('Analgésico', 'Paracetamol', 'EMS', 'https://www.ems.com.br/arquivos/produtos/bulas/bula_paracetamol_10162_1318.pdf'),
    ('Analgésico', 'Dipirona', 'ANVISA', 'https://consultas.anvisa.gov.br/api/consulta/medicamento/1/25351679903201454/rotulo/P/32486861?Authorization=Guest'),
    ('Anti-inflamatório', 'Nimesulida', 'EMS', 'https://www.ems.com.br/arquivos/produtos/bulas/bula_nimesulida_10178_1418.pdf'),
    ('Corticoide', 'Dexametasona', 'EMS', 'https://www.ems.com.br/arquivos/produtos/bulas/bula_dexametasona_10482_1010.pdf'),
    ('Corticoide', 'Prednisona', 'Consulta Remédios / EMS', 'https://uploads.consultaremedios.com.br/drug_leaflet/pro/Bula-Prednisona-EMS-Profissional-Consulta-Remedios.pdf'),
    ('Antibiótico', 'Amoxicilina', 'Aché', 'https://www.ache.com.br/wp-content/uploads/application/pdf/bula-paciente-amoxicilina-500mg.pdf'),
    ('Antibiótico', 'Amoxicilina + clavulanato', 'Novartis', 'https://portal.novartis.com.br/medicamentos/wp-content/uploads/2022/11/Bula-AMOXICILINA-CLAVULANATO-DE-POTASSIO-Comprimido-revestido-Paciente.pdf'),
    ('Antibiótico', 'Azitromicina', 'EMS', 'https://www.ems.com.br/arquivos/produtos/bulas/bula_azitromicina_10024_1184.pdf'),
    ('Antibiótico', 'Clindamicina', 'Consulta Remédios / EMS', 'https://uploads.consultaremedios.com.br/drug_leaflet/pro/Bula-Cloridrato-de-Clindamicina-EMS-Profissional-Consulta-Remedios.pdf'),
    ('Anestésico local', 'Alphacaine (lidocaína + epinefrina)', 'DFL', 'https://www.dfl.com.br/bulas/alphacaine/portugues.pdf'),
    ('Anestésico local', 'Articaine (articaína + epinefrina)', 'DFL', 'https://www.dfl.com.br/bulas/articaine/portugues.pdf'),
]

doc = SimpleDocTemplate(pdf_path, pagesize=A4, leftMargin=15*mm, rightMargin=15*mm, topMargin=16*mm, bottomMargin=15*mm)
flow = []
flow.append(Paragraph('Guia de bulas para a atividade de Farmacologia em Odontologia', styles['Title2']))
flow.append(Spacer(1, 5*mm))
flow.append(Paragraph('UNINASSAU • roteiro de consulta de bulas para preenchimento do app. Este arquivo organiza links de referência por categoria. Os links são clicáveis no PDF quando o leitor suportar hyperlinks.', styles['Body2']))
flow.append(Spacer(1, 4*mm))
flow.append(Paragraph('Observação importante: este guia reúne os links das bulas; ele não substitui a leitura integral da bula original.', styles['Small2']))
flow.append(Spacer(1, 6*mm))

data = [[Paragraph('<b>Categoria</b>', styles['Body2']), Paragraph('<b>Fármaco</b>', styles['Body2']), Paragraph('<b>Fonte</b>', styles['Body2']), Paragraph('<b>Link</b>', styles['Body2'])]]
for cat, med, fonte, url in items:
    data.append([
        Paragraph(cat, styles['Body2']),
        Paragraph(med, styles['Body2']),
        Paragraph(fonte, styles['Body2']),
        Paragraph(f'<link href="{url}">{url}</link>', styles['Small2'])
    ])

table = Table(data, colWidths=[27*mm, 43*mm, 32*mm, 68*mm], repeatRows=1)
table.setStyle(TableStyle([
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#10264d')),
    ('TEXTCOLOR', (0,0), (-1,0), colors.white),
    ('GRID', (0,0), (-1,-1), 0.35, colors.HexColor('#c9d3e3')),
    ('BACKGROUND', (0,1), (-1,-1), colors.HexColor('#f7f9fc')),
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('LEFTPADDING', (0,0), (-1,-1), 6),
    ('RIGHTPADDING', (0,0), (-1,-1), 6),
    ('TOPPADDING', (0,0), (-1,-1), 7),
    ('BOTTOMPADDING', (0,0), (-1,-1), 7),
]))
flow.append(table)
doc.build(flow)
print(pdf_path)
