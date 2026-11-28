"""Gera as planilhas do produto "Quanto Sobra?".

Uso:  python3 gerar_planilhas.py <pasta_saida>
Gera:
  Quanto-Sobra-Planilha.xlsx          (em branco, para o cliente usar)
  Quanto-Sobra-Planilha-EXEMPLO.xlsx  (preenchida com um mês de exemplo, para demonstração)
  Bonus-Manutencao-em-Dia.xlsx        (order bump)
"""
import random
import sys
from datetime import date, timedelta
from pathlib import Path

from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

VERDE = "14532D"
VERDE_CLARO = "DCFCE7"
AMARELO = "FEF3C7"  # células que o usuário preenche
AMARELO_FORTE = "FACC15"
CINZA = "F3F4F6"
VERMELHO = "DC2626"
BRANCO = "FFFFFF"

BRL = '"R$" #,##0.00'
BRL_NEG = '"R$" #,##0.00;[Red]-"R$" #,##0.00'
PCT = "0%"
DATA = "dd/mm/yyyy"

fino = Side(style="thin", color="D1D5DB")
BORDA = Border(left=fino, right=fino, top=fino, bottom=fino)

PLATAFORMAS = ["Uber", "99", "inDrive", "iFood", "Rappi", "Lalamove", "Frete particular",
               "Mudança", "Entrega particular", "Outro"]
LINHAS = 500  # linhas de lançamento no Diário
L0 = 5        # primeira linha de dados do Diário
L1 = L0 + LINHAS - 1


def fill(cor):
    return PatternFill("solid", start_color=cor, end_color=cor)


def titulo(ws, texto, sub=None, largura="H"):
    ws["A1"] = texto
    ws["A1"].font = Font(bold=True, size=18, color=BRANCO)
    ws["A1"].fill = fill(VERDE)
    ws.merge_cells(f"A1:{largura}1")
    ws.row_dimensions[1].height = 34
    ws["A1"].alignment = Alignment(vertical="center", indent=1)
    if sub:
        ws["A2"] = sub
        ws["A2"].font = Font(italic=True, size=10, color="4B5563")
        ws.merge_cells(f"A2:{largura}2")


def secao(ws, cel, texto, ate=None):
    ws[cel] = texto
    ws[cel].font = Font(bold=True, size=12, color=VERDE)
    if ate:
        ws.merge_cells(f"{cel}:{ate}")


def entrada(c, valor=None, fmt=None):
    if valor is not None:
        c.value = valor
    c.fill = fill(AMARELO)
    c.border = BORDA
    c.font = Font(bold=True, color="111827")
    if fmt:
        c.number_format = fmt


def auto(c, formula, fmt=None, destaque=False):
    c.value = formula
    c.fill = fill(VERDE_CLARO if destaque else CINZA)
    c.border = BORDA
    c.font = Font(bold=destaque, color=VERDE if destaque else "111827")
    if fmt:
        c.number_format = fmt


# ----------------------------------------------------------------------------
# Referências fixas na aba Configurar (usadas nas outras abas)
CFG = "Configurar"
COMB_KM = f"{CFG}!$B$7"
MANUT_KM = f"{CFG}!$D$17"
FIXO_MES = f"{CFG}!$D$27"
DIAS = f"{CFG}!$B$30"
HORAS_DIA = f"{CFG}!$B$31"
META_MES = f"{CFG}!$B$32"
CUSTO_KM = f"{CFG}!$G$5"
FIXO_DIA = f"{CFG}!$G$6"
META_DIA = f"{CFG}!$G$7"
ALVO_HORA = f"{CFG}!$G$8"


