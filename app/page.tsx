/* eslint-disable @next/next/no-img-element */

const services = [
  {
    title: "Interim Security Management",
    description:
      "Dirección, coordinación y soporte operativo para ampliar sus equipos de seguridad con perfiles expertos integrados en la organización.",
    points: [
      "Gobierno de la seguridad corporativa",
      "Gestión de proveedores, SLA y KPI",
      "Auditorías internas y normalización",
    ],
    domain: "www.OnePlusSeguridad.es",
  },
  {
    title: "Ciberseguridad",
    description:
      "Oficina técnica para riesgo tecnológico, normativa, análisis de proyectos y seguimiento de vulnerabilidades.",
    points: [
      "Políticas y cuerpo normativo",
      "ENS, infraestructuras críticas y compliance",
      "Interlocución con negocio, CERT y áreas técnicas",
    ],
    domain: "www.OfitecSeguridad.es",
  },
  {
    title: "Control / Calidad de Proveedores",
    description:
      "Supervisión independiente de contratos, servicios e instalaciones para asegurar cumplimiento, calidad y continuidad.",
    points: [
      "Auditorías de vigilancia, PCI y auxiliares",
      "Inspección periódica de contratas",
      "Apoyo en certificaciones y preauditorías",
    ],
    domain: "www.FacilityControl.es",
  },
  {
    title: "Gestión de Riesgos",
    description:
      "Análisis integral de amenazas y medidas mitigadoras para proteger operaciones, personas, activos e información.",
    points: [
      "Seguridad física",
      "Seguridad de la información",
      "Riesgos laborales y medioambiente",
    ],
    domain: "Riesgos integrales",
  },
  {
    title: "Seguridad Ambiental",
    description:
      "Prevención, contingencia y cumplimiento para reducir la exposición de la empresa ante daños medioambientales.",
    points: [
      "Evaluación de riesgos ambientales",
      "Planes de prevención y contingencia",
      "Auditorías y gestión de residuos peligrosos",
    ],
    domain: "www.RiesgosMedioambientales.es",
  },
  {
    title: "Facilities",
    description:
      "Gestión y coordinación integral de servicios para optimizar el gasto y elevar el control operativo.",
    points: [
      "Seguridad, auxiliares y conserjería",
      "Limpieza, mantenimiento y jardinería",
      "Coordinación de servicios recurrentes",
    ],
    domain: "www.cspservicios.es",
  },
];

