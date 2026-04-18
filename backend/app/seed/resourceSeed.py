from app.extensions import db
from app.models.resource import Resource, ResourceCategory, ResourceStatus

def seed_resources():
    if Resource.query.first():
        print("Seed já executado, pulando...")
        return


    resources = [
        Resource(name="Servidor Mainframe WayneTech X-9",          category=ResourceCategory.EQUIPMENT, serial_number="WT-EQ-001", location="Torre Wayne — Subsolo B2",          notes="Processamento de dados críticos da corporação",  responsible_id=7),
        Resource(name="Estação de Análise Forense",                 category=ResourceCategory.EQUIPMENT, serial_number="WT-EQ-002", location="Laboratório Central — Andar 12",    notes="Análise de amostras e materiais avançados",       responsible_id=7),
        Resource(name="Drone de Vigilância Aérea WD-7",             category=ResourceCategory.EQUIPMENT, serial_number="WT-EQ-003", location="Hangar Norte",                      notes="Alcance de 80km, câmera térmica integrada",       responsible_id=4),
        Resource(name="Impressora 3D de Ligas Metálicas",           category=ResourceCategory.EQUIPMENT, serial_number="WT-EQ-004", location="Fábrica — Setor D",                 notes="Produção de componentes em titânio e kevlar",     responsible_id=7),
        Resource(name="Supercomputador de Reconhecimento Facial",   category=ResourceCategory.EQUIPMENT, serial_number="WT-EQ-005", location="Centro de Operações — Andar 40",    notes="Processamento de 10 milhões de faces por segundo",responsible_id=4),
        Resource(name="Gerador de Pulso Eletromagnético",           category=ResourceCategory.EQUIPMENT, serial_number="WT-EQ-006", location="Depósito Restrito — B3",            notes="Uso exclusivo autorizado por Wayne",               responsible_id=9),
        Resource(name="Escâner Molecular WayneLab S3",              category=ResourceCategory.EQUIPMENT, serial_number="WT-EQ-007", location="Laboratório Químico — Andar 8",     notes="Identificação de compostos em nível atômico",     responsible_id=7),
        Resource(name="Câmera Infravermelha de Longo Alcance",      category=ResourceCategory.EQUIPMENT, serial_number="WT-EQ-008", location="Cobertura — Torre Wayne",           notes="Alcance de 15km, resolução 8K",                   responsible_id=10),
        Resource(name="Servidor de Criptografia Quântica",          category=ResourceCategory.EQUIPMENT, serial_number="WT-EQ-009", location="Bunker de Dados — B4",              notes="Comunicações criptografadas entre unidades",      responsible_id=9),
        Resource(name="Braço Robótico Industrial WR-22",            category=ResourceCategory.EQUIPMENT, serial_number="WT-EQ-010", location="Fábrica — Linha de Montagem 3",     notes="Montagem de componentes sensíveis",               responsible_id=7),

        Resource(name="Helicóptero Wayne AW-139",                   category=ResourceCategory.VEHICLE,   serial_number="WT-VH-001", location="Heliponto — Cobertura Torre Wayne",  notes="Transporte executivo e evacuação de emergência",  responsible_id=6),
        Resource(name="Jato Particular Gulfstream G700",            category=ResourceCategory.VEHICLE,   serial_number="WT-VH-002", location="Aeroporto Internacional de Gotham",  notes="Viagens intercontinentais da diretoria",          responsible_id=6),
        Resource(name="Veículo Blindado Terrestre WB-1",            category=ResourceCategory.VEHICLE,   serial_number="WT-VH-003", location="Garagem Segura — Subsolo 1",         notes="Blindagem nível VPAM 10, motor elétrico silencioso", responsible_id=9),
        Resource(name="Lancha de Patrulha Rio Gotham",              category=ResourceCategory.VEHICLE,   serial_number="WT-VH-004", location="Doca Privada — Porto de Gotham",     notes="Patrulha das instalações fluviais",               responsible_id=3),
        Resource(name="Van de Transporte de Valores WT-V3",         category=ResourceCategory.VEHICLE,   serial_number="WT-VH-005", location="Garagem Logística — Andar B1",       notes="Transporte de equipamentos sigilosos entre unidades", responsible_id=6),
        Resource(name="Moto Elétrica Wayne EV-R",                   category=ResourceCategory.VEHICLE,   serial_number="WT-VH-006", location="Garagem Segura — Subsolo 1",         notes="Uso do time de resposta rápida",                  responsible_id=3),
        Resource(name="Submarino de Inspeção Wayne Sub-4",          category=ResourceCategory.VEHICLE,   serial_number="WT-VH-007", location="Doca Submersa — Instalação Offshore", notes="Inspeção de cabos e dutos subaquáticos",          responsible_id=3),
        Resource(name="Caminhão de Resposta a Emergências",         category=ResourceCategory.VEHICLE,   serial_number="WT-VH-008", location="Base de Operações Sul",               notes="Equipado com gerador, ferramentas e kit médico",  responsible_id=6),

        Resource(name="Sistema de CFTV Wayne SecureVision 360",     category=ResourceCategory.SECURITY_DEVICE, serial_number="WT-SEC-001", location="Central de Segurança — Andar 2",          notes="Cobertura total da Torre Wayne, 480 câmeras",             responsible_id=10),
        Resource(name="Controle de Acesso Biométrico — Retina",     category=ResourceCategory.SECURITY_DEVICE, serial_number="WT-SEC-002", location="Entrada Principal — Todos os Andares",    notes="Acesso liberado apenas para funcionários cadastrados",    responsible_id=8),
        Resource(name="Sistema Antidrone WayneSky Shield",          category=ResourceCategory.SECURITY_DEVICE, serial_number="WT-SEC-003", location="Cobertura — Torre Wayne",                 notes="Neutralização de drones não autorizados no perímetro",   responsible_id=10),
        Resource(name="Detector de Explosivos DE-X5",               category=ResourceCategory.SECURITY_DEVICE, serial_number="WT-SEC-004", location="Recepção — Torre Wayne",                  notes="Detecção de traços químicos em bagagens e pessoas",       responsible_id=8),
        Resource(name="Cofre Biométrico de Alta Segurança",         category=ResourceCategory.SECURITY_DEVICE, serial_number="WT-SEC-005", location="Sala-Cofre — Subsolo B3",                 notes="Armazenamento de documentos e materiais classificados",   responsible_id=9),
        Resource(name="Sensor de Movimento Perimetral — Laser",     category=ResourceCategory.SECURITY_DEVICE, serial_number="WT-SEC-006", location="Perímetro Externo — Torre Wayne",         notes="Cobertura 360° com alarme silencioso",                    responsible_id=10),
        Resource(name="Sistema de Jamming de Comunicações",         category=ResourceCategory.SECURITY_DEVICE, serial_number="WT-SEC-007", location="Sala de Reuniões Executiva — Andar 50",   notes="Bloqueio de sinais durante reuniões confidenciais",       responsible_id=9),
        Resource(name="Firewall Físico WayneCyber FW-1",            category=ResourceCategory.SECURITY_DEVICE, serial_number="WT-SEC-008", location="Bunker de Dados — B4",                    notes="Isolamento físico da rede interna",                       responsible_id=4),
        Resource(name="Rastreador GPS Veicular Oculto",             category=ResourceCategory.SECURITY_DEVICE, serial_number="WT-SEC-009", location="Garagem Segura — Subsolo 1",              notes="Instalado em todos os veículos da frota",                 responsible_id=1),
        Resource(name="Kit de Comunicação Criptografada Portátil",  category=ResourceCategory.SECURITY_DEVICE, serial_number="WT-SEC-010", location="Almoxarifado de Segurança",               notes="Distribuído ao time de resposta em campo",                responsible_id=1),
    ]

    resources[2].send_to_maintenance()
    resources[5].deactivate()
    resources[9].send_to_maintenance()
    resources[13].send_to_maintenance()
    resources[16].deactivate()
    resources[22].send_to_maintenance()

    for resource in resources:
        db.session.add(resource)

    db.session.commit()
    print(f"✓ {len(resources)} recursos da Wayne Industries inseridos com sucesso.")


if __name__ == "__main__":
    seed_resources()