def aba_comece(wb):
    ws = wb.active
    ws.title = "Comece Aqui"
    titulo(ws, "QUANTO SOBRA?  •  O lucro de verdade de quem vive de rodar", None, "J")
    linhas = [
        ("", None),
        ("Bem-vindo! Em 3 passos você descobre quanto sobra de verdade no seu bolso.", Font(bold=True, size=13)),
        ("", None),
        ("PASSO 1  →  Aba  \"Configurar\"  (faz uma vez só, leva 5 minutos)", Font(bold=True, size=12, color=VERDE)),
        ("   Coloque o consumo do seu carro/moto, o preço do combustível, seus custos de manutenção e seus custos fixos.", None),
        ("   Não sabe algum valor? Deixe o que já está lá: são médias realistas. Depois você ajusta.", None),
        ("", None),
        ("PASSO 2  →  Aba  \"Diário\"  (30 segundos por dia)", Font(bold=True, size=12, color=VERDE)),
        ("   No fim do dia, anote: data, app/cliente, quanto o app mostrou, km rodados e horas trabalhadas.", None),
        ("   A planilha calcula sozinha o combustível, o desgaste do carro, os custos fixos e o seu LUCRO REAL.", None),
        ("", None),
        ("PASSO 3  →  Aba  \"Painel\"  (olhe toda semana)", Font(bold=True, size=12, color=VERDE)),
        ("   Veja quanto o app mostrou x quanto sobrou de verdade, seu lucro por hora, qual app paga melhor e quanto falta para a meta.", None),
        ("", None),
        ("BÔNUS  →  Aba  \"Vale a Pena\"", Font(bold=True, size=12, color=VERDE)),
        ("   Antes de aceitar uma corrida, entrega ou frete, coloque o valor e os km: a planilha diz se vale a pena e quanto cobrar.", None),
        ("", None),
        ("CORES:", Font(bold=True)),
        ("   Amarelo = você preenche.     Cinza/verde = a planilha calcula sozinha (não precisa mexer).", None),
        ("", None),
        ("Funciona no Excel, no Google Planilhas (celular e computador) e no LibreOffice.", Font(italic=True, color="4B5563")),
        ("Para usar no celular: abra o Google Drive → Novo → Upload do arquivo → abra com Google Planilhas.", Font(italic=True, color="4B5563")),
    ]
    for i, (txt, f) in enumerate(linhas, start=2):
        ws.cell(row=i, column=1, value=txt)
        if f:
            ws.cell(row=i, column=1).font = f
    ws["A20"].fill = fill(AMARELO)
    ws.column_dimensions["A"].width = 120
    ws.sheet_view.showGridLines = False


