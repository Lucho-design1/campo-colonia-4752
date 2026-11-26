#!/usr/bin/env python3
"""
CRM Local de Compradores - Campo 115 ha Colonia
Gestión autónoma, privada y determinista sin servicios de pago.
"""

import sys
import os
import sqlite3
import argparse
import csv
import json
import urllib.parse
from datetime import datetime, timedelta

DB_PATH = os.path.join(os.path.dirname(__file__), "leads.db")

STAGES = [
    "NUEVO",
    "CONTACTADO",
    "CALIFICADO",
    "VISITA_AGENDADA",
    "VISITA_REALIZADA",
    "OFERTA",
    "RESERVA",
    "ESCRITURA",
    "DESCARTADO"
]

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    with conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS leads (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                phone TEXT NOT NULL,
                email TEXT NOT NULL,
                country TEXT DEFAULT 'Uruguay',
                profile TEXT DEFAULT 'Comprador Directo',
                budget_usd REAL DEFAULT 0.0,
                stage TEXT DEFAULT 'NUEVO',
                score INTEGER DEFAULT 0,
                notes TEXT DEFAULT '',
                source TEXT DEFAULT 'Web',
                next_action TEXT DEFAULT '',
                next_action_date TEXT DEFAULT '',
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL,
                UNIQUE(phone),
                UNIQUE(email)
            )
        """)
        conn.execute("""
            CREATE TABLE IF NOT EXISTS interactions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                lead_id INTEGER NOT NULL,
                type TEXT NOT NULL,
                details TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY(lead_id) REFERENCES leads(id)
            )
        """)
    return conn

def calculate_score(profile, budget_usd, stage, country):
    score = 10
    if profile in ["Comprador Directo", "Inversor"]:
        score += 25
    elif profile == "Inmobiliaria / Asesor":
        score += 15

    if budget_usd >= 862500:
        score += 35
    elif budget_usd >= 500000:
        score += 20
    elif budget_usd > 0:
        score += 10

    if stage in ["VISITA_AGENDADA", "VISITA_REALIZADA"]:
        score += 20
    elif stage in ["OFERTA", "RESERVA"]:
        score += 40

    if country and country.lower() in ["uruguay", "argentina", "brasil", "brazil"]:
        score += 10

    return min(score, 100)

def add_lead(name, phone, email, country='Uruguay', profile='Comprador Directo', budget=0.0, notes='', source='Manual'):
    conn = get_db()
    now = datetime.utcnow().isoformat()
    score = calculate_score(profile, budget, "NUEVO", country)
    next_date = (datetime.utcnow() + timedelta(days=1)).strftime("%Y-%m-%d")

    try:
        with conn:
            cur = conn.execute("""
                INSERT INTO leads (name, phone, email, country, profile, budget_usd, stage, score, notes, source, next_action, next_action_date, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, 'NUEVO', ?, ?, ?, 'Contactar para primer relevamiento', ?, ?, ?)
            """, (name, phone, email, country, profile, budget, score, notes, source, next_date, now, now))
            lead_id = cur.lastrowid
            conn.execute("""
                INSERT INTO interactions (lead_id, type, details, created_at)
                VALUES (?, 'ALTA', 'Lead registrado en el sistema', ?)
            """, (lead_id, now))
            print(f"✅ Lead registrado exitosamente con ID: {lead_id} (Score inicial: {score}/100)")
            return lead_id
    except sqlite3.IntegrityError:
        print(f"⚠️ El lead con teléfono {phone} o correo {email} ya existe en el CRM.")
        return None

def update_stage(lead_id, new_stage, note=''):
    if new_stage not in STAGES:
        print(f"❌ Etapa '{new_stage}' inválida. Etapas permitidas: {', '.join(STAGES)}")
        return False

    conn = get_db()
    now = datetime.utcnow().isoformat()
    with conn:
        lead = conn.execute("SELECT * FROM leads WHERE id = ?", (lead_id,)).fetchone()
        if not lead:
            print(f"❌ Lead {lead_id} no encontrado.")
            return False

        new_score = calculate_score(lead['profile'], lead['budget_usd'], new_stage, lead['country'])
        conn.execute("""
            UPDATE leads
            SET stage = ?, score = ?, updated_at = ?
            WHERE id = ?
        """, (new_stage, new_score, now, lead_id))

        interaction_msg = f"Cambio de etapa: {lead['stage']} -> {new_stage}."
        if note:
            interaction_msg += f" Nota: {note}"

        conn.execute("""
            INSERT INTO interactions (lead_id, type, details, created_at)
            VALUES (?, 'ETAPA', ?, ?)
        """, (lead_id, interaction_msg, now))
        print(f"✅ Lead {lead_id} actualizado a etapa '{new_stage}' (Score recalculado: {new_score}/100)")
        return True

def list_leads(stage=None):
    conn = get_db()
    query = "SELECT id, name, phone, email, country, profile, stage, score, next_action_date FROM leads"
    params = ()
    if stage:
        query += " WHERE stage = ?"
        params = (stage,)
    query += " ORDER BY score DESC, id ASC"

    rows = conn.execute(query, params).fetchall()
    print(f"\n📋 Total leads: {len(rows)}")
    print("-" * 85)
    print(f"{'ID':<4} | {'Nombre':<20} | {'Teléfono':<15} | {'Etapa':<16} | {'Score':<6} | {'Próx. Acción'}")
    print("-" * 85)
    for r in rows:
        print(f"{r['id']:<4} | {r['name'][:20]:<20} | {r['phone'][:15]:<15} | {r['stage']:<16} | {r['score']:<6} | {r['next_action_date']}")
    print("-" * 85 + "\n")

def generate_wa_link(lead_id, template_type='saludo'):
    conn = get_db()
    lead = conn.execute("SELECT * FROM leads WHERE id = ?", (lead_id,)).fetchone()
    if not lead:
        print(f"❌ Lead {lead_id} no encontrado.")
        return

    name = lead['name'].split()[0]
    clean_phone = "".join(c for c in lead['phone'] if c.isdigit())
    if not clean_phone.startswith("598") and len(clean_phone) == 8:
        clean_phone = "598" + clean_phone

    templates = {
        'saludo': f"Hola {name}, un gusto saludarte. Te escribe Luciano Benech respecto al campo de 115 ha en Colonia (Paraje Tres Esquinas, USD 862.500). Podés ver la presentación completa y fotos en https://fastidious-klepon-6ab494.netlify.app ¿Te gustaría que coordinemos una llamada o visita?",
        'visita': f"Hola {name}, coordinamos la visita técnica para recorrer las 115 ha en Tres Esquinas. ¿Te viene bien este jueves o sábado por la mañana para encontrarnos en Rosario?",
        'documentos': f"Hola {name}, te adjunto la documentación catastral y los índices CONEAT 97 del campo en Colonia para que pueda ser evaluado por tu equipo o escribano."
    }

    msg = templates.get(template_type, templates['saludo'])
    encoded_msg = urllib.parse.quote(msg)
    link = f"https://wa.me/{clean_phone}?text={encoded_msg}"
    print(f"\n📱 Enlace directo de WhatsApp para {lead['name']}:\n{link}\n")
    return link

def import_csv(file_path):
    if not os.path.exists(file_path):
        print(f"❌ Archivo CSV no encontrado: {file_path}")
        return

    count = 0
    with open(file_path, mode='r', encoding='utf-8', errors='ignore') as f:
        reader = csv.DictReader(f)
        for row in reader:
            name = row.get('name') or row.get('nombre') or 'Interesado Web'
            phone = row.get('phone') or row.get('telefono') or ''
            email = row.get('email') or row.get('correo') or ''
            country = row.get('country') or row.get('pais') or 'Uruguay'
            profile = row.get('profile') or row.get('perfil') or 'Comprador Directo'
            notes = row.get('message') or row.get('notas') or ''

            if phone and email:
                if add_lead(name, phone, email, country, profile, 0.0, notes, 'CSV_Import'):
                    count += 1
    print(f"✅ Total importados: {count}")

def export_csv(output_path):
    conn = get_db()
    rows = conn.execute("SELECT * FROM leads ORDER BY id ASC").fetchall()
    if not rows:
        print("⚠️ No hay leads para exportar.")
        return

    with open(output_path, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(rows[0].keys())
        for r in rows:
            writer.writerow(list(r))
    print(f"✅ Exportados {len(rows)} leads a {output_path}")

def main():
    parser = argparse.ArgumentParser(description="CRM Local de Compradores - Campo 115 ha Colonia")
    subparsers = parser.add_subparsers(dest="command")

    # Add
    p_add = subparsers.add_parser("add", help="Registrar nuevo lead")
    p_add.add_argument("--name", required=True)
    p_add.add_argument("--phone", required=True)
    p_add.add_argument("--email", required=True)
    p_add.add_argument("--country", default="Uruguay")
    p_add.add_argument("--profile", default="Comprador Directo")
    p_add.add_argument("--budget", type=float, default=0.0)
    p_add.add_argument("--notes", default="")

    # List
    p_list = subparsers.add_parser("list", help="Listar leads")
    p_list.add_argument("--stage", choices=STAGES, default=None)

    # Stage
    p_stage = subparsers.add_parser("stage", help="Cambiar etapa de lead")
    p_stage.add_argument("id", type=int)
    p_stage.add_argument("new_stage", choices=STAGES)
    p_stage.add_argument("--note", default="")

    # WA
    p_wa = subparsers.add_parser("wa", help="Generar enlace de WhatsApp con mensaje precargado")
    p_wa.add_argument("id", type=int)
    p_wa.add_argument("--template", choices=['saludo', 'visita', 'documentos'], default='saludo')

    # Import / Export
    p_imp = subparsers.add_parser("import-csv", help="Importar leads desde CSV")
    p_imp.add_argument("file")

    p_exp = subparsers.add_parser("export-csv", help="Exportar leads a CSV")
    p_exp.add_argument("file")

    args = parser.parse_args()
    if not args.command:
        parser.print_help()
        return

    if args.command == "add":
        add_lead(args.name, args.phone, args.email, args.country, args.profile, args.budget, args.notes)
    elif args.command == "list":
        list_leads(args.stage)
    elif args.command == "stage":
        update_stage(args.id, args.new_stage, args.note)
    elif args.command == "wa":
        generate_wa_link(args.id, args.template)
    elif args.command == "import-csv":
        import_csv(args.file)
    elif args.command == "export-csv":
        export_csv(args.file)

if __name__ == "__main__":
    main()
