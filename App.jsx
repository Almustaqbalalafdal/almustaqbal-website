import { useState } from "react";

export default function App() {
  const [lang, setLang] = useState("en");
  const ar = lang === "ar";

  const c = {
    en: {
      nav: ["About", "Services", "Projects", "Resources", "Contact"],
      heroTitle: "Built For Infrastructure",
      heroText:
        "Supporting infrastructure development across the UAE through reliable engineering, practical construction capability, and coordinated project delivery. From roads and utility networks to civil, mechanical, and electrical works, Al Mustaqbal Al Afdal Roads Contracting contributes to projects that help cities expand, communities grow, and developments move forward with confidence.",
      projects: "View Projects",
      contact: "Contact Us",
      about: "About Us",
      aboutTitle: "Roads. Utilities. Delivery.",
      aboutText:
        "Al Mustaqbal Al Afdal Roads Contracting supports public and private sector development through practical infrastructure solutions and disciplined project execution. The company works across roads, utilities, civil works, mechanical systems, electrical infrastructure, and related engineering services, helping clients move from planning and coordination to reliable on-site delivery. With a strong focus on quality, safety, efficiency, and long-term performance, the company aims to deliver work that supports the growth of modern communities and essential regional infrastructure.",
      services: "Services",
      projectsTitle: "Featured Projects",
      resources: "Resources",
      resourcesText:
        "Behind every successful project is a combination of experienced people, technical coordination, operational resources, and field discipline. The company is supported by engineering teams, supervisors, technical specialists, and project personnel who help coordinate requirements, manage execution, and support delivery across multiple infrastructure disciplines. This capacity allows Al Mustaqbal Al Afdal Roads Contracting to respond to demanding project environments while maintaining attention to quality, safety, and dependable results.",
      clients: "Clients",
      contactTitle: "Start A Project",
      name: "Full Name",
      email: "Email Address",
      details: "Project Details",
      send: "Send Inquiry",
      footer: "© 2026 Al Mustaqbal Al Afdal Roads Contracting. All Rights Reserved.",
    },
    ar: {
      nav: ["من نحن", "الخدمات", "المشاريع", "الموارد", "تواصل معنا"],
      heroTitle: "جاهزون للبنية التحتية",
      heroText:
        "ندعم تطوير البنية التحتية في دولة الإمارات من خلال خبرة هندسية موثوقة وقدرة تنفيذية عملية وتسليم منظم للمشاريع. من الطرق وشبكات الخدمات إلى الأعمال المدنية والميكانيكية والكهربائية، تساهم شركة المستقبل الأفضل لمقاولات الطرق في مشاريع تساعد المدن على التوسع والمجتمعات على النمو والتطوير على التقدم بثقة.",
      projects: "المشاريع",
      contact: "تواصل معنا",
      about: "من نحن",
      aboutTitle: "طرق. مرافق. تنفيذ.",
      aboutText:
        "تدعم شركة المستقبل الأفضل لمقاولات الطرق مشاريع التطوير في القطاعين الحكومي والخاص من خلال حلول عملية في البنية التحتية وتنفيذ منظم للمشاريع. تعمل الشركة في مجالات الطرق والمرافق والأعمال المدنية والأنظمة الميكانيكية والبنية التحتية الكهربائية والخدمات الهندسية المرتبطة بها، وتساعد العملاء على الانتقال من التخطيط والتنسيق إلى التنفيذ الميداني الموثوق. ومع التركيز على الجودة والسلامة والكفاءة والأداء طويل المدى، تسعى الشركة إلى تنفيذ أعمال تدعم نمو المجتمعات الحديثة والبنية التحتية الأساسية في المنطقة.",
      services: "الخدمات",
      projectsTitle: "مشاريع مختارة",
      resources: "الموارد",
      resourcesText:
        "خلف كل مشروع ناجح توجد خبرات بشرية وتنسيق فني وموارد تشغيلية وانضباط ميداني. تعتمد الشركة على فرق هندسية ومشرفين ومتخصصين فنيين وكوادر تنفيذية تساعد في تنسيق المتطلبات وإدارة التنفيذ ودعم التسليم عبر عدة تخصصات في البنية التحتية. وتمنح هذه القدرة شركة المستقبل الأفضل لمقاولات الطرق مرونة في التعامل مع بيئات المشاريع ذات المتطلبات العالية، مع الحفاظ على الجودة والسلامة وموثوقية النتائج.",
      clients: "العملاء",
      contactTitle: "ابدأ مشروعك",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      details: "تفاصيل المشروع",
      send: "إرسال الطلب",
      footer: "© 2026 المستقبل الأفضل لمقاولات الطرق. جميع الحقوق محفوظة.",
    },
  }[lang];

  const stats = ar
    ? [["20+", "سنة خبرة"], ["650+", "موظف"], ["100+", "مشروع"], ["3", "مكاتب"]]
    : [["20+", "Years"], ["650+", "Employees"], ["100+", "Projects"], ["3", "Offices"]];

  const services = ar
    ? ["الطرق", "البنية التحتية", "المرافق", "الميكانيكا", "الكهرباء", "الأعمال البحرية"]
    : ["Roads", "Infrastructure", "Utilities", "Mechanical", "Electrical", "Marine Works"];

  const projects = ar
    ? [
        ["طريق الفجيرة E99", "73,000,000 درهم", "fujairah.png"],
        ["شاطئ ومرسى كلباء", "قيد التنفيذ", "kalba2.png"],
        ["تبريد المناطق", "24,110,000 دولار", "dewa.png"],
      ]
    : [
        ["Fujairah E99 Road", "73,000,000 AED", "fujairah.png"],
        ["Kalba Beach & Marina", "Ongoing", "kalba2.png"],
        ["District Cooling", "24,110,000 USD", "dewa.png"],
      ];

  return (
    <div dir={ar ? "rtl" : "ltr"} className="min-h-screen bg-[#111111] text-white font-sans overflow-x-hidden">
      <style>{`
        @keyframes rise {
          from { opacity: 0; transform: translateY(42px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slowZoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }

        @keyframes floatSoft {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        @keyframes shimmer {
          0% { transform: translateX(-130%); }
          100% { transform: translateX(130%); }
        }

        @keyframes lineGrow {
          from { width: 0; }
          to { width: 110px; }
        }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 rgba(214,195,165,0); }
          50% { box-shadow: 0 0 45px rgba(214,195,165,0.16); }
        }

        .rise { animation: rise .9s ease forwards; }
        .rise2 { animation: rise 1.1s ease forwards; }
        .rise3 { animation: rise 1.3s ease forwards; }
        .fade { animation: fade 1.2s ease forwards; }
        .heroZoom { animation: slowZoom 22s ease-in-out infinite alternate; }
        .floatSoft { animation: floatSoft 5.5s ease-in-out infinite; }
        .lineGrow { animation: lineGrow 1.2s ease forwards; }
        .pulseGlow { animation: pulseGlow 4s ease-in-out infinite; }

        .shine {
          position: relative;
          overflow: hidden;
        }

        .shine::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 45%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.18), transparent);
          transform: translateX(-130%);
        }

        .shine:hover::after {
          animation: shimmer 1s ease;
        }

        .glass {
          background: rgba(26, 26, 26, .72);
          backdrop-filter: blur(14px);
        }
      `}</style>

      <nav className="fixed top-0 z-50 w-full bg-[#111111]/90 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <img src="/logo.jpg" alt="logo" className="h-14 w-auto object-contain" />

          <div className="hidden md:flex gap-8 text-sm text-white/65">
            {c.nav.map((n, i) => (
              <a
                key={n}
                href={["#about", "#services", "#projects", "#resources", "#contact"][i]}
                className="hover:text-[#556B2F] transition duration-300"
              >
                {n}
              </a>
            ))}
          </div>

          <button
            onClick={() => setLang(ar ? "en" : "ar")}
            className="shine border border-white/20 px-5 py-2 text-sm hover:bg-[#556B2F] hover:text-white transition-all duration-300"
          >
            {ar ? "English" : "العربية"}
          </button>
        </div>
      </nav>

      <section className="relative min-h-screen flex items-center overflow-hidden">
        <img src="/road.png" className="heroZoom absolute inset-0 w-full h-full object-cover opacity-40 fade" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/75 via-[#111111]/55 to-[#111111]/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(214,195,165,0.16),transparent_32%)]" />

        <div className="relative max-w-7xl mx-auto px-6 pt-32">
          <p className="rise text-[#D6C3A5] uppercase tracking-[0.35em] text-xs mb-6">
            Roads • Infrastructure • Contracting
          </p>

          <h1 className="rise2 text-5xl lg:text-6xl font-semibold max-w-3xl leading-tight mb-7">
            {c.heroTitle}
          </h1>

          <div className="lineGrow h-[3px] bg-[#D6C3A5] mb-7" />

          <p className="rise3 text-white/70 max-w-2xl text-lg leading-relaxed mb-9">
            {c.heroText}
          </p>

          <div className="rise3 flex flex-wrap gap-4">
            <a href="#projects" className="shine bg-[#D6C3A5] text-[#111111] px-8 py-4 font-semibold hover:bg-[#556B2F] hover:text-white hover:scale-105 active:scale-95 transition-all duration-300">
              {c.projects}
            </a>
            <a href="#contact" className="shine border border-white/25 px-8 py-4 font-semibold hover:bg-[#556B2F] hover:text-white hover:border-[#556B2F] hover:scale-105 active:scale-95 transition-all duration-300">
              {c.contact}
            </a>
          </div>

          <div className="rise3 grid grid-cols-2 lg:grid-cols-4 mt-20 border border-white/10 glass">
            {stats.map(([num, label]) => (
              <div key={label} className="p-6 border border-white/10 hover:bg-[#556B2F]/45 transition-all duration-500">
                <h2 className="text-3xl font-semibold text-[#D6C3A5]">{num}</h2>
                <p className="text-white/55 mt-2 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-24 bg-[#F7F5F2] text-[#111111]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-[#8A7658] uppercase tracking-[0.3em] text-xs mb-5">{c.about}</p>
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight mb-7">{c.aboutTitle}</h2>
            <p className="text-[#555] text-lg leading-relaxed">{c.aboutText}</p>
          </div>

          <div className="floatSoft bg-[#111111] text-white p-10 border-l-8 border-[#D6C3A5] shadow-2xl pulseGlow">
            <h3 className="text-3xl font-semibold mb-5">20+ Years</h3>
            <p className="text-white/65 leading-relaxed">
              {ar ? "خبرة في تنفيذ مشاريع الطرق والمرافق والبنية التحتية." : "Experience in roads, utilities, infrastructure, and engineering execution."}
            </p>
            <div className="mt-8 h-[2px] w-24 bg-[#556B2F]" />
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-[#111111] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,195,165,0.13),transparent_35%)]" />
        <div className="relative max-w-7xl mx-auto px-6">
          <h2 className="text-4xl lg:text-5xl font-semibold mb-12">{c.services}</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <div
                key={s}
                className="shine group min-h-[220px] border border-white/10 p-8 bg-[#1A1A1A] hover:bg-[#D6C3A5] hover:text-[#111111] hover:-translate-y-3 hover:shadow-[0_30px_70px_rgba(214,195,165,0.2)] transition-all duration-500"
              >
                <p className="text-sm opacity-45 mb-12">0{i + 1}</p>
                <h3 className="text-2xl font-semibold group-hover:translate-x-2 transition duration-500">{s}</h3>
                <div className="mt-6 h-[2px] w-10 bg-[#556B2F] group-hover:w-24 group-hover:bg-[#111111] transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 bg-[#F7F5F2] text-[#111111]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between gap-8 mb-12">
            <h2 className="text-4xl lg:text-5xl font-semibold">{c.projectsTitle}</h2>
            <div className="hidden md:block h-[3px] w-32 bg-[#D6C3A5]" />
          </div>

          <div className="space-y-10">
            {projects.map(([name, value, img], index) => (
              <div key={name} className="grid lg:grid-cols-2 bg-[#111111] text-white overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-700">
                <div className={`${index % 2 === 1 ? "lg:order-2" : ""} overflow-hidden`}>
                  <img
                    src={`/${img}`}
                    className="w-full h-[390px] object-cover group-hover:scale-110 transition duration-[1300ms]"
                  />
                </div>

                <div className="p-10 flex flex-col justify-center relative">
                  <div className="absolute top-8 right-8 text-white/10 text-7xl font-semibold group-hover:text-[#D6C3A5]/20 transition duration-500">
                    0{index + 1}
                  </div>

                  <p className="text-[#D6C3A5] font-semibold mb-5">{value}</p>
                  <h3 className="text-3xl lg:text-4xl font-semibold mb-6">{name}</h3>
                  <p className="text-white/60 leading-relaxed mb-8 max-w-md">
                    {ar
                      ? "مشروع بنية تحتية يدعم الطرق والمرافق والتطوير العمراني."
                      : "Infrastructure works supporting roads, utilities, and urban development."}
                  </p>
                  <button className="shine w-fit border border-white/25 px-6 py-3 hover:bg-[#556B2F] hover:text-white hover:border-[#556B2F] hover:scale-105 active:scale-95 transition-all duration-300">
                    {ar ? "عرض المشروع" : "View Project"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="resources" className="py-24 bg-[#556B2F] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_30%,rgba(255,255,255,0.16),transparent_28%)]" />
        <div className="absolute right-10 top-10 text-white/10 text-[160px] font-semibold leading-none">
          650+
        </div>

        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div className="overflow-hidden shadow-2xl">
            <img src="/construction.png" className="w-full h-[460px] object-cover hover:scale-110 transition duration-[1300ms]" />
          </div>

          <div>
            <p className="text-[#D6C3A5] uppercase tracking-[0.3em] text-xs mb-5">
              Equipment & Teams
            </p>
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight mb-7">{c.resources}</h2>
            <p className="text-white/80 text-lg leading-relaxed mb-9">{c.resourcesText}</p>

            <div className="grid grid-cols-2">
              <div className="border border-white/20 p-6 hover:bg-white/10 transition-all duration-500">
                <h3 className="text-3xl font-semibold text-[#D6C3A5]">650+</h3>
                <p className="text-white/75 mt-2">{ar ? "كوادر" : "Workforce"}</p>
              </div>
              <div className="border border-white/20 p-6 hover:bg-white/10 transition-all duration-500">
                <h3 className="text-3xl font-semibold text-[#D6C3A5]">24/7</h3>
                <p className="text-white/75 mt-2">{ar ? "تشغيل" : "Operations"}</p>
              </div>
              <div className="border border-white/20 p-6 hover:bg-white/10 transition-all duration-500">
                <h3 className="text-3xl font-semibold text-[#D6C3A5]">100+</h3>
                <p className="text-white/75 mt-2">{ar ? "مشاريع" : "Projects"}</p>
              </div>
              <div className="border border-white/20 p-6 hover:bg-white/10 transition-all duration-500">
                <h3 className="text-3xl font-semibold text-[#D6C3A5]">20+</h3>
                <p className="text-white/75 mt-2">{ar ? "سنوات" : "Years"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-semibold mb-12">{c.clients}</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {["DEWA", "RTA", "FEWA", "Ajman Municipality", "Authorities", "Government Projects"].map((x) => (
              <div key={x} className="shine border border-white/10 p-6 text-white/55 font-medium hover:text-white hover:bg-[#556B2F]/45 transition-all duration-300">
                {x}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-[#F7F5F2] text-[#111111]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14">
          <div>
            <p className="text-[#8A7658] uppercase tracking-[0.3em] text-xs mb-5">Contact</p>
            <h2 className="text-4xl lg:text-5xl font-semibold mb-8">{c.contactTitle}</h2>

            <div className="space-y-5 text-[#555]">
              <p><strong className="text-[#111111]">Address:</strong> Motor City, Dubai, UAE</p>
              <p><strong className="text-[#111111]">Phone:</strong> +971 4 2340050</p>
              <p><strong className="text-[#111111]">Email:</strong> projects.almustaqbal@gmail.com</p>
            </div>
          </div>

          <div className="bg-[#111111] p-8 shadow-2xl border-t-4 border-[#556B2F]">
            <input className="w-full mb-4 p-4 bg-white text-black outline-none focus:ring-2 focus:ring-[#556B2F]" placeholder={c.name} />
            <input className="w-full mb-4 p-4 bg-white text-black outline-none focus:ring-2 focus:ring-[#556B2F]" placeholder={c.email} />
            <textarea rows="6" className="w-full mb-4 p-4 bg-white text-black outline-none focus:ring-2 focus:ring-[#556B2F]" placeholder={c.details} />
            <button className="shine w-full bg-[#D6C3A5] text-[#111111] py-4 font-semibold hover:bg-[#556B2F] hover:text-white transition-all duration-300">
              {c.send}
            </button>
          </div>
        </div>
      </section>

      <a
        href="https://wa.me/971000000000"
        target="_blank"
        rel="noopener noreferrer"
        className="shine fixed bottom-6 right-6 z-50 bg-[#25D366] text-white px-6 py-4 font-semibold shadow-xl hover:bg-[#22C55E] hover:scale-105 active:scale-95 transition-all duration-300"
      >
        WhatsApp
      </a>

      <footer className="bg-[#111111] border-t border-white/10 py-10 text-center text-white/45 text-sm">
        {c.footer}
      </footer>
    </div>
  );
}