def aba_configurar(wb):
    ws = wb.create_sheet(CFG)
    titulo(ws, "CONFIGURAR  •  seu veículo e seus custos", "Preencha só as células AMARELAS. Os valores que já estão lá são médias: troque pelos seus.", "H")
    ws.column_dimensions["A"].width = 46
    ws.column_dimensions["B"].width = 16
    ws.column_dimensions["C"].width = 16
    ws.column_dimensions["D"].width = 16
    ws.column_dimensions["E"].width = 3
    ws.column_dimensions["F"].width = 44
    ws.column_dimensions["G"].width = 18
    ws.column_dimensions["H"].width = 3

    secao(ws, "A4", "1. SEU VEÍCULO")
    ws["A5"] = "Consumo médio (km por litro)"
    entrada(ws["B5"], 11, "0.0")
    ws["A6"] = "Preço do combustível (R$ por litro)"
    entrada(ws["B6"], 6.29, BRL)
    ws["A7"] = "→ Combustível por km rodado"
    auto(ws["B7"], "=IFERROR(B6/B5,0)", BRL)

    secao(ws, "A9", "2. MANUTENÇÃO  (o custo que ninguém vê)")
    for col, txt in zip("ABCD", ["Item", "Quanto custa (R$)", "Dura quantos km", "Custo por km"]):
        c = ws[f"{col}10"]
        c.value = txt
        c.font = Font(bold=True, color=BRANCO)
        c.fill = fill(VERDE)
    itens = [("Troca de óleo + filtros", 250, 10000), ("Pneus (jogo completo)", 1600, 40000),
             ("Freios (pastilhas e discos)", 450, 30000), ("Revisão / suspensão", 800, 20000),
             ("Bateria, correia e outros", 900, 50000), ("Outro (você escolhe)", 0, 10000)]
    for i, (nome, custo, km) in enumerate(itens, start=11):
        ws[f"A{i}"] = nome
        entrada(ws[f"B{i}"], custo, BRL)
        entrada(ws[f"C{i}"], km, "#,##0")
        auto(ws[f"D{i}"], f"=IFERROR(B{i}/C{i},0)", '"R$" #,##0.000')
    ws["A17"] = "→ Manutenção por km rodado"
    ws["A17"].font = Font(bold=True)
    auto(ws["D17"], "=SUM(D11:D16)", '"R$" #,##0.000', True)

    secao(ws, "A19", "3. CUSTOS FIXOS DO MÊS  (você paga mesmo parado)")
    for col, txt in zip("ABCD", ["Custo", "Valor (R$)", "Detalhe", "Por mês"]):
        c = ws[f"{col}20"]
        c.value = txt
        c.font = Font(bold=True, color=BRANCO)
        c.fill = fill(VERDE)
    fixos = [
        ("Parcela ou aluguel do carro (por mês)", 0, None, "=B21"),
        ("Seguro (por mês)", 180, None, "=B22"),
        ("IPVA + licenciamento (valor do ANO)", 1500, None, "=B23/12"),
        ("Plano de celular / internet (por mês)", 60, None, "=B24"),
        ("MEI / INSS (por mês)", 82, None, "=B25"),
        ("Depreciação: valor do carro hoje  |  % que perde por ano →", 60000, 0.10, "=B26*C26/12"),
    ]
    for i, (nome, val, det, f) in enumerate(fixos, start=21):
        ws[f"A{i}"] = nome
        entrada(ws[f"B{i}"], val, BRL)
        if det is not None:
            entrada(ws[f"C{i}"], det, PCT)
        auto(ws[f"D{i}"], f, BRL)
    ws["A27"] = "→ Total de custos fixos por mês"
    ws["A27"].font = Font(bold=True)
    auto(ws["D27"], "=SUM(D21:D26)", BRL, True)
    ws["A28"] = "Depreciação = o carro vale menos a cada mês que você roda. É dinheiro saindo, mesmo que você não veja."
    ws["A28"].font = Font(italic=True, size=9, color="6B7280")

    secao(ws, "A29", "4. SUA ROTINA E SUA META")
    ws["A30"] = "Dias trabalhados por mês"
    entrada(ws["B30"], 24, "0")
    ws["A31"] = "Horas trabalhadas por dia (média)"
    entrada(ws["B31"], 10, "0.0")
    ws["A32"] = "Quanto você quer que SOBRE no mês (R$)"
    entrada(ws["B32"], 3000, BRL)

    # Resumo
    secao(ws, "F4", "RESUMO  (a planilha calcula)")
    resumo = [
        ("Custo por km rodado (combustível + manutenção)", f"=B7+D17", BRL),
        ("Custo fixo por dia trabalhado", "=IFERROR(D27/B30,0)", BRL),
        ("Meta de lucro por dia", "=IFERROR(B32/B30,0)", BRL),
        ("Quanto cada hora precisa render (sem contar combustível/manutenção)", "=IFERROR((B32+D27)/(B30*B31),0)", BRL),
    ]
    for i, (txt, f, fmt) in enumerate(resumo, start=5):
        ws[f"F{i}"] = txt
        ws[f"F{i}"].alignment = Alignment(wrap_text=True)
        auto(ws[f"G{i}"], f, fmt, True)
        ws.row_dimensions[i].height = 30
    ws["F10"] = "Exemplo: com os valores padrão, cada km que você roda custa uns R$ 0,70. Um dia de 200 km = uns R$ 140 que NÃO são lucro."
    ws["F10"].alignment = Alignment(wrap_text=True, vertical="top")
    ws["F10"].font = Font(italic=True, size=9, color="6B7280")
    ws.merge_cells("F10:G13")
    ws.sheet_view.showGridLines = False
    ws.freeze_panes = "A3"


