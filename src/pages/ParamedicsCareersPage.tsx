import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, CheckCircle2, GraduationCap, HeartHandshake, X } from 'lucide-react';
import { Reveal, SMOOTH_EASE, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

export const ParamedicsPage: React.FC = () => {
  return (
    <div className="bg-[#f8fafb] min-h-screen pb-20">
      <section className="bg-gradient-to-b from-[#f4faf5] to-[#f8fafb] border-b border-black/5 py-12">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#006c28] mb-2">
              Simran Institute of Allied Health &amp; Academics
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#004448]">
              Paramedics &amp; Clinical Training
            </h1>
            <p className="text-sm text-[#666666] mt-2 max-w-2xl">
              Hands-on clinical skill development, ACLS/BLS emergency workshops, and allied paramedical fellowships at Simran Hospital.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 mt-8">
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Critical Care & ICU Nursing Fellowship',
              duration: '6 Months Clinical Rotation',
              desc: 'Ventilator care, arterial line monitoring, sepsis bundle adherence, and infection control training in our 20+ bed ICU.',
            },
            {
              title: 'Emergency Trauma & ACLS Paramedic Program',
              duration: '12 Months Diploma Track',
              desc: 'Pre-hospital ambulance stabilization, triage coding, trauma immobilization, and defibrillation readiness.',
            },
            {
              title: 'OT Technician & Dialysis Care Certification',
              duration: '12 Months Hands-On',
              desc: 'Sterile Class-100 OT instrument handling, anaesthesia workstation prep, and double-RO haemodialysis machine operations.',
            },
          ].map((prog) => (
            <StaggerItem key={prog.title}>
              <div className="h-full bg-white rounded-3xl p-6 shadow-2xs border border-black/6 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#006c28]/12 text-[#006c28] flex items-center justify-center">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="inline-block px-3 py-0.5 rounded-full bg-[#f8fafb] border border-black/5 text-[11px] font-bold text-[#f1624b]">
                  {prog.duration}
                </span>
                <h2 className="text-base font-bold text-[#004448]">{prog.title}</h2>
                <p className="text-xs text-[#666666] leading-relaxed">{prog.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </div>
  );
};

const OPEN_ROLES = [
  {
    id: 'role-1',
    title: 'Senior Resident / Consultant — Critical Care (ICU)',
    dept: 'Simran Centre for Critical Care',
    type: 'Full-Time | Rotational Shifts',
  },
  {
    id: 'role-2',
    title: 'Cath Lab Staff Nurse & Cardiac Technician',
    dept: 'Simran Advanced Heart Centre',
    type: 'Full-Time | Experience 2+ Yrs',
  },
  {
    id: 'role-3',
    title: 'MRI / 128-Slice CT Senior Radiographer',
    dept: 'Simran Centre for Advanced Imaging',
    type: 'Full-Time',
  },
  {
    id: 'role-4',
    title: 'Patient Relations & TPA Desk Executive',
    dept: 'Patient Care & Billing',
    type: 'Full-Time',
  },
];

export const CareersPage: React.FC = () => {
  const [applyRole, setApplyRole] = useState<string | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-[#f8fafb] min-h-screen pb-20">
      <section className="bg-gradient-to-b from-[#f4faf5] to-[#f8fafb] border-b border-black/5 py-12">
        <div className="max-w-[1000px] mx-auto px-4">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#006c28] mb-2">
              Work With Us
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#004448]">
              Careers at Simran Hospital
            </h1>
            <p className="text-sm text-[#666666] mt-2 max-w-2xl">
              Join a compassionate team of clinicians, nurses, paramedics, and healthcare administrators dedicated to clinical excellence.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-[1000px] mx-auto px-4 mt-8 space-y-5">
        <Reveal>
          <div className="bg-white rounded-3xl p-6 shadow-2xs border border-black/6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#006c28]/12 text-[#006c28] flex items-center justify-center shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#004448]">Current Openings</h2>
              <p className="text-xs text-[#666666]">
                Apply online or email your CV directly to <strong>careers@simranhospital.in</strong>
              </p>
            </div>
          </div>
        </Reveal>

        <StaggerGroup className="space-y-4">
          {OPEN_ROLES.map((role) => (
            <StaggerItem key={role.id}>
              <div className="bg-white rounded-2xl p-5 shadow-2xs border border-black/6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase text-[#006c28] flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5" />
                    {role.dept}
                  </span>
                  <h3 className="text-base font-bold text-[#004448] mt-1">{role.title}</h3>
                  <p className="text-xs text-[#868686] mt-0.5">{role.type}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setApplyRole(role.title);
                    setSubmitted(false);
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#006c28] hover:bg-[#004448] text-white text-xs font-bold uppercase transition-colors"
                >
                  Apply Now
                </button>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      <AnimatePresence>
        {applyRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setApplyRole(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden"
            >
              <div className="bg-[#006c28] text-white px-5 py-4 flex items-center justify-between">
                <h3 className="text-sm font-bold truncate pr-2">Apply: {applyRole}</h3>
                <button
                  type="button"
                  onClick={() => setApplyRole(null)}
                  className="p-1 rounded-full hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {submitted ? (
                <div className="p-6 text-center space-y-3">
                  <CheckCircle2 className="w-11 h-11 text-[#006c28] mx-auto" />
                  <p className="text-base font-bold text-[#004448]">Application Submitted</p>
                  <p className="text-xs text-[#666666]">
                    Thank you, {applicantName}. Our HR team will contact you on {applicantPhone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setApplyRole(null)}
                    className="px-6 py-2 rounded-full bg-[#006c28] text-white text-xs font-bold"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="p-6 space-y-4"
                >
                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Candidate Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb] focus:outline-none focus:border-[#006c28]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#006c28] text-white text-xs font-bold uppercase"
                  >
                    Submit Application
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
