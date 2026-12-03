"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";

const ConsultationForm = dynamic(() => import("./ConsultationForm"), { ssr: false });

const customEase: [number, number, number, number] = [0.2, 0.65, 0.3, 0.9];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: customEase 
    } 
  }
};

const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      duration: 0.8, 
      delay: 0.2,
      ease: customEase 
    } 
  }
};

export default function DataProtection() {
  const definitions = [
    { term: "Open Consent", desc: "Consent given on a specific subject, based on clear information and expressed freely." },
    { term: "Constitution", desc: "The Constitution of the Islamic Republic of Pakistan." },
    { term: "Worker", desc: "Employees and managers at Hair Skill Clinic." },
    { term: "Employee Candidate", desc: "A person who has applied to Hair Skill Clinic by any means, or who has shared a CV or related records with Hair Skill Clinic for review." },
    { term: "Shareholder/Partner", desc: "Real persons who are shareholders or partners of Hair Skill Clinic." },
    { term: "Related person", desc: "The natural person whose personal records are processed." },
    { term: "Destruction", desc: "Deleting or destroying personal details." },
    { term: "Personal Information", desc: "Any information relating to an identified or identifiable natural person." },
    { term: "Processing Inventory", desc: "A record of the information handling activities that controllers carry out as part of their business processes. It links records to the purpose of handling, the information category, the group of recipients and the group of data subjects. It also explains the maximum time needed for each purpose, any personal records planned for transfer to foreign countries, and the security measures taken." },
    { term: "Anonymization", desc: "Making personal records impossible to link with an identified or identifiable natural person in any way, even when they are matched with other files." },
    { term: "Disposal of Information", desc: "The process of deleting, anonymizing or destroying personal records." },
    { term: "Deletion of Records", desc: "The process of making personal information inaccessible and non-reusable for Relevant Users in any way." },
    { term: "Destruction of Details", desc: "The process of destroying personal records so that nobody can access, recover or use them in any way." },
    { term: "Committee", desc: "The Hair Skill Clinic Personal Information Protection Committee." },
    { term: "Commission / Board", desc: "The National Commission for Personal Information Protection, and the privacy authority of the relevant member country." },
    { term: "PDPB", desc: "Personal Information Protection Bill / Law of Pakistan." },
    { term: "GDPR", desc: "The European General Information Protection Regulation." },
    { term: "Special Qualified Details", desc: "Information and records about race, ethnic origin, political opinion, philosophical belief, religion, sect or other beliefs, clothing, membership in associations, foundations or unions, health, sexual life, criminal convictions and security measures." },
    { term: "Periodic Destruction", desc: "Deleting, destroying or anonymizing personal records at repeated intervals, carried out ex officio, when all the processing conditions in the PDPB and GDPR no longer apply. These intervals are set out in the storage and destruction policy." },
    { term: "Policy", desc: "The Hair Skill Clinic Personal Information Processing and Protection Policy." },
    { term: "Hair Skill Clinic", desc: "Hair Skill Clinic (Pvt) Ltd." },
    { term: "Supplier Employee", desc: "Real persons working in institutions (such as, but not limited to, business partners and suppliers) with which Hair Skill Clinic has any business relationship." },
    { term: "Supplier Representative", desc: "Real persons with whom Hair Skill Clinic has business relations." },
    { term: "Product or Service User", desc: "Natural persons (who receive products or services) or Legal Entity Authorities who use, or have used, the products and services offered by Hair Skill Clinic. This applies whether or not they have a contractual relationship with Hair Skill Clinic." },
    { term: "Information Processor", desc: "The natural or legal person who handles personal records on behalf of the controller, based on the authority given by the controller." },
    { term: "Record System", desc: "The registry system where personal details are processed and structured according to certain criteria." },
    { term: "Privacy Controller", desc: "The natural or legal person who decides the purposes and means of processing personal records, and who is responsible for setting up and managing the registry system." },
    { term: "Visitor", desc: "Real persons who have entered physical facilities owned by Hair Skill Clinic for various purposes, or who have visited our websites." }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-[#772424] selection:text-white pb-24">
      
      <motion.section 
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: customEase }}
        className="pt-28 lg:pt-36 pb-12 bg-gray-50 border-b border-gray-200 px-6"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="text-xs font-black uppercase tracking-widest text-black mb-3 flex items-center gap-2">
            <Link href="/" className="hover:text-[#772424] transition-colors">Homepage</Link>
            <span>/</span>
            <Link href="/about" className="hover:text-[#772424] transition-colors">About</Link>
            <span>/</span>
            <span className="text-[#772424]">Information Policy</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight">
            Personal Information Policy
          </h1>
        </div>
      </motion.section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            <div className="w-full lg:w-2/3 flex flex-col">
              
              {/* Section I: Introduction */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="mb-14">
                <h2 className="text-2xl md:text-3xl font-black text-[#772424] mb-6 tracking-tight uppercase">
                  I. INTRODUCTION
                </h2>
                
                <h3 className="text-xl font-black text-[#772424] mb-4">A. Purpose and Scope</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  This policy sets out the principles of <span className="font-black">Hair Skill Clinic</span> for protecting and handling personal records.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  The policy explains how <span className="font-black">Hair Skill Clinic</span> processes personal records and which systems it uses to protect personal information. It applies to:
                </p>
                <ul className="list-disc ml-8 text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium flex flex-col gap-2">
                  <li>People who buy our products or services</li>
                  <li>Our employees and employee candidates</li>
                  <li>Potential customers</li>
                  <li>Shareholders</li>
                  <li>Visitors and participants</li>
                  <li>Suppliers and third parties</li>
                </ul>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  The policy aims to:
                </p>
                <ul className="list-disc ml-8 text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium flex flex-col gap-2">
                  <li>Ensure transparency by informing the Relevant Person</li>
                  <li>Set and apply standards for managing personal records</li>
                  <li>Set and support organizational goals and obligations</li>
                  <li>Establish control mechanisms in line with the acceptable risk level</li>
                  <li>Comply with the principles and rules of international agreements on protecting personal details, the constitution, laws, regulations, contracts and other legislation</li>
                  <li>Protect the fundamental rights and freedoms of the Relevant Person in the best way</li>
                </ul>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-8 font-medium">
                  This Policy also covers all physical and electronic record systems and media used for automatic or non-automatic processing of personal and private details. This applies as long as they are part of a registry system.
                </p>

                <h3 className="text-xl font-black text-[#772424] mb-6">B. Definitions</h3>
                <div className="overflow-x-auto border border-gray-200 rounded-xl mb-12">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="py-4 px-6 font-black text-gray-900 border-b border-gray-200">Definition</th>
                        <th className="py-4 px-6 font-black text-gray-900 border-b border-gray-200">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {definitions.map((def, idx) => (
                        <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-6 text-sm md:text-base font-bold text-[#772424] w-1/3 align-top">{def.term}</td>
                          <td className="py-4 px-6 text-sm md:text-base text-gray-900 font-medium align-top">{def.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>

              {/* Section II: General principles and conditions */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="mb-14">
                <h2 className="text-2xl md:text-3xl font-black text-[#772424] mb-6 tracking-tight uppercase">
                  II. GENERAL PRINCIPLES AND CONDITIONS REGARDING THE PROCESSING OF RECORDS
                </h2>
                
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> processes personal details in line with the Constitution of Pakistan, the PDPB and Article 5 of the GDPR. It follows the law and the rules of honesty, and keeps records accurate and up to date when necessary. Records are used for specific, clear and legitimate purposes.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  Personal records are handled in a connected, limited and measured manner for those purposes. For residents of Pakistan, personal information is processed under one or more of the PDPB conditions for processing personal details. It is kept for as long as the law requires, or for as long as the purpose of handling continues.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> also follows the PDPB rules for handling sensitive personal details. It follows the rules in the law, and those set by the Commission, on transferring personal records.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-8 font-medium">
                  Hair Skill Clinic informs the Relevant Person and gives the necessary information when the Relevant Person asks for it. For European residents, all of these activities are carried out under the relevant provisions of the GDPR.
                </p>

                <h3 className="text-xl font-black text-[#772424] mb-6">A. Principles Regarding the Handling of Personal Information</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> processes your personal records under the handling principles in the PDPB and Article 5 of the GDPR. Every personal handling activity must follow these principles:
                </p>

                <div className="flex flex-col gap-6 ml-2 mb-8">
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Processing personal information in accordance with the law and honesty rules:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-3 font-medium">In handling your personal details, we follow the laws, secondary regulations and general principles of law.</p>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">Personal records are processed only as far as needed for the purpose of handling. We also take the reasonable expectations of the Relevant Person into account.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Accurate and up-to-date personal details:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-3 font-medium">We take care to keep your processed personal information up to date, and we check it.</p>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">The Relevant Person may ask for correction or deletion of records that are incorrect or outdated.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Processing of personal information for specific, explicit and legitimate purposes:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">Before each personal details handling activity, the purpose of handling the records is defined. We make sure that the purpose complies with the law.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Being connected, limited and proportional to the purpose for which personal information is processed:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-3 font-medium">Only the personal details needed to fulfill the purpose of collection are handled.</p>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">We take the necessary technical and administrative measures to prevent the handling of personal information that is not related to this purpose.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Retention of personal information for as long as required by the legislation or handling purposes:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">Personal records are deleted, destroyed or anonymized when the purpose of processing no longer exists, or when the period set by legislation ends.</p>
                  </div>
                </div>

                <h3 className="text-xl font-black text-[#772424] mb-6">B. Conditions Regarding the Processing of Personal Information</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  Your personal details are processed under at least one of the handling conditions in the PDPB and Article 6 of the GDPR. They continue to be processed only while that condition applies. These conditions are explained below:
                </p>

                <div className="flex flex-col gap-6 ml-2 mb-8">
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Having the Explicit Consent of the Relevant Person:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-3 font-medium">Personal details can be handled with the free will of the Relevant Person, who must have enough information about the handling activity.</p>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">The consent must be limited to that activity and must leave no room for hesitation.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Explicitly stipulated in laws:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">If the laws clearly allow it, personal details can be handled within the relevant legal rules without the Explicit Consent of the Related Person.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">If the Explicit Consent of the Related Person cannot be obtained due to the actual impossibility and personal handling is mandatory:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-3 font-medium">The Relevant Person may be unable to express consent, or their consent may not be valid. In that case, their personal records may be handled without seeking explicit consent.</p>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">This applies when handling is necessary to protect the life or physical integrity of the Relevant Person or a third party.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">If the personal details handling activity is directly related to the establishment or performance of a contract:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">If it is necessary to process the personal information of the parties to a contract established or signed with the Company, handling can be carried out without seeking explicit consent.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">In order for the Privacy Controller to fulfill his legal obligation:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">To fulfill the legal obligations in current legislation, personal details can be handled without seeking explicit consent.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Relevant Person has made his personal information public:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-3 font-medium">The Relevant Person may have made personal records public in any way, so that they are accessible to everyone. These records may be handled without the Express Consent of the Relevant Person.</p>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">Handling is limited to the purpose of making the records public.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Personal records handling is mandatory for the establishment, exercise or protection of a right:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">If handling is necessary for the establishment, exercise or protection of a right, the personal details of the Relevant Person may be processed.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Record handling is mandatory for the legitimate interests of the privacy controller:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-3 font-medium">Personal information can be processed when this is mandatory for the legitimate interests of the privacy controller, as long as the balance of interests of the Relevant Person is observed.</p>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-3 font-medium">First, we determine the legitimate interest of <span className="font-black">Hair Skill Clinic</span> that results from the handling activity. Then we evaluate the possible impact on the rights and freedoms of the Relevant Person.</p>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">If the balance is not disturbed, processing can be carried out without seeking explicit consent.</p>
                  </div>
                </div>

                <h3 className="text-xl font-black text-[#772424] mb-6">C. Conditions Regarding the Processing of Special Categories of Personal Information</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  Special categories of personal records are specified in a limited number. They are information about:
                </p>
                <ul className="list-disc ml-8 text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium flex flex-col gap-2">
                  <li>Race and ethnic origin</li>
                  <li>Political thought</li>
                  <li>Philosophical belief, religion, sect or other beliefs</li>
                  <li>Costume and clothing</li>
                  <li>Membership to associations, foundations or unions</li>
                  <li>Health and sexual life</li>
                  <li>Criminal convictions and security measures</li>
                  <li>Biometric and genetic records</li>
                </ul>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> can handle sensitive personal details in the following cases. It takes the additional measures set by the Commission when it does so:
                </p>
                <div className="flex flex-col gap-6 ml-2 mb-8">
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Processing of special categories of personal records other than health and sexual life:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed font-medium">These can be processed if the person concerned gives explicit consent, or if the law clearly allows it without the explicit consent of the Relevant Person.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#772424] mb-2">Personal records on health and sexual life:</h4>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-3 font-medium">These can be handled if the Relevant Person gives Explicit Consent.</p>
                    <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-3 font-medium">They can also be handled without seeking explicit consent, but only by persons or authorized institutions and organizations under a duty of confidentiality. This is allowed for these purposes:</p>
                    <ul className="list-disc ml-8 text-gray-900 text-base md:text-lg leading-relaxed font-medium flex flex-col gap-2">
                      <li>Protecting public health</li>
                      <li>Preventive medicine</li>
                      <li>Medical diagnosis, treatment and care services</li>
                      <li>Planning, managing and financing health services</li>
                    </ul>
                  </div>
                </div>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  Whatever the reason for handling, the general information handling principles always apply. Compliance with these principles is ensured in all processing.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  To protect sensitive records, a Private Personal Information Protection Policy is in effect in our company. Our business units follow its provisions and take the necessary measures.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  Under Article 9 of the GDPR, special categories of personal records can be handled only if at least one of the following conditions applies. In these cases, sensitive personal details may be handled with the level of security required by the PDPB. These points are also stated in our Privacy Policy:
                </p>
                <ul className="list-disc ml-8 text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium flex flex-col gap-2">
                  <li>In case of explicit consent of the person concerned</li>
                  <li>For the privacy controller to fulfill its obligations under the Labor Law and Social Security Law</li>
                  <li>If the person concerned is physically or legally unable to give consent</li>
                  <li>In case the information is disclosed to the public by the person concerned</li>
                  <li>In case legal claims are made and record handling is required within the framework of the relevant jurisdiction</li>
                  <li>Processing records for the public benefit, provided that necessary technical and administrative measures are provided</li>
                  <li>For the purposes of preventive medicine or occupational medicine</li>
                  <li>For the purposes of conducting archive and research activities in the public interest based on applicable Law</li>
                </ul>
              </motion.div>

              {/* Section III: Categories of personal records */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="mb-14">
                <h2 className="text-2xl md:text-3xl font-black text-[#772424] mb-6 tracking-tight uppercase">
                  III. HAIR SKILL CLINIC CATEGORIES OF PERSONAL RECORDS PROCESSED
                </h2>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-8 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> processes the categories of personal records below. This is done in line with the PDPB, the GDPR and other relevant legislation, within the purposes and conditions set out in this Policy.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Credentials</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">Information that clearly belongs to an identified or identifiable natural person. It is found in documents such as a Drivers License, Identity Card, Residence, Passport or Marriage Certificate.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Communication Information</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">Information that clearly belongs to an identified or identifiable natural person, such as phone number, address and e-mail.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Personal Information</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">All personal details handled to obtain the information that forms the basis of the personal rights of our employees, or of real persons who have a working relationship with <span className="font-black">Hair Skill Clinic</span>.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Legal Transaction Information</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">Your personal records processed to determine, follow up and perform our legal receivables and rights, and to comply with our legal obligations.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Customer Transaction Information</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">Records about the use of our products and services, and the instructions and requests of the customer that are needed to use them.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Physical Space Security Information</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">Personal details from records and documents taken at the entrance to the physical space and during the stay there.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Transaction Security Information</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">Personal details handled to ensure technical, administrative, legal and commercial security while carrying out activities.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Finance</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">Personal records processed for information, documents and registers that show all kinds of financial results, created according to the type of legal relationship.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Professional Experience</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">Personal information handled to measure the performance of employees and to plan career development under the human resources policy of <span className="font-black">Hair Skill Clinic</span>.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Marketing Information</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">Personal records handled to customize and market our products and services according to usage habits, tastes and needs.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Audio and Audio Recordings</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">Records in photographs, camera recordings, audio recordings and documents that are copies of files containing personal details.</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-lg font-black text-[#772424] mb-2">Special Qualified Personal Records</h3>
                    <p className="text-gray-900 text-sm md:text-base font-medium">Details about health and sexual life, and records about criminal convictions and security measures.</p>
                  </div>
                </div>
              </motion.div>

              {/* Section IV: Transferring personal records */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="mb-14">
                <h2 className="text-2xl md:text-3xl font-black text-[#772424] mb-6 tracking-tight uppercase">
                  IV. TRANSFERRING PERSONAL RECORDS
                </h2>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  To fulfill the objectives of the activities and establishments of <span className="font-black">Hair Skill Clinic</span>, some services are outsourced from suppliers. These services are needed to carry out commercial activities and are provided to our Company.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  Transfers are also carried out to make sure that authorized public institutions receive the necessary information.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> does not transfer personal details of the persons concerned to other persons without their express consent. The exception is where records must be transferred to administrative and judicial institutions under the PDPB, GDPR or relevant legislation.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-8 font-medium">
                  Where there is a reason for compliance with the law, Hair Skill Clinic can transfer records to real persons, private law legal entities, shareholders, suppliers and public institutions without seeking explicit consent. It takes the necessary security measures when doing so, and follows the regulations in the PDPB and GDPR.
                </p>

                <h3 className="text-xl font-black text-[#772424] mb-6">A. Transfer of Personal Details</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  Under the PDPB, <span className="font-black">Hair Skill Clinic</span> may transfer personal records to third parties even without explicit consent. This is possible if one or more of the following conditions apply, and all necessary security measures are taken:
                </p>
                <ul className="list-disc ml-8 text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium flex flex-col gap-2">
                  <li>The relevant activities regarding the transfer of personal information are clearly stipulated in the laws.</li>
                  <li>Transfer is compulsory to protect the life or physical integrity of a person, or of someone else, who is unable to express consent due to actual impossibility.</li>
                  <li>The transfer of personal records is directly related to and necessary for the establishment or performance of a contract.</li>
                  <li>The transfer of personal details is mandatory in order to fulfill a legal obligation.</li>
                  <li>Personal records are transferred, limited to the purpose of making them public, because the Relevant Person has made them public.</li>
                  <li>Transfer of personal details is mandatory for the establishment, use or protection of the rights of <span className="font-black">Hair Skill Clinic</span>, the relevant person or third parties.</li>
                  <li>It is mandatory to carry out personal records transfer activities for the legitimate interests of <span className="font-black">Hair Skill Clinic</span>, provided that it does not harm the fundamental rights and freedoms of the Relevant Person.</li>
                </ul>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  Personal details may also be transferred to foreign countries that the Commission has declared to have adequate protection.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-8 font-medium">
                  Where protection is not sufficient, transfer is possible to foreign countries in two situations. The privacy controllers in Pakistan and in the relevant foreign country must commit in writing to adequate protection, and the Commission must have given permission.
                </p>

                <h3 className="text-xl font-black text-[#772424] mb-6">B. Transfer of Private Personal Information</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> transfers special categories of personal records by taking all necessary technical and administrative measures. These include the methods set by the Commission, and they follow the principles of this Policy.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  Special categories of personal details other than health and sexual life may be processed without the explicit consent of the Relevant Person, provided that the law clearly allows it. Otherwise, the Explicit Consent of the Related Person will be taken.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-4 font-medium">
                  Special quality personal information about health and sexual life may be transferred without seeking explicit consent, but only to persons under a duty of keeping confidentiality, or to authorized institutions and organizations. This is allowed for these purposes:
                </p>
                <ul className="list-disc ml-8 text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium flex flex-col gap-2">
                  <li>Protection of public health</li>
                  <li>Preventive medicine</li>
                  <li>Medical diagnosis, treatment and care services</li>
                  <li>Planning, management and financing of health services</li>
                </ul>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  Otherwise, the Explicit Consent of the Related Person will be taken.
                </p>
              </motion.div>

              {/* Section V: Protection of personal records */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="mb-14">
                <h2 className="text-2xl md:text-3xl font-black text-[#772424] mb-6 tracking-tight uppercase">
                  V. MATTERS REGARDING THE PROTECTION OF PERSONAL RECORDS
                </h2>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> takes the necessary technical and administrative measures to ensure an appropriate level of security. These measures prevent unlawful processing of personal information and illegal access to files, and they protect the records.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  The measures follow the relevant security provisions of the PDPB and Article 32 of the GDPR.
                </p>

                <h3 className="text-xl font-black text-[#772424] mb-4">Security systems and audits</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  Systems suited to technological developments are used to keep personal records in secure environments. Technical security systems are established for protected areas.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  The technical measures taken are audited periodically by the control mechanism set by <span className="font-black">Hair Skill Clinic</span>. Risky issues are re-evaluated and the necessary technological solution is produced.
                </p>

                <h3 className="text-xl font-black text-[#772424] mb-4">Contracts with other companies</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> concludes contracts with relevant companies about storing personal details. These contracts state that the persons to whom personal records are transferred will take the necessary security measures to protect personal information.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-8 font-medium">
                  The contracts also state that these measures will be followed in their own establishments.
                </p>

                <h3 className="text-xl font-black text-[#772424] mb-4">Our commitments</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-4 font-bold">The commitments of <span className="font-black">Hair Skill Clinic</span> include:</p>
                <ul className="list-disc ml-8 text-gray-900 text-base md:text-lg leading-relaxed mb-8 font-medium flex flex-col gap-2">
                  <li>Giving individuals clear information about who uses their personal records and how.</li>
                  <li>Processing personal details only at the minimum level needed for these purposes, and not processing more records than necessary.</li>
                  <li>Respecting the rights of the Relevant Person regarding their personal information, including the right of access.</li>
                  <li>Keeping an inventory of the personal records categories that are handled.</li>
                  <li>Keeping personal details accurate and up to date when necessary.</li>
                  <li>Handling personal records fairly and in accordance with the law.</li>
                  <li>Processing personal information only if it is clearly necessary for legitimate corporate purposes.</li>
                  <li>Keeping personal details only where required by legal regulations, legal obligations or the legitimate corporate interests of <span className="font-black">Hair Skill Clinic</span>, and storing them within specified periods.</li>
                  <li>Transferring personal records abroad within the framework of the principles set by the PDPB and GDPR.</li>
                  <li>Appointing a Committee with special powers and responsibilities regarding the personal privacy system.</li>
                  <li>Applying the exceptions allowed under the legislation.</li>
                  <li>Preparing this Policy.</li>
                  <li>Taking the necessary technical and administrative measures set by the PDPB, GDPR and secondary legislation, as well as the Commission.</li>
                  <li>Handling only relevant and appropriate personal records.</li>
                </ul>

                <h3 className="text-xl font-black text-[#772424] mb-6">A. Educational Activities</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> gives employees the necessary training on protecting Personal Records. This training follows the Policies and the PDPB and GDPR Regulations and Procedures. It especially covers how to define and protect Sensitive Personal Details.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> also gives employees training and makes the necessary notifications to raise awareness about the illegal handling of personal information.
                </p>

                <h3 className="text-xl font-black text-[#772424] mb-6">B. Audit Activities</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> has the right to carry out regular and ex officio inspections without any prior notification. These inspections check that all employees, departments and suppliers of the Company act in line with this Policy and the PDPB and GDPR Regulations.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  The results of these audits are evaluated within the internal operation of the Company. Necessary activities are then carried out to improve the measures taken.
                </p>
              </motion.div>

              {/* Sections VI to X: Storage, information, rights, applications, effectiveness */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="mb-14">
                <h2 className="text-2xl md:text-3xl font-black text-[#772424] mb-6 tracking-tight uppercase">
                  VI. STORAGE AND DISPOSAL OF PERSONAL RECORDS
                </h2>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> keeps personal details for the period needed for the purpose for which they are handled. It also follows the minimum periods set in the legislation that applies to the relevant activity.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  If the legislation sets no period, personal information is stored for the period needed for the purpose for which it is processed.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-10 font-medium">
                  At the end of the storage periods, <span className="font-black">Hair Skill Clinic</span> destroys personal records according to the periodic destruction periods in the Personal Storage and Disposal Policy.
                </p>

                <h2 className="text-2xl md:text-3xl font-black text-[#772424] mb-6 tracking-tight uppercase">
                  VII. INFORMING THE RELATED PERSON
                </h2>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> informs the Relevant Person in line with the PDPB, GDPR and secondary regulations. If the personal information is obtained from the Relevant Person, the notice is given at the time it is obtained.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  If the information is not obtained from the Relevant Person, the notice is given within a reasonable time after the personal details are obtained. The notice includes:
                </p>
                <ul className="list-disc ml-8 text-gray-900 text-base md:text-lg leading-relaxed mb-10 font-medium flex flex-col gap-2">
                  <li>The identity of <span className="font-black">Hair Skill Clinic</span></li>
                  <li>For what purpose personal records will be handled</li>
                  <li>To whom and for what purposes they can be transferred</li>
                  <li>The method of personal details collection</li>
                  <li>The legal reason for collecting personal information</li>
                  <li>Other rights of the Related Person listed in the PDPB or GDPR</li>
                </ul>

                <h2 className="text-2xl md:text-3xl font-black text-[#772424] mb-6 tracking-tight uppercase">
                  VIII. THE RIGHTS OF THE RELATED PERSON
                </h2>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  The Relevant Person has the following legal rights regarding personal records:
                </p>
                <ul className="list-disc ml-8 text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium flex flex-col gap-2">
                  <li>Learning whether personal details are processed or not.</li>
                  <li>If personal information has been handled, requesting details about it.</li>
                  <li>Learning the purpose of processing personal records and whether they are used in accordance with the purpose.</li>
                  <li>Learning the third parties to whom personal information is transferred in the country or abroad.</li>
                  <li>Requesting correction of personal details if they are incomplete or incorrectly processed.</li>
                  <li>Requesting the deletion, destruction or anonymization of personal records.</li>
                  <li>Objecting to a negative result that comes from analyzing the handled records exclusively through automated systems.</li>
                  <li>Requesting compensation for damage in case of loss due to unlawful handling of personal details.</li>
                  <li>Requesting transfer of personal information to a different privacy controller (right to portability).</li>
                </ul>
                <h3 className="text-xl font-black text-[#772424] mb-4 mt-8">How to make a request</h3>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  If the Relevant Person is a resident of Pakistan, requests about their rights must follow the relevant procedures under the PDPB. If the Relevant Person is a European resident, requests must be made in English.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-10 font-medium">
                  Requests can be sent to <span className="font-black">Hair Skill Clinic</span> in three ways. You can fill out the Application Form in written form, use a Registered Electronic Mail address, or use the e-mail address you previously notified and registered in our system.
                </p>

                <h2 className="text-2xl md:text-3xl font-black text-[#772424] mb-6 tracking-tight uppercase">
                  IX. HOW HAIR SKILL CLINIC ANSWERS APPLICATIONS
                </h2>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  <span className="font-black">Hair Skill Clinic</span> takes all technical and administrative measures to conclude applications from the Relevant Person effectively, in line with the law and honesty. Applications may be accepted, or rejected with the reason explained.
                </p>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-10 font-medium">
                  The response may be given in writing or electronically. The request will be concluded free of charge, as soon as possible and within 30 (thirty) days at the latest.
                </p>

                <h2 className="text-2xl md:text-3xl font-black text-[#772424] mb-6 tracking-tight uppercase">
                  X. EFFECTIVENESS OF THE POLICY AND UPDATE PERIOD
                </h2>
                <p className="text-gray-900 text-base md:text-lg leading-relaxed mb-6 font-medium">
                  The Committee carries out the implementation, updating and announcement of this Policy. This Policy is published by <span className="font-black">Hair Skill Clinic</span> on the website.
                </p>
              </motion.div>

            </div>

            <motion.div initial="hidden" animate="visible" variants={slideInRight} className="w-full lg:w-1/3 lg:sticky lg:top-32">
              <ConsultationForm />
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}