def aba_diario(wb, exemplo=False):
    ws = wb.create_sheet("Diário")
    titulo(ws, "DIÁRIO  •  anote no fim de cada dia (30 segundos)",
           "Uma linha por dia por app/cliente. Amarelo = você preenche. O resto a planilha calcula. Faturamento = o que o app mostrou que você ganhou (já sem a taxa do app).",
           "M")
    cab = ["Data", "App / Cliente", "Faturamento (R$)", "Gorjetas / extras (R$)", "Km rodados", "Horas trabalhadas",
           "Outros gastos (R$)\nalimentação, pedágio, lavagem", "Combustível\n(auto)", "Manutenção\n(auto)", "Custos fixos\n(auto)",
           "LUCRO REAL\n(o que sobra)", "Lucro por hora", "Lucro por km", "Mês", "Ano"]
    larg = [13, 18, 15, 13, 11, 12, 22, 13, 13, 13, 15, 13, 12, 6, 7]
    for i, (t, w) in enumerate(zip(cab, larg), start=1):
        c = ws.cell(row=4, column=i, value=t)
        c.font = Font(bold=True, color=BRANCO)
        c.fill = fill(VERDE if i not in (11,) else "166534")
        c.alignment = Alignment(wrap_text=True, horizontal="center", vertical="center")
        ws.column_dimensions[c.column_letter].width = w
    ws.row_dimensions[4].height = 62

    for r in range(L0, L1 + 1):
        for col, fmt in zip("ABCDEFG", [DATA, None, BRL, BRL, "#,##0", "0.0", BRL]):
            c = ws[f"{col}{r}"]
            c.fill = fill(AMARELO)
            c.border = BORDA
            if fmt:
                c.number_format = fmt
        ws[f"H{r}"] = f'=IF($A{r}="","",N(E{r})*{COMB_KM})'
        ws[f"I{r}"] = f'=IF($A{r}="","",N(E{r})*{MANUT_KM})'
        ws[f"J{r}"] = f'=IF($A{r}="","",{FIXO_DIA}/COUNTIF($A${L0}:$A${L1},$A{r}))'
        ws[f"K{r}"] = f'=IF($A{r}="","",N(C{r})+N(D{r})-N(G{r})-H{r}-I{r}-J{r})'
        ws[f"L{r}"] = f'=IF(OR($A{r}="",N(F{r})=0),"",K{r}/F{r})'
        ws[f"M{r}"] = f'=IF(OR($A{r}="",N(E{r})=0),"",K{r}/E{r})'
        ws[f"N{r}"] = f'=IF($A{r}="","",MONTH(A{r}))'
        ws[f"O{r}"] = f'=IF($A{r}="","",YEAR(A{r}))'
        for col, fmt in zip("HIJKLM", [BRL, BRL, BRL, BRL_NEG, BRL_NEG, '"R$" #,##0.00;[Red]-"R$" #,##0.00']):
            c = ws[f"{col}{r}"]
            c.number_format = fmt
            c.fill = fill(VERDE_CLARO if col == "K" else CINZA)
            c.border = BORDA
            if col == "K":
                c.font = Font(bold=True)
    ws.column_dimensions["N"].hidden = True
    ws.column_dimensions["O"].hidden = True

    dv = DataValidation(type="list", formula1=f"=Listas!$A$2:$A${len(PLATAFORMAS)+1}", allow_blank=True,
                        showErrorMessage=False)
    ws.add_data_validation(dv)
    dv.add(f"B{L0}:B{L1}")
    ws.conditional_formatting.add(f"K{L0}:K{L1}", CellIsRule(operator="lessThan", formula=["0"],
                                                             fill=fill("FEE2E2"), font=Font(color=VERMELHO, bold=True)))
    ws.freeze_panes = f"C{L0}"

    if exemplo:
        random.seed(7)
        inicio = date(2026, 11, 2)
        linhas = []
        d = inicio
        while d.month == 11 and d <= date(2026, 11, 27):
            if d.weekday() != 6:  # folga no domingo
                fat_uber = random.randint(150, 260)
                km_uber = int(fat_uber / random.uniform(1.25, 1.6))
                linhas.append((d, "Uber", fat_uber, random.choice([0, 0, 5, 10]), km_uber, round(random.uniform(5, 7), 1),
                               random.choice([18, 22, 25, 30])))
                if random.random() < 0.7:
                    fat_99 = random.randint(60, 140)
                    linhas.append((d, "99", fat_99, 0, int(fat_99 / random.uniform(1.1, 1.4)), round(random.uniform(2, 4), 1), 0))
                if d.weekday() == 5 and random.random() < 0.8:
                    linhas.append((d, "Frete particular", random.choice([180, 220, 250]), 0, random.randint(40, 70), 3.0, 15))
            d += timedelta(days=1)
        for i, row in enumerate(linhas):
            r = L0 + i
            for col, v in zip("ABCDEFG", row):
                ws[f"{col}{r}"] = v