const strengths = [
  "Soluciones personalizadas para cada cliente",
  "Experiencia en seguridad y facilities",
  "Acompañamiento desde diagnóstico hasta seguimiento",
  "Capacidad de interlocución con dirección, negocio y proveedores",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f7f8] text-[#101427]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#090d2b]/92 backdrop-blur">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#inicio" className="flex items-center gap-3" aria-label="CSP Group">
            <img
              src="/csp-mark.png"
              alt=""
              className="h-11 w-11"
            />
            <span className="text-base font-semibold text-white">CSP Group</span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-white/78 md:flex">
            <a href="#quienes-somos" className="transition hover:text-white">
              Quienes somos
            </a>
            <a href="#servicios" className="transition hover:text-white">
              Servicios
            </a>
            <a href="#clientes" className="transition hover:text-white">
              Clientes
            </a>
            <a href="#contacto" className="transition hover:text-white">
              Contacto
            </a>
          </div>
          <a
            href="mailto:info@grupocsp.es"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-[#fb4f14] px-4 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(251,79,20,0.24)] transition hover:bg-[#e84610]"
          >
            Contactar
          </a>
        </nav>
      </header>

      <section
        id="inicio"
        className="relative overflow-hidden bg-[#090d2b] pt-24 text-white"
      >
        <div className="absolute inset-y-0 right-0 hidden w-[32%] bg-[#fb4f14] lg:block" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-8 sm:px-8 lg:min-h-[520px] lg:grid-cols-[1.05fr_0.95fr] lg:pb-14 lg:pt-0">
          <div className="relative z-10 max-w-3xl">
            <p className="mb-5 inline-flex rounded-lg border border-white/18 px-3 py-2 text-sm font-medium text-white/82">
              Consultoría de seguridad y facilities
            </p>
            <h1 className="text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              CSP Group
            </h1>
            <p className="mt-6 max-w-2xl text-2xl font-medium text-[#fb4f14] sm:text-3xl">
              Gestionamos su seguridad
            </p>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/76">
              Soluciones integrales y personalizadas para proteger operaciones,
              mejorar el control de proveedores y coordinar servicios críticos
              con rigor técnico.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#servicios"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-[#fb4f14] px-6 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(251,79,20,0.28)] transition hover:bg-[#e84610]"
              >
                Ver servicios
              </a>
              <a
                href="#quienes-somos"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-white/24 px-6 text-sm font-semibold text-white transition hover:border-white/55"
              >
                Conocer enfoque
              </a>
            </div>
          </div>

          <div className="relative z-10 mx-auto hidden w-full max-w-[440px] items-center justify-center md:flex lg:justify-end">
            <div className="brand-lockup relative flex aspect-square w-full max-w-[410px] items-center justify-center">
              <img
                src="/csp-logo.png"
                alt="CSP Group"
                className="relative z-10 w-[72%] max-w-[310px] drop-shadow-[0_22px_44px_rgba(0,0,0,0.24)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="quienes-somos" className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr]">
          <div>
            <p className="section-kicker">Quienes somos</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-[#101427] sm:text-5xl">
              Seguridad corporativa con criterio, control y continuidad.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-[#4b5565]">
            <p>
              CSP Group inició su actividad para ofrecer consultoría y asesoría
              técnica en seguridad. Desde entonces ha consolidado una reputación
              basada en la excelencia, el compromiso y la capacidad de adaptar
              cada solución a las necesidades reales del cliente.
            </p>
            <p>
              Su portfolio reúne servicios especializados de gestión integral
              de la seguridad y facilities, desde el análisis de riesgos hasta
              la supervisión de proveedores, la ciberseguridad y el soporte a
              direcciones corporativas.
            </p>
            <div className="grid gap-3 pt-4 sm:grid-cols-2">
              {strengths.map((item) => (
                <div
                  key={item}
                  className="flex min-h-20 items-center rounded-lg border border-[#e3e7ee] bg-[#f8fafc] px-4 py-3 text-base font-medium text-[#17213a]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="bg-[#eef2f6] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="section-kicker">Portfolio de servicios</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-[#101427] sm:text-5xl">
              Especialistas para cada punto sensible de la operación.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="flex min-h-[365px] flex-col rounded-lg border border-[#dce2ea] bg-white p-6 shadow-[0_18px_44px_rgba(16,20,39,0.06)]"
              >
                <div className="mb-6 h-1.5 w-16 rounded-lg bg-[#fb4f14]" />
                <h3 className="text-2xl font-semibold leading-tight text-[#101427]">
                  {service.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-[#5d6676]">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-3 text-sm font-medium text-[#26334d]">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-lg bg-[#293f99]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-8 text-sm font-semibold text-[#293f99]">
                  {service.domain}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="clientes" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
            <div>
              <p className="section-kicker">Clientes</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight text-[#101427] sm:text-5xl">
                Experiencia en proyectos y servicios para organizaciones de
                primer nivel.
              </h2>
            </div>
            <div className="rounded-lg border border-[#e3e7ee] bg-[#f8fafc] p-5">
              <img
                src="/csp-clientes.png"
                alt="Collage de clientes y organizaciones vinculadas a proyectos de profesionales de CSP Group"
                className="h-auto w-full rounded-lg bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#101427] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="section-kicker section-kicker-dark">Método CSP</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Una gestión cercana al terreno y clara para dirección.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Diagnóstico de situación y exposición al riesgo.",
              "Diseño de controles, procedimientos y planes de mejora.",
              "Coordinación con equipos internos y proveedores externos.",
              "Seguimiento continuo de cumplimiento, calidad e indicadores.",
            ].map((item, index) => (
              <div
                key={item}
                className="min-h-36 rounded-lg border border-white/14 bg-white/6 p-5"
              >
                <p className="text-sm font-semibold text-[#fb4f14]">
                  0{index + 1}
                </p>
                <p className="mt-5 text-base leading-7 text-white/82">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="bg-[#f6f7f8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 rounded-lg border border-[#e0e4ec] bg-white p-6 shadow-[0_22px_60px_rgba(16,20,39,0.08)] sm:p-10 lg:grid-cols-[1fr_0.7fr] lg:p-12">
            <div>
              <p className="section-kicker">Contacto</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight text-[#101427] sm:text-5xl">
                Hablemos de cómo gestionar su seguridad.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5d6676]">
                Contacte con CSP Group para ampliar información sobre servicios,
                necesidades concretas o una primera valoración.
              </p>
            </div>
            <div className="flex flex-col justify-center rounded-lg bg-[#090d2b] p-6 text-white">
              <p className="text-sm font-medium text-white/64">Email</p>
              <a
                href="mailto:info@grupocsp.es"
                className="mt-3 text-2xl font-semibold text-white transition hover:text-[#fb4f14]"
              >
                info@grupocsp.es
              </a>
              <a
                href="mailto:info@grupocsp.es"
                className="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-[#fb4f14] px-5 text-sm font-semibold text-white transition hover:bg-[#e84610]"
              >
                Enviar consulta
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
