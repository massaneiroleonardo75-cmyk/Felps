# Prepara um xlsx por aba (só ela visível, fonte Inter) para virar PNG no screenshots.sh
import sys, subprocess
from openpyxl import load_workbook
src=sys.argv[1]
for sheet in ['Painel','Vale a Pena','Diário','Configurar']:
    wb=load_workbook(src)
    # set print settings: fit to width, landscape
    ws=wb[sheet]
    ws.page_setup.orientation='landscape'
    ws.page_setup.fitToWidth=1; ws.page_setup.fitToHeight=0
    ws.sheet_properties.pageSetUpPr.fitToPage=True
    ws.print_area = {'Painel':'A1:H35','Vale a Pena':'A1:B29','Diário':'A1:M30','Configurar':'A1:G32'}[sheet]
    for o in wb.worksheets:
        o.sheet_state = 'visible' if o.title==sheet else 'hidden'
    wb.active = wb.worksheets.index(ws)
    name=sheet.replace(' ','_').replace('á','a')
    from openpyxl.styles import Font
    for row in ws.iter_rows():
        for c in row:
            if c.value is not None:
                ft = c.font
                c.font = Font(name='Inter', bold=ft.bold, italic=ft.italic, size=ft.sz, color=ft.color)
    wb.save(f'{name}.xlsx')