def aba_painel(wb, exemplo=False):
    ws = wb.create_sheet("Painel")
    titulo(ws, "PAINEL  •  quanto sobrou de verdade", "Escolha o mês e o ano nas células amarelas.", "J")
    D = "'Diário'"
    rng = lambda col: f"{D}!${col}${L0}:${col}${L1}"
    filtro = f'{rng("N")},$B$4,{rng("O")},$B$5'
    for col, w in zip("ABCDEFGHIJ", [40, 18, 4, 22, 16, 16, 16, 16, 4, 4]):
        ws.column_dimensions[col].width = w

    ws["A4"] = "Mês (1 a 12)"
    entrada(ws["B4"], 11 if exemplo else "=MONTH(TODAY())", "0")
    ws["A5"] = "Ano"
    entrada(ws["B5"], 2026 if exemplo else "=YEAR(TODAY())", "0")

    secao(ws, "A7", "O CHOQUE DE REALIDADE")
    ws["A8"] = "O app mostrou que você ganhou"
    auto(ws["B8"], f'=SUMIFS({rng("C")},{filtro})+SUMIFS({rng("D")},{filtro})', BRL)
    ws["A9"] = "  − Combustível"
    auto(ws["B9"], f'=SUMIFS({rng("H")},{filtro})', BRL)
    ws["A10"] = "  − Manutenção / desgaste do veículo"
    auto(ws["B10"], f'=SUMIFS({rng("I")},{filtro})', BRL)
    ws["A11"] = "  − Custos fixos (seguro, IPVA, parcela, depreciação...)"
    auto(ws["B11"], f'=SUMIFS({rng("J")},{filtro})', BRL)
    ws["A12"] = "  − Outros gastos (comida, pedágio, lavagem...)"
    auto(ws["B12"], f'=SUMIFS({rng("G")},{filtro})', BRL)
    ws["A13"] = "SOBROU DE VERDADE NO SEU BOLSO"
    ws["A13"].font = Font(bold=True, size=13, color=VERDE)
    auto(ws["B13"], "=B8-B9-B10-B11-B12", BRL_NEG, True)
    ws["B13"].font = Font(bold=True, size=14, color=VERDE)
    ws["A14"] = "Dos R$ 100 que o app mostra, sobram para você:"
    auto(ws["B14"], '=IFERROR(B13/B8*100,0)', '"R$" #,##0')
    ws["A15"] = "Os custos escondidos comeram"
    auto(ws["B15"], "=IFERROR(1-B13/B8,0)", PCT)

    secao(ws, "A17", "SEU DESEMPENHO")
    ws["A18"] = "Dias trabalhados"
    auto(ws["B18"], f'=SUMPRODUCT(({rng("N")}=$B$4)*({rng("O")}=$B$5)/COUNTIF({rng("A")},{rng("A")}&""))', "0")
    ws["A19"] = "Horas trabalhadas"
    auto(ws["B19"], f'=SUMIFS({rng("F")},{filtro})', "0.0")
    ws["A20"] = "Km rodados"
    auto(ws["B20"], f'=SUMIFS({rng("E")},{filtro})', "#,##0")
    ws["A21"] = "Lucro real por HORA"
    auto(ws["B21"], "=IFERROR(B13/B19,0)", BRL_NEG, True)
    ws["A22"] = "Lucro real por KM"
    auto(ws["B22"], "=IFERROR(B13/B20,0)", BRL_NEG, True)
    ws["A23"] = "Lucro real por DIA"
    auto(ws["B23"], "=IFERROR(B13/B18,0)", BRL_NEG, True)

    secao(ws, "A25", "SUA META DO MÊS")
    ws["A26"] = "Meta (aba Configurar)"
    auto(ws["B26"], f"={META_MES}", BRL)
    ws["A27"] = "Já alcançou"
    auto(ws["B27"], "=IFERROR(B13/B26,0)", PCT, True)
    ws["A28"] = "Falta"
    auto(ws["B28"], "=MAX(0,B26-B13)", BRL)
    ws["A29"] = "Dias de trabalho que faltam, no ritmo atual"
    auto(ws["B29"], '=IF(B28=0,"Meta batida!",IFERROR(ROUNDUP(B28/B23,0),"-"))', "0")

    # Por app
    secao(ws, "D7", "QUAL APP / CLIENTE PAGA MELHOR DE VERDADE?", "H7")
    for col, txt in zip("DEFGH", ["App / Cliente", "Faturamento", "Lucro real", "Horas", "Lucro por hora"]):
        c = ws[f"{col}8"]
        c.value = txt
        c.font = Font(bold=True, color=BRANCO)
        c.fill = fill(VERDE)
    for i, p in enumerate(PLATAFORMAS, start=9):
        auto(ws[f"D{i}"], f"=Listas!A{i-7}")
        f2 = f'{rng("B")},$D{i},{filtro}'
        auto(ws[f"E{i}"], f'=SUMIFS({rng("C")},{f2})+SUMIFS({rng("D")},{f2})', BRL)
        auto(ws[f"F{i}"], f'=SUMIFS({rng("K")},{f2})', BRL_NEG)
        auto(ws[f"G{i}"], f'=SUMIFS({rng("F")},{f2})', "0.0")
        auto(ws[f"H{i}"], f'=IF(G{i}=0,"",F{i}/G{i})', BRL_NEG, True)

    # Ano mês a mês
    secao(ws, "D21", "MÊS A MÊS NO ANO ESCOLHIDO", "H21")
    for col, txt in zip("DEF", ["Mês", "App mostrou", "Sobrou de verdade"]):
        c = ws[f"{col}22"]
        c.value = txt
        c.font = Font(bold=True, color=BRANCO)
        c.fill = fill(VERDE)
    meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]
    for m, nome in enumerate(meses, start=1):
        r = 22 + m
        fm = f'{rng("N")},{m},{rng("O")},$B$5'
        auto(ws[f"D{r}"], nome)
        auto(ws[f"E{r}"], f'=SUMIFS({rng("C")},{fm})+SUMIFS({rng("D")},{fm})', BRL)
        auto(ws[f"F{r}"], f'=SUMIFS({rng("K")},{fm})', BRL_NEG)
    ch = BarChart()
    ch.type = "col"
    ch.title = "O que o app mostrou x o que sobrou"
    ch.y_axis.title = "R$"
    ch.add_data(Reference(ws, min_col=5, max_col=6, min_row=22, max_row=34), titles_from_data=True)
    ch.set_categories(Reference(ws, min_col=4, min_row=23, max_row=34))
    ch.height, ch.width = 8, 18
    ch.series[0].graphicalProperties.solidFill = "9CA3AF"
    ch.series[1].graphicalProperties.solidFill = VERDE
    ws.add_chart(ch, "A37")
    ws.sheet_view.showGridLines = False


