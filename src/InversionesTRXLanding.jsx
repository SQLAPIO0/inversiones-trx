import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "./assets/logo-trx.png";
import { Wrench, Zap, Snowflake, ShieldCheck, Building2, Phone, Award, Clock, Shield, Users} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion } from "framer-motion";


export default function InversionesTRXLanding() {

    const [hours, setHours] = useState(0);
    useEffect(() => {
        let h = 0;
        const interval = setInterval(() => {
            if (h < 24) {
                h++;
                setHours(h);
            }
        }, 50);
        return () => clearInterval(interval);
    }, []);

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const [menuOpen, setMenuOpen] = useState(false);
    
    const services = [
      {
        title: "Mantenimiento preventivo",
        description:
          "Planes programados para oficinas, locales comerciales, edificios y espacios corporativos que reducen fallas, prolongan la vida útil de los equipos y optimizan el consumo energético.",
      },
      {
        title: "Mantenimiento correctivo",
        description:
          "Diagnóstico y reparación de fallas en sistemas de aire acondicionado residenciales, comerciales e industriales, con atención enfocada en continuidad operativa.",
      },
      {
        title: "Suministro de equipos y repuestos",
        description:
          "Venta y suministro de repuestos, materiales y equipos de climatización para reposición, expansión o actualización de sistemas existentes.",
      },
      {
        title: "Proyectos de instalación",
        description:
          "Diseño e instalación de soluciones de climatización para oficinas, comercios, locales y áreas industriales, adaptadas a la carga térmica y operación del cliente.",
      },
    ];
  
    const sectors = [
      "Oficinas corporativas",
      "Locales comerciales",
      "Centros de servicio",
      "Edificios administrativos",
      "Espacios residenciales",
      "Áreas industriales ligeras",
    ];
  
    const plans = [
      {
        name: "Plan Básico",
        features: [
          "Visitas programadas",
          "Limpieza general de unidad",
          "Revisión de conexiones eléctricas",
          "Chequeo de drenajes y filtros",
        ],
      },
      {
        name: "Plan Integral",
        features: [
          "Todo lo del plan básico",
          "Medición de presión y rendimiento",
          "Ajustes operativos",
          "Reporte técnico por visita",
        ],
      },
      {
        name: "Plan Corporativo",
        features: [
          "Atención para múltiples equipos",
          "Cronograma mensual o trimestral",
          "Prioridad en correctivos",
          "Soporte para oficinas y comercios",
        ],
      },
    ];
  
    return (
        <div className="min-h-screen bg-white text-slate-900">
          <header
                className={`sticky top-0 z-50 transition-all duration-300 ${
                    scrolled
                        ? "bg-white shadow-md border-b border-slate-200"
                        : "bg-white/95 backdrop-blur shadow-sm"
                }`}
            >
            <div className="w-full px-10 py-20 py-4 flex items-center justify-between">
      
                <a href="#" className="flex items-center gap-3">
      
                <img 
                  src={logo} 
                  alt="Inversiones TRX"
                  className="h-16 md:h-24 w-auto"
                />
      
                <div>
                  <p className="text-xl font-medium tracking-tight text-slate-900">
                    INVERSIONES TRX C.A
                  </p>
      
                  <p className="text-xs font-medium text-slate-500">
                    Climatización profesional para oficinas y comercios
                  </p>
                </div>
      
              </a>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
                    <a href="#servicios">Servicios</a>
                    <a href="#planes">Planes</a>
                    <a href="#sectores">Sectores</a>
                    <a href="#contacto">Contacto</a>
                </nav>
      
                <button
                className="md:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
                >
                {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

             </div>
          </header>

        {/* MENU MOVIL */}
          {menuOpen && (
            <div className="md:hidden bg-white border-b border-slate-200 px-6 pb-6 flex flex-col gap-4 text-lg">

                <a href="#servicios" onClick={() => setMenuOpen(false)}>Servicios</a>
                <a href="#planes" onClick={() => setMenuOpen(false)}>Planes</a>
                <a href="#sectores" onClick={() => setMenuOpen(false)}>Sectores</a>
                <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>

            </div>
        )}

        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-white to-slate-100" />
          <div className="relative w-full px-6 md:px-12 lg:px-20 py-20 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm text-cyan-800 mb-6">
                Servicios de suministro, mantenimiento e instalación HVAC
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
                Soluciones de aire acondicionado para <span className="text-cyan-700">oficinas, comercios y operaciones industriales</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 max-w-xl leading-8">
                En Inversiones TRX ofrecemos suministro de equipos y repuestos, mantenimiento preventivo y correctivo, así como proyectos de instalación para sistemas de climatización residenciales, comerciales e industriales.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="#contacto"
                  className="rounded-2xl bg-slate-900 px-6 py-3 text-white text-sm font-medium shadow-lg hover:scale-[1.02] transition"
                >
                  Solicitar cotización
                </a>
                <a
                  href="#servicios"
                  className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
                >
                  Ver servicios
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">

                {/* 24/7 */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="bg-cyan-100 p-3 rounded-xl mb-2">
                        <Zap className="text-cyan-700 w-6 h-6" />
                    </div>
                    <p className="text-xl font-bold">
                        {hours}/7
                    </p>
                    <p className="text-sm text-slate-500">
                        Respuesta técnica
                    </p>
                </div>

                {/* Preventivo */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="bg-cyan-100 p-3 rounded-xl mb-2">
                        <Wrench className="text-cyan-700 w-6 h-6" />
                    </div>
                    <p className="text-xl font-bold">
                        Preventivo
                    </p>
                    <p className="text-sm text-slate-500">
                        Planes programados
                    </p>
                </div>

                {/* HVAC */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="bg-cyan-100 p-3 rounded-xl mb-2">
                        <Snowflake className="text-cyan-700 w-6 h-6" />
                    </div>
                    <p className="text-xl font-bold">
                        HVAC
                    </p>
                    <p className="text-sm text-slate-500">
                        Residencial e industrial
                    </p>
                </div>
            </div>
</div>
  
            <div>
              <div className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-2xl">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                  <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Cobertura de servicio</p>
                  <h2 className="mt-3 text-3xl font-semibold leading-tight">
                    Continuidad operativa para tus espacios climatizados
                  </h2>
                  <div className="mt-8 space-y-4">
                    {[
                      "Diagnóstico técnico especializado",
                      "Corrección de fallas y reemplazo de componentes",
                      "Mantenimiento programado por contrato",
                      "Instalación y ampliación de sistemas",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-2xl bg-white/5 p-4">
                        <div className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                        <p className="text-sm text-slate-200">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="w-full px-10 py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Servicios</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Atención técnica integral en climatización</h2>
            <p className="mt-4 text-slate-600 leading-8">
              Desarrollamos soluciones orientadas a la operatividad, confiabilidad y rendimiento de sistemas de aire acondicionado en distintos tipos de instalaciones.
            </p>
          </div>
          <div className="mt-10 grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
                const icons = [Wrench, ShieldCheck, Building2, Wrench];
                const Icon = icons[index];
                return (
                    <motion.div
                        key={service.title}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className="mb-4 w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-50 group-hover:bg-cyan-100 transition">
                            <Icon className="text-cyan-700 w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold">
                            {service.title}
                        </h3>
                        <p className="mt-4 text-sm leading-7 text-slate-600">
                            {service.description}
                        </p>
                    </motion.div>
                );
            })}
          </div>
        </section>
        {/* PLANES */}
        <section id="planes" className="w-full px-10 py-20 bg-gradient-to-br from-cyan-50 via-white to-slate-100">
          <div className="w-full px-10 py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Planes de mantenimiento</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Programas diseñados para reducir fallas y costos operativos</h2>
            </div>
            <div className="mt-10 grid lg:grid-cols-3 gap-6">
            {plans.map((plan, index) => {
                const icons = [ShieldCheck, Wrench, Building2];
                const Icon = icons[index];
                return (
                    <div key={plan.name} className="rounded-[1.75rem] bg-white p-8 shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className="mb-5 w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-50">
                            <Icon className="text-cyan-700 w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold">
                            {plan.name}
                        </h3>
                        <ul className="mt-6 space-y-4">
                            {plan.features.map((feature) => (
                                <li key={feature} className="flex gap-3 text-slate-600">
                                    <span className="mt-2 h-2 w-2 rounded-full bg-cyan-600" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                );
            })}
            </div>
          </div>
        </section>
        {/* SECTORES */}
        <section id="sectores" className="w-full px-10 py-20 grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Sectores atendidos</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Servicios adaptados a cada operación</h2>
            <p className="mt-4 text-slate-600 leading-8">
              Atendemos requerimientos técnicos para espacios que dependen de un sistema de climatización confiable, eficiente y correctamente mantenido.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
          {sectors.map((sector) => (
                <div key={sector} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-5 bg-white shadow-sm hover:shadow-md transition">
                    <Building2 className="w-5 h-5 text-cyan-700" />
                    <span className="text-slate-700 font-medium">
                        {sector}
                    </span>
                </div>
            ))}
          </div>
        </section>

        {/* POR QUE ELEGIRNOS */}
        <section id="planes" className="w-full px-10 py-20 bg-gradient-to-br from-cyan-50 via-white to-slate-100">
            <div className="w-full px-10 py-20">
                <div className="text-center max-w-2xl mx-auto">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
                        Por qué elegirnos
                    </p>
                    <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
                        Experiencia técnica y servicio confiable
                    </h2>
                    <p className="mt-4 text-slate-600">
                        Nuestro equipo combina experiencia técnica, atención rápida y soluciones
                        eficientes para garantizar el funcionamiento continuo de sus sistemas
                        de climatización.
                    </p>
                </div>
                <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Experiencia */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 text-center hover:shadow-lg transition">
                        <div className="bg-cyan-100 p-3 rounded-xl inline-block">
                            <Award className="text-cyan-700 w-6 h-6"/>
                        </div>
                        <h3 className="mt-4 font-semibold text-lg">
                            Experiencia técnica
                        </h3>
                        <p className="text-sm text-slate-600 mt-2">
                            Técnicos especializados en sistemas de climatización residencial,
                            comercial e industrial.
                        </p>
                    </div>
                    {/* Respuesta */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 text-center hover:shadow-lg transition">
                        <div className="bg-cyan-100 p-3 rounded-xl inline-block">
                            <Clock className="text-cyan-700 w-6 h-6"/>
                            </div>
                            <h3 className="mt-4 font-semibold text-lg">
                                Respuesta rápida
                            </h3>
                            <p className="text-sm text-slate-600 mt-2">
                                Atención oportuna para diagnósticos, mantenimiento y reparaciones.
                            </p>
                        </div>
                    {/* Seguridad */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 text-center hover:shadow-lg transition">
                        <div className="bg-cyan-100 p-3 rounded-xl inline-block">
                            <Shield className="text-cyan-700 w-6 h-6"/>
                        </div>
                        <h3 className="mt-4 font-semibold text-lg">
                            Servicio confiable
                        </h3>
                        <p className="text-sm text-slate-600 mt-2">
                            Procedimientos técnicos orientados a seguridad y continuidad
                            operativa.
                        </p>
                    </div>
                    {/* Clientes */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 text-center hover:shadow-lg transition">
                        <div className="bg-cyan-100 p-3 rounded-xl inline-block">
                            <Users className="text-cyan-700 w-6 h-6"/>
                        </div>
                        <h3 className="mt-4 font-semibold text-lg">
                            Clientes satisfechos
                        </h3>
                        <p className="text-sm text-slate-600 mt-2">
                            Empresas, comercios y oficinas que confían en nuestras soluciones
                            HVAC.
                        </p>
                    </div>
                </div>
            </div>
        </section>
        {/* VALOR TRX */}
        <section className="bg-slate-900 text-white">
          <div className="w-full px-10 py-20 grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">Valor TRX</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Soporte técnico, suministro y ejecución en un solo aliado</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Evaluación técnica en sitio",
                "Atención para equipos unitarios y sistemas mayores",
                "Reposición de componentes y repuestos",
                "Ejecución de proyectos de instalación",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* CONTACTO */}
        <section id="contacto" className="w-full px-10 py-20">
          <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-cyan-50 to-white p-8 md:p-12 shadow-sm">
            <div className="grid lg:grid-cols-2 gap-10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Contacto</p>
                <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Solicita una evaluación o cotización</h2>
                <p className="mt-4 text-slate-600 leading-8">
                  Cuéntanos qué tipo de sistema necesitas mantener, reparar, instalar o actualizar y prepararemos una propuesta ajustada a tu operación.
                </p>
              </div>
              <form className="grid gap-4">
                <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-200" placeholder="Nombre o empresa" />
                <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-200" placeholder="Teléfono" />
                <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-200" placeholder="Correo electrónico" />
                <textarea className="min-h-[140px] rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-200" placeholder="Describe el servicio requerido" />
                <button className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-lg hover:scale-[1.01] transition">
                  Enviar solicitud
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-cyan-50 via-white to-slate-100 border-t border-slate-200">
            <div className="mx-auto max-w-6xl px-6 py-16 text-center grid lg:grid-cols-2 gap-12 items-center">

                    {/* VISITANOS */}
                    
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-6">
                            Visítanos
                        </h3>
                        <p className="text-slate-600 leading-7 mb-6">
                            Centro Comercial XPRESS - Macaracuay
                        <br />
                            Torre Principal, Piso 7, Oficina 7
                        <br />
                            Caracas - Venezuela 1071
                        <br />
                            Rif: J-40222895-3
                        </p>

                        {/* MAPA */}
                        <iframe
                            className="w-full h-64 rounded-2xl border"
                            src="https://maps.google.com/maps?q=macaracuay%20caracas&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        ></iframe>
                    </div>

                    {/* CONTACTANOS */}
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-6">
                            Contáctanos
                        </h3>
                        <div className="text-slate-700 space-y-4">
                        <p>
                            <strong>Correo</strong>
                        </p>
                        <a
                            href="mailto:Inversionestrx@gmail.com"
                            className="block text-cyan-700 font-medium hover:underline"
                        >
                            Inversionestrx@gmail.com
                        </a>
                        <p className="mt-6">
                            <strong>Teléfonos</strong>
                        </p>                                
                        <a
                            href="tel:+584147365309"
                            className="block hover:text-cyan-700"
                        >
                            +58 (414) 736.53.09
                        </a>
                        <a href="tel:+13059568120" 
                        className="block hover:text-cyan-700" 
                        > 
                            +1 (305) 956.81.20 
                            </a>
                    </div>
                </div>
            </div>
        </section>

            <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
                <p>©️ 2026 Inversiones TRX. Servicios de climatización para oficinas, comercios y sector industrial.</p>
                <p>Preventivo · Correctivo · Repuestos · Instalación</p>
            </div>
            </footer>
            <a
                href="https://wa.me/584147365309?text=Hola%20quiero%20información%20sobre%20sus%20servicios%20de%20aire%20acondicionado"
                target="_blank"
                className="fixed bottom-6 right-6 flex items-center gap-3 bg-green-500 text-white px-5 py-3 rounded-full shadow-xl hover:bg-green-600 hover:scale-105 transition-all duration-300 z-50"
            >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                className="w-6 h-6 fill-white"
                >
                <path d="M16 .396C7.164.396 0 7.56 0 16.396c0 2.887.754 5.703 2.184 8.184L.06 31.94l7.547-2.085a15.93 15.93 0 0 0 8.393 2.303c8.836 0 16-7.164 16-16S24.836.396 16 .396zm0 29.093c-2.545 0-5.034-.683-7.214-1.98l-.516-.306-4.48 1.236 1.197-4.365-.335-.545A13.82 13.82 0 0 1 2.18 16.4c0-7.613 6.207-13.82 13.82-13.82s13.82 6.207 13.82 13.82-6.207 13.82-13.82 13.82zm7.553-10.353c-.414-.207-2.45-1.207-2.83-1.345-.38-.138-.657-.207-.934.207-.276.414-1.07 1.345-1.314 1.62-.241.276-.483.31-.897.103-.414-.207-1.748-.643-3.33-2.05-1.23-1.097-2.06-2.45-2.303-2.864-.241-.414-.026-.638.18-.845.185-.185.414-.483.621-.724.207-.241.276-.414.414-.69.138-.276.069-.517-.034-.724-.103-.207-.934-2.25-1.28-3.084-.335-.805-.676-.697-.934-.71l-.795-.014c-.276 0-.724.103-1.104.517-.38.414-1.45 1.414-1.45 3.447 0 2.033 1.483 3.993 1.69 4.27.207.276 2.92 4.462 7.08 6.257.99.427 1.76.682 2.36.873.99.314 1.89.27 2.6.164.793-.118 2.45-1 2.8-1.966.345-.966.345-1.793.241-1.966-.103-.172-.38-.276-.793-.483z"/>
            </svg>
                WhatsApp
            </a>
        </div>
    );
}