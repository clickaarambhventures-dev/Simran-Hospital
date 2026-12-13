import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Cpu,
  Stethoscope,
} from 'lucide-react';
import {
  ACTIVE_POSTER_DEPARTMENTS,
  SPECIALTIES,
  UPCOMING_DEPARTMENTS,
} from '../data/specialties';
import { SHOW_DOCTOR_DIRECTORY } from '../data/doctors';
import { SpecialtyIcon } from '../components/SpecialtyVisual';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

export const SpecialtyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();

  if (!slug) {
    return (
      <div className="bg-[#f8fafb] min-h-screen pb-20">
        <section className="bg-gradient-to-b from-[#f4faf5] to-[#f8fafb] border-b border-black/5 py-12">
          <div className="max-w-[1240px] mx-auto px-4">
            <Reveal>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#006c28] mb-2">
                Simran Hospital Clinical Departments
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#004448]">
                Hospital Departments &amp; Specialties
              </h1>
              <p className="text-sm text-[#666666] mt-2 max-w-2xl">
                6 core departments actively serving patients at CGHS rates. Additional specialty units are marked Soon.
              </p>
            </Reveal>
          </div>
        </section>

        <div className="max-w-[1240px] mx-auto px-4 mt-8 space-y-12">
          {/* Active 6 Poster Departments */}
          <div>
            <h2 className="text-lg font-bold text-[#004448] mb-5">
              Active Departments (6)
            </h2>
            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ACTIVE_POSTER_DEPARTMENTS.map((spec) => (
                <StaggerItem key={spec.id}>
                  <Link
                    to={`/centres-of-excellence/${spec.slug}`}
                    className="group h-full bg-white rounded-2xl border border-black/6 p-5 shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-[#006c28]/10 text-[#006c28] group-hover:bg-[#006c28] group-hover:text-white transition-colors flex items-center justify-center">
                          <SpecialtyIcon iconName={spec.iconName} className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#f4faf5] text-[#006c28] border border-[#006c28]/20 text-[10px] font-bold uppercase">
                          Doctor: Soon
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#004448] group-hover:text-[#006c28] transition-colors">
                        {spec.title}
                      </h3>
                      {spec.posterSubtitle && (
                        <p className="text-[11px] font-semibold text-[#006c28] mt-0.5 mb-1.5">
                          ({spec.posterSubtitle})
                        </p>
                      )}
                      <p className="text-xs text-[#666666] leading-relaxed line-clamp-2">
                        {spec.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-black/5 flex items-center justify-between text-xs font-bold text-[#006c28]">
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Upcoming Departments ("Soon") */}
          <div>
            <h2 className="text-lg font-bold text-[#004448] mb-5">
              Upcoming Specialties (Soon)
            </h2>
            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {UPCOMING_DEPARTMENTS.map((spec) => (
                <StaggerItem key={spec.id}>
                  <Link
                    to={`/centres-of-excellence/${spec.slug}`}
                    className="group h-full bg-white rounded-2xl border border-black/6 p-5 shadow-2xs opacity-90 hover:opacity-100 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-[#f1f1f1] text-[#666666] flex items-center justify-center">
                          <SpecialtyIcon iconName={spec.iconName} className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#f1f1f1] text-[#004448] text-[10px] font-bold uppercase">
                          Soon
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#004448] mb-1.5">
                        {spec.title}
                      </h3>
                      <p className="text-xs text-[#666666] leading-relaxed line-clamp-2">
                        {spec.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-black/5 flex items-center justify-between text-xs font-bold text-[#868686]">
                      <span>Soon</span>
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    );
  }

  const specialty = SPECIALTIES.find((s) => s.slug === slug) || SPECIALTIES[0];

  return (
    <div className="bg-[#f8fafb] min-h-screen pb-20">
      <section className="bg-gradient-to-r from-[#004448] via-[#006c28] to-[#006c28] text-white py-14">
        <div className="max-w-[1240px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-xs text-white/80 mb-3">
              <Link to="/" className="hover:underline">Home</Link>
              <span>/</span>
              <Link to="/centres-of-excellence" className="hover:underline">
                Departments
              </Link>
              <span>/</span>
              <span className="text-white font-semibold">{specialty.shortTitle}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-2xl sm:text-4xl font-bold">{specialty.title}</h1>
              {!specialty.isActivePosterDept && (
                <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase">
                  Soon
                </span>
              )}
            </div>
            <p className="text-sm sm:text-base text-white/90 max-w-2xl mb-6">
              {specialty.tagline}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={
                  specialty.isActivePosterDept
                    ? `/book-an-appointment?specialty=${encodeURIComponent(specialty.title)}`
                    : '/book-an-appointment'
                }
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#f1624b] hover:bg-[#e53d34] text-white text-xs font-bold uppercase tracking-wide transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                {specialty.isActivePosterDept ? 'Book Consultation' : 'Book General OPD'}
              </Link>
              {SHOW_DOCTOR_DIRECTORY && (
                <Link
                  to={`/find-a-doctor?specialty=${encodeURIComponent(specialty.title)}`}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/15 hover:bg-white hover:text-[#004448] border border-white/40 text-white text-xs font-bold uppercase tracking-wide transition-colors"
                >
                  <Stethoscope className="w-4 h-4" />
                  Meet Specialists
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
            {specialty.stats.map((st) => (
              <div
                key={st.label}
                className="bg-white/12 backdrop-blur-xs border border-white/20 rounded-2xl p-4 text-center lg:text-left lg:flex lg:items-center lg:justify-between"
              >
                <p className="text-xs text-white/85 font-semibold">{st.label}</p>
                <p className="text-lg sm:text-xl font-extrabold">{st.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <Reveal>
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xs border border-black/6">
              <h2 className="text-xl font-bold text-[#004448] mb-3">Clinical Overview</h2>
              <p className="text-sm text-[#555555] leading-relaxed mb-6">{specialty.description}</p>

              <h3 className="text-base font-bold text-[#004448] mb-3">Key Department Highlights</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specialty.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#555555] bg-[#f8fafb] p-3.5 rounded-2xl border border-black/5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#006c28] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 shadow-2xs border border-black/6">
                <h3 className="text-base font-bold text-[#004448] mb-3 flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-[#006c28]" />
                  Treatments &amp; Procedures
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#555555]">
                  {specialty.procedures.map((proc) => (
                    <li key={proc} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#006c28] mt-2 shrink-0" />
                      <span>{proc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-2xs border border-black/6">
                <h3 className="text-base font-bold text-[#004448] mb-3 flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-[#f1624b]" />
                  Facilities &amp; Equipment
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#555555]">
                  {specialty.equipment.map((eq) => (
                    <li key={eq} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f1624b] mt-2 shrink-0" />
                      <span>{eq}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Department Specialist Doctors — Shown as "Soon" */}
          <Reveal delay={0.12}>
            <div className="bg-white rounded-3xl p-6 shadow-2xs border border-black/6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#004448]">
                  Specialist Doctors — {specialty.title}
                </h3>
                <p className="text-xs text-[#666666] mt-1">
                  Individual specialist doctor names &amp; profiles for this department will be updated soon.
                </p>
              </div>
              <button
                type="button"
                disabled
                className="px-5 py-2 rounded-full bg-[#f1f1f1] text-[#004448] text-xs font-bold uppercase cursor-default"
              >
                Soon
              </button>
            </div>
          </Reveal>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-3xl p-5 shadow-2xs border border-black/6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#004448] pb-3 mb-3 border-b border-black/6">
              Active Departments (6)
            </h3>
            <ul className="space-y-1 mb-4">
              {ACTIVE_POSTER_DEPARTMENTS.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/centres-of-excellence/${item.slug}`}
                    className={`block px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      item.slug === specialty.slug
                        ? 'bg-[#006c28] text-white'
                        : 'text-[#555555] hover:bg-[#f1f1f1] hover:text-[#006c28]'
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#868686] pb-2 mb-2 border-b border-black/6">
              Upcoming (Soon)
            </h3>
            <ul className="space-y-1 max-h-56 overflow-y-auto pr-1">
              {UPCOMING_DEPARTMENTS.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/centres-of-excellence/${item.slug}`}
                    className={`flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                      item.slug === specialty.slug
                        ? 'bg-[#006c28] text-white'
                        : 'text-[#666666] hover:bg-[#f1f1f1]'
                    }`}
                  >
                    <span className="truncate">{item.title}</span>
                    <span className="text-[10px] font-bold opacity-80">Soon</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#006c28] text-white rounded-3xl p-6 shadow-sm space-y-3">
            <h4 className="text-base font-bold">Need Clinical Guidance?</h4>
            <p className="text-xs text-white/90 leading-relaxed">
              Call +91 90655 17126 or write to info@simranhospital.in for department guidance.
            </p>
            <Link
              to="/contact-us?tab=expert"
              className="inline-block px-5 py-2 rounded-full bg-white text-[#006c28] text-xs font-bold uppercase"
            >
              Ask an Expert
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
};