def aba_vale(wb):
    ws = wb.create_sheet("Vale a Pena")
    titulo(ws, "VALE A PENA?  •  decida antes de aceitar", "Use os custos da aba Configurar. Preencha os amarelos.", "F")
    for col, w in zip("ABCDEF", [52, 18, 4, 4, 4, 4]):
        ws.column_dimensions[col].width = w

    secao(ws, "A4", "1. ACEITO ESSA CORRIDA / ENTREGA?")
    ws["A5"] = "Valor que o app está oferecendo (R$)"
    entrada(ws["B5"], 18, BRL)
    ws["A6"] = "Km até buscar o passageiro / pedido (rodando vazio)"
    entrada(ws["B6"], 3, "0.0")
    ws["A7"] = "Km da corrida / entrega"
    entrada(ws["B7"], 9, "0.0")
    ws["A8"] = "Tempo total (minutos), contando a busca"
    entrada(ws["B8"], 28, "0")
    ws["A10"] = "Valor por km rodado (o que o app paga de verdade)"
    auto(ws["B10"], "=IFERROR(B5/(B6+B7),0)", BRL)
    ws["A11"] = "Custo do combustível + desgaste nessa viagem"
    auto(ws["B11"], f"=(B6+B7)*{CUSTO_KM}", BRL)
    ws["A12"] = "Sobra dessa viagem (antes dos custos fixos)"
    auto(ws["B12"], "=B5-B11", BRL_NEG)
    ws["A13"] = "Isso rende por hora"
    auto(ws["B13"], "=IFERROR(B12/(B8/60),0)", BRL_NEG)
    ws["A14"] = "Para bater sua meta, cada hora precisa render"
    auto(ws["B14"], f"={ALVO_HORA}", BRL)
    ws["A15"] = "VEREDITO"
    ws["A15"].font = Font(bold=True, size=14)
    auto(ws["B15"], '=IF(B13>=B14,"VALE A PENA",IF(B13>=0.7*B14,"NO LIMITE","RECUSA"))', None, True)
    ws["B15"].font = Font(bold=True, size=14)
    ws["A16"] = "Valor mínimo para essa viagem valer a pena"
    auto(ws["B16"], "=B11+B14*B8/60", BRL, True)
    ws.conditional_formatting.add("B15", FormulaRule(formula=['$B$15="VALE A PENA"'], fill=fill("BBF7D0"), font=Font(color="166534", bold=True)))
    ws.conditional_formatting.add("B15", FormulaRule(formula=['$B$15="NO LIMITE"'], fill=fill("FEF08A"), font=Font(color="854D0E", bold=True)))
    ws.conditional_formatting.add("B15", FormulaRule(formula=['$B$15="RECUSA"'], fill=fill("FECACA"), font=Font(color="991B1B", bold=True)))

    secao(ws, "A19", "2. QUANTO COBRAR NO FRETE / MUDANÇA / ENTREGA PARTICULAR?")
    ws["A20"] = "Km total (ida + volta, contando ir buscar)"
    entrada(ws["B20"], 60, "0.0")
    ws["A21"] = "Horas de serviço (carregar + viagem + descarregar)"
    entrada(ws["B21"], 3, "0.0")
    ws["A22"] = "Quantos ajudantes"
    entrada(ws["B22"], 1, "0")
    ws["A23"] = "Quanto você paga por ajudante (R$)"
    entrada(ws["B23"], 100, BRL)
    ws["A24"] = "Pedágio, estacionamento, outros (R$)"
    entrada(ws["B24"], 0, BRL)
    ws["A25"] = "Margem extra para negociar (%)"
    entrada(ws["B25"], 0.2, PCT)
    ws["A27"] = "PREÇO MÍNIMO (abaixo disso você paga para trabalhar)"
    auto(ws["B27"], f"=B20*{CUSTO_KM}+B21*{ALVO_HORA}+B22*B23+B24", BRL, True)
    ws["A28"] = "PREÇO SUGERIDO PARA PASSAR AO CLIENTE"
    ws["A28"].font = Font(bold=True, size=13, color=VERDE)
    auto(ws["B28"], "=CEILING(B27*(1+B25),10)", BRL, True)
    ws["B28"].font = Font(bold=True, size=14, color=VERDE)
    ws["A29"] = "Dica: passe o preço sugerido. Se o cliente pechinchar, você ainda tem margem até o mínimo."
    ws["A29"].font = Font(italic=True, size=9, color="6B7280")
    ws.sheet_view.showGridLines = False


