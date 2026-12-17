"""Extrae los horarios de clases de los Excel de la FP-UNA a un CSV chico.

Uso: python3 scripts/extraer-horarios.py salida.csv planilla.xlsx [otra.xlsx ...]

Los Excel salen de https://www.pol.una.py/academico/horarios-de-clases-y-examenes/ (una hoja por
carrera). Se guarda una fila por sección: carrera (la hoja), plan, énfasis, semestre, asignatura,
turno, sección y el horario de cada día como "HH:MM-HH:MM" (varios rangos separados por " "). Las
filas sin horario son materias que ese período solo tienen examen final (las marcadas con (*)).
"""

import csv
import re
import sys

import openpyxl

DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
COLS = ['Asignatura', 'Sem/Grupo', 'Enfasis', 'Plan', 'Turno', 'Sección']
RANGE = re.compile(r'(\d{1,2})[:.](\d{2})\s*(?:-|a|)\s*(\d{1,2})[:.](\d{2})')


def text(v):
    return re.sub(r'\s+', ' ', str(v)).strip() if v is not None else ''


def number(v):
    """'2008.0' → '2008'; deja el resto igual."""
    return re.sub(r'^(\d+)\.0$', r'\1', v)


def ranges(v):
    found = RANGE.findall(text(v))
    if text(v) and not found:
        raise ValueError(f'horario que no se entiende: {v!r}')
    return ' '.join(f'{int(a):02}:{b}-{int(c):02}:{d}' for a, b, c, d in found)


def rows(path):
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    for ws in wb.worksheets:
        head = None
        for row in ws.iter_rows(values_only=True):
            row = [text(v) for v in row]
            if head is None:
                if 'Asignatura' in row and 'Lunes' in row:
                    head = {k: row.index(k) for k in COLS + DAYS if k in row}
                continue
            get = lambda k: row[head[k]] if k in head and head[k] < len(row) else ''
            if not get('Asignatura'):
                continue
            name = re.sub(r'\s*\(\*+\)\s*', ' ', get('Asignatura')).strip()
            try:
                days = [ranges(get(d)) for d in DAYS]
            except ValueError as e:
                sys.exit(f'{path}, hoja {ws.title}, {name}: {e}')
            yield [ws.title, number(get('Plan')), get('Enfasis').strip('- '), number(get('Sem/Grupo')),
                   name, get('Turno'), get('Sección'), *days]


def main():
    out, *paths = sys.argv[1:]
    seen = set()
    with open(out, 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f, lineterminator='\n')
        w.writerow(['carrera', 'plan', 'enfasis', 'semestre', 'asignatura', 'turno', 'seccion',
                    'lun', 'mar', 'mie', 'jue', 'vie', 'sab'])
        for path in paths:
            for r in rows(path):
                if tuple(r) not in seen:
                    seen.add(tuple(r))
                    w.writerow(r)


if __name__ == '__main__':
    main()
