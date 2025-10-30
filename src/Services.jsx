import React, { useState } from 'react';
import { Scale, BookOpen, Users, FileText, Gavel, Shield, ChevronRight, Star, Phone, Mail, Clock, CheckCircle, Download, Search, AlertTriangle, Users2, Building, Globe } from 'lucide-react';

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(null);
  const [activeSection, setActiveSection] = useState(null);

  const services = [
    {
      id: 1,
      title: "IPC Section Analysis & Interpretation",
      description: "Comprehensive legal analysis of Indian Penal Code provisions with detailed case law research",
      icon: <Scale className="w-8 h-8" />,
      features: [
        "Detailed section-wise interpretation",
        "Historical context and legislative intent",
        "Judicial pronouncements and precedents",
        "Comparative analysis with related sections",
        "Practical application guidelines",
        "Amendment history and evolution"
      ],
      deliverables: [
        "Comprehensive legal memorandum",
        "Case law compilation",
        "Precedent analysis report",
        "Practical implementation guide"
      ]
    },
    {
      id: 2,
      title: "Legal Research & Documentation",
      description: "In-depth legal research services covering criminal law, procedures, and documentation",
      icon: <BookOpen className="w-8 h-8" />,
      features: [
        "Extensive case law research",
        "Legislative history analysis",
        "Comparative jurisprudence study",
        "Legal opinion preparation",
        "Brief writing and documentation",
        "Citation verification and validation"
      ],
      deliverables: [
        "Research reports",
        "Legal briefs",
        "Opinion letters",
        "Citation databases"
      ]
    },
    {
      id: 3,
      title: "Criminal Law Consultation",
      description: "Expert consultation services for criminal law matters and procedural guidance",
      icon: <Users className="w-8 h-8" />,
      features: [
        "Case strategy development",
        "Risk assessment and mitigation",
        "Procedural guidance",
        "Evidence analysis",
        "Witness examination strategy",
        "Appeal and revision consultation"
      ],
      deliverables: [
        "Strategic consultation report",
        "Risk assessment matrix",
        "Procedural roadmap",
        "Evidence evaluation"
      ]
    },
    {
      id: 4,
      title: "Compliance & Audit Services",
      description: "Comprehensive legal compliance auditing for individuals and organizations",
      icon: <Shield className="w-8 h-8" />,
      features: [
        "Legal compliance assessment",
        "Risk identification and analysis",
        "Policy review and recommendations",
        "Training and awareness programs",
        "Monitoring and review systems",
        "Corrective action planning"
      ],
      deliverables: [
        "Compliance audit report",
        "Risk matrix and mitigation plan",
        "Policy recommendations",
        "Training materials"
      ]
    },
    {
      id: 5,
      title: "Court Representation & Advocacy",
      description: "Professional legal representation in criminal courts with comprehensive case management",
      icon: <Gavel className="w-8 h-8" />,
      features: [
        "Trial court representation",
        "Appellate court advocacy",
        "Bail application and proceedings",
        "Plea bargaining negotiations",
        "Cross-examination strategy",
        "Sentencing advocacy"
      ],
      deliverables: [
        "Case preparation files",
        "Court pleadings",
        "Strategic advocacy plan",
        "Post-trial analysis"
      ]
    },
    {
      id: 6,
      title: "Training & Legal Education",
      description: "Professional training programs on IPC provisions and criminal law procedures",
      icon: <Users2 className="w-8 h-8" />,
      features: [
        "IPC section workshops",
        "Criminal procedure training",
        "Case study analysis",
        "Practical skill development",
        "Continuing legal education",
        "Certification programs"
      ],
      deliverables: [
        "Training materials",
        "Workshop presentations",
        "Certification documents",
        "Assessment reports"
      ]
    }
  ];

  const ipcSections = [
    {
      category: "Offences Against the State",
      sections: ["121-130", "131-140"],
      description: "Waging war, sedition, and related offences against the government",
      process: [
        "Initial complaint/FIR registration",
        "Investigation by specialized agencies",
        "Sanction requirements under Section 196 CrPC",
        "Charge sheet filing with detailed evidence",
        "Trial proceedings with heightened scrutiny",
        "Appeals and review mechanisms"
      ]
    },
    {
      category: "Offences Against Public Tranquility",
      sections: ["141-160"],
      description: "Unlawful assembly, rioting, and public order disturbances",
      process: [
        "Immediate police intervention and crowd control",
        "FIR registration under appropriate sections",
        "Investigation and evidence collection",
        "Identification of accused persons",
        "Charge sheet preparation and filing",
        "Trial with emphasis on public order restoration"
      ]
    },
    {
      category: "Offences Against Human Body",
      sections: ["299-377"],
      description: "Murder, culpable homicide, hurt, assault, and related bodily offences",
      process: [
        "Crime scene preservation and forensic examination",
        "Post-mortem and medical evidence collection",
        "Witness statements and identification",
        "Arrest and custodial procedures",
        "Investigation completion within statutory timeframe",
        "Trial with medical and scientific evidence"
      ]
    },
    {
      category: "Offences Against Property",
      sections: ["378-462"],
      description: "Theft, robbery, dacoity, criminal breach of trust, and property crimes",
      process: [
        "Complaint registration and preliminary inquiry",
        "Scene of crime examination",
        "Recovery of stolen property",
        "Investigation of financial transactions",
        "Charge sheet with property valuation",
        "Trial with emphasis on property recovery"
      ]
    },
    {
      category: "Offences Relating to Marriage",
      sections: ["493-498A"],
      description: "Bigamy, adultery, cruelty, and marriage-related offences",
      process: [
        "Complaint by aggrieved party",
        "Counseling and mediation attempts",
        "Investigation with family background verification",
        "Evidence collection including documentary proof",
        "Trial with consideration of family welfare",
        "Appropriate relief and rehabilitation measures"
      ]
    },
    {
      category: "Criminal Intimidation & Defamation",
      sections: ["499-510"],
      description: "Defamation, criminal intimidation, and reputation-related crimes",
      process: [
        "Complaint under Section 199 CrPC",
        "Court's permission for prosecution",
        "Service of process to accused",
        "Evidence regarding publication and impact",
        "Trial with defenses of truth and public good",
        "Appropriate remedies and damages"
      ]
    }
  ];

  const legalProcess = [
    {
      stage: "Pre-Investigation",
      steps: [
        "Receipt of complaint/information",
        "Preliminary inquiry and verification",
        "Decision on registration of FIR",
        "Assignment of investigating officer"
      ]
    },
    {
      stage: "Investigation",
      steps: [
        "Crime scene examination",
        "Collection of physical evidence",
        "Recording of witness statements",
        "Arrest procedures if required",
        "Interrogation and confession recording",
        "Forensic analysis and expert opinions"
      ]
    },
    {
      stage: "Charge Sheet",
      steps: [
        "Completion of investigation",
        "Preparation of charge sheet",
        "Filing before appropriate court",
        "Service of process to accused"
      ]
    },
    {
      stage: "Trial",
      steps: [
        "Framing of charges",
        "Examination of prosecution witnesses",
        "Defense evidence and arguments",
        "Final arguments and judgment",
        "Sentencing if conviction",
        "Appeal provisions and procedures"
      ]
    }
  ];

  const downloadPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white print:bg-gray-900 print:text-white">
        <div className="container mx-auto px-6 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <Scale className="w-12 h-12 mr-3" />
              <h1 className="text-4xl font-bold">BharatLaws</h1>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Professional Legal Services
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-4xl mx-auto">
              Comprehensive Legal Solutions for Indian Penal Code Sections and Criminal Law Practice
            </p>
            <div className="flex justify-center print:hidden">
              <button 
                onClick={downloadPDF}
                className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors duration-300 flex items-center"
              >
                <Download className="w-5 h-5 mr-2" />
                Download PDF Guide
              </button>
            </div>
          </div>
        </div>
      </header>
      

      {/* Services Overview */}
      <section className="py-16 bg-gray-50 print:bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Professional Services</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Comprehensive legal services designed to address all aspects of criminal law practice with expertise in Indian Penal Code provisions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden"
              >
                <div className="p-8">
                  <div className="flex items-start mb-6">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-3 rounded-lg mr-4 flex-shrink-0">
                      {service.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600">{service.description}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Service Features:</h4>
                    <div className="grid md:grid-cols-2 gap-2">
                      {service.features.map((feature, index) => (
                        <div key={index} className="flex items-start text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Deliverables:</h4>
                    <div className="space-y-2">
                      {service.deliverables.map((deliverable, index) => (
                        <div key={index} className="flex items-center text-sm">
                          <FileText className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0" />
                          <span className="text-gray-700">{deliverable}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IPC Sections Process */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">IPC Sections & Legal Process</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Comprehensive guide to Indian Penal Code sections and their corresponding legal procedures
            </p>
          </div>

          <div className="space-y-8">
            {ipcSections.map((section, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg p-8 border border-gray-200"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{section.category}</h3>
                    <p className="text-gray-600 mb-2">{section.description}</p>
                    <div className="flex items-center text-sm text-blue-600">
                      <BookOpen className="w-4 h-4 mr-1" />
                      Sections: {section.sections.join(", ")}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Legal Process & Procedure:</h4>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {section.process.map((step, stepIndex) => (
                      <div key={stepIndex} className="bg-white p-4 rounded-lg border border-gray-200">
                        <div className="flex items-start">
                          <div className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0 mt-1">
                            {stepIndex + 1}
                          </div>
                          <span className="text-sm text-gray-700">{step}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* General Legal Process */}
      <section className="py-16 bg-gray-50 print:bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Criminal Law Process Framework</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Step-by-step guide to criminal law procedures from investigation to trial
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {legalProcess.map((stage, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
                <div className="text-center mb-6">
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{stage.stage}</h3>
                </div>

                <div className="space-y-3">
                  {stage.steps.map((step, stepIndex) => (
                    <div key={stepIndex} className="flex items-start">
                      <ChevronRight className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-1" />
                      <span className="text-sm text-gray-700">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-indigo-900 text-white print:bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Professional Legal Assistance</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Contact our expert legal team for comprehensive consultation and representation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-blue-800 bg-opacity-50 p-8 rounded-lg">
              <Phone className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Legal Consultation</h3>
              <p className="text-blue-100 mb-4">Professional consultation services</p>
              <p className="font-semibold">+91 98765 43210</p>
            </div>
            <div className="bg-blue-800 bg-opacity-50 p-8 rounded-lg">
              <Mail className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Legal Correspondence</h3>
              <p className="text-blue-100 mb-4">Written legal opinions and advice</p>
              <p className="font-semibold">legal@bharatlaws.com</p>
            </div>
            <div className="bg-blue-800 bg-opacity-50 p-8 rounded-lg">
              <Clock className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Office Hours</h3>
              <p className="text-blue-100 mb-4">Professional availability</p>
              <p className="font-semibold">Mon-Sat: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 print:bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Scale className="w-8 h-8 mr-2" />
                <h3 className="text-xl font-bold">BharatLaws</h3>
              </div>
              <p className="text-gray-400 text-sm">
                Professional legal services specializing in Indian Penal Code sections, criminal law practice, and comprehensive legal solutions.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Practice Areas</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Criminal Law</li>
                <li>IPC Consultation</li>
                <li>Court Representation</li>
                <li>Legal Research</li>
                <li>Compliance Services</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Professional Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Legal Analysis</li>
                <li>Case Consultation</li>
                <li>Document Preparation</li>
                <li>Trial Advocacy</li>
                <li>Legal Training</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Professional Details</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Bar Council Registration</li>
                <li>Professional Insurance</li>
                <li>Continuing Legal Education</li>
                <li>Ethics & Standards</li>
                <li>Client Confidentiality</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 BharatLaws Professional Legal Services. All rights reserved.</p>
            <p className="mt-2">Bar Council Registration No: D/12345/2025 | Professional Indemnity Insured</p>
          </div>
        </div>
      </footer>

      {/* Print Styles */}
      <style jsx>{`
        @media print {
          body { -webkit-print-color-adjust: exact; }
          .print\\:bg-white { background-color: white !important; }
          .print\\:bg-gray-900 { background-color: #111827 !important; }
          .print\\:bg-gray-800 { background-color: #1f2937 !important; }
          .print\\:text-white { color: white !important; }
          .print\\:hidden { display: none !important; }
          @page { 
            margin: 1in; 
            size: A4;
          }
        }
      `}</style>
    </div>
  );
}