def aba_listas(wb):
    ws = wb.create_sheet("Listas")
    ws["A1"] = "Apps / clientes (pode editar os nomes)"
    ws["A1"].font = Font(bold=True)
    for i, p in enumerate(PLATAFORMAS, start=2):
        entrada(ws[f"A{i}"], p)
    ws.column_dimensions["A"].width = 38


def planilha_principal(saida: Path, exemplo: bool):
    wb = Workbook()
    aba_comece(wb)
    aba_configurar(wb)
    aba_diario(wb, exemplo)
    aba_painel(wb, exemplo)
    aba_vale(wb)
    aba_listas(wb)
    wb.active = 3 if exemplo else 0
    wb.save(saida)


def bonus_manutencao(saida: Path):
    wb = Workbook()
    ws = wb.active
    ws.title = "Manutenção em Dia"
    titulo(ws, "MANUTENÇÃO EM DIA  •  nunca mais pare na rua", "Atualize o KM atual do seu veículo uma vez por semana. A planilha avisa o que está vencendo.", "G")
    ws["A4"] = "KM ATUAL DO VEÍCULO (olhe no painel)"
    ws["A4"].font = Font(bold=True, size=12)
    entrada(ws["B4"], 85000, "#,##0")
    cab = ["Item", "Trocar a cada (km)", "KM da última troca", "Próxima troca (km)", "Faltam (km)", "Situação", "Custo médio (R$)"]
    for i, t in enumerate(cab, start=1):
        c = ws.cell(row=6, column=i, value=t)
        c.font = Font(bold=True, color=BRANCO)
        c.fill = fill(VERDE)
        c.alignment = Alignment(wrap_text=True, horizontal="center")
    itens = [("Óleo do motor + filtro de óleo", 10000, 76000, 250), ("Filtro de ar", 15000, 72000, 60),
             ("Filtro de combustível", 20000, 70000, 70), ("Filtro de cabine (ar-condicionado)", 15000, 72000, 60),
             ("Pastilhas de freio", 30000, 62000, 250), ("Discos de freio", 60000, 40000, 450),
             ("Pneus", 40000, 55000, 1600), ("Alinhamento e balanceamento", 10000, 74000, 120),
             ("Velas de ignição", 30000, 60000, 180), ("Correia dentada", 60000, 30000, 700),
             ("Fluido de freio", 20000, 70000, 120), ("Líquido de arrefecimento", 40000, 50000, 150),
             ("Bateria", 60000, 40000, 550), ("Amortecedores", 60000, 30000, 1200), ("Outro", 10000, None, 0)]
    for r, (nome, intervalo, ultima, custo) in enumerate(itens, start=7):
        ws[f"A{r}"] = nome
        entrada(ws[f"B{r}"], intervalo, "#,##0")
        entrada(ws[f"C{r}"], ultima, "#,##0")
        auto(ws[f"D{r}"], f'=IF(C{r}="","",C{r}+B{r})', "#,##0")
        auto(ws[f"E{r}"], f'=IF(C{r}="","",D{r}-$B$4)', "#,##0;[Red]-#,##0")
        auto(ws[f"F{r}"], f'=IF(C{r}="","Preencha a última troca",IF(E{r}<=0,"TROCAR JÁ",IF(E{r}<=1500,"EM BREVE","OK")))')
        entrada(ws[f"G{r}"], custo, BRL)
    last = 6 + len(itens)
    ws.conditional_formatting.add(f"F7:F{last}", FormulaRule(formula=['$F7="TROCAR JÁ"'], fill=fill("FECACA"), font=Font(color="991B1B", bold=True)))
    ws.conditional_formatting.add(f"F7:F{last}", FormulaRule(formula=['$F7="EM BREVE"'], fill=fill("FEF08A"), font=Font(color="854D0E", bold=True)))
    ws.conditional_formatting.add(f"F7:F{last}", FormulaRule(formula=['$F7="OK"'], fill=fill("BBF7D0"), font=Font(color="166534", bold=True)))
    ws[f"A{last+2}"] = "Itens para trocar já"
    auto(ws[f"B{last+2}"], f'=COUNTIF(F7:F{last},"TROCAR JÁ")', "0", True)
    ws[f"A{last+3}"] = "Itens que vencem em breve"
    auto(ws[f"B{last+3}"], f'=COUNTIF(F7:F{last},"EM BREVE")', "0", True)
    ws[f"A{last+4}"] = "Separe este valor para as próximas trocas"
    auto(ws[f"B{last+4}"], f'=SUMIF(F7:F{last},"TROCAR JÁ",G7:G{last})+SUMIF(F7:F{last},"EM BREVE",G7:G{last})', BRL, True)
    ws[f"A{last+6}"] = "Os intervalos são médias. Confira no manual do seu veículo e ajuste a coluna B."
    ws[f"A{last+6}"].font = Font(italic=True, size=9, color="6B7280")
    for col, w in zip("ABCDEFG", [38, 14, 15, 16, 12, 22, 15]):
        ws.column_dimensions[col].width = w
    ws.sheet_view.showGridLines = False

    h = wb.create_sheet("Histórico")
    titulo(h, "HISTÓRICO  •  tudo que você já gastou no veículo", None, "F")
    for i, t in enumerate(["Data", "Item / serviço", "KM", "Valor (R$)", "Oficina / loja", "Observação"], start=1):
        c = h.cell(row=4, column=i, value=t)
        c.font = Font(bold=True, color=BRANCO)
        c.fill = fill(VERDE)
    for r in range(5, 305):
        for col, fmt in zip("ABCDEF", [DATA, None, "#,##0", BRL, None, None]):
            entrada(h[f"{col}{r}"], None, fmt)
            h[f"{col}{r}"].font = Font(color="111827")
    h["H4"] = "Total gasto"
    h["H4"].font = Font(bold=True)
    auto(h["I4"], "=SUM(D5:D304)", BRL, True)
    h["H5"] = "Gasto este ano"
    auto(h["I5"], "=SUMPRODUCT((YEAR(A5:A304)=YEAR(TODAY()))*(A5:A304<>\"\")*D5:D304)", BRL, True)
    for col, w in zip("ABCDEFGHI", [12, 32, 10, 14, 22, 30, 3, 16, 16]):
        h.column_dimensions[col].width = w
    h.freeze_panes = "A5"
    wb.save(saida)


if __name__ == "__main__":
    out = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
    out.mkdir(parents=True, exist_ok=True)
    planilha_principal(out / "Quanto-Sobra-Planilha.xlsx", exemplo=False)
    planilha_principal(out / "Quanto-Sobra-Planilha-EXEMPLO.xlsx", exemplo=True)
    bonus_manutencao(out / "Bonus-Manutencao-em-Dia.xlsx")
    print("ok")
