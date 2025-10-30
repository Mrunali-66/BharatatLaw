import React, { useState, useRef, useEffect } from 'react';
import { Globe, ArrowLeft, Search, ChevronDown } from 'lucide-react';

const IPCSearchApp = () => {
  const [ipcSections] = useState([
  {
    "title": "Indian Penal Code - Section 1",
    "short_title": "Title and extent of operation of the Code",
    "section_number": 1,
    "keywords": ["title", "extent", "operation", "jurisdiction", "territory", "India", "application"],
    "description": "This section defines the title of the Code and its territorial jurisdiction.",
    "text": "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.",
    "explanation": "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).",
    "notes": [
      "The IPC was originally enacted in 1860 during British colonial rule in India.",
      "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.",
      "This section establishes the geographical jurisdiction of the code's applicability."
    ],
    "amendments": [
      {
        "year": 1951,
        "description": "Amended by the Part B States (Laws) Act, 1951 (Act 3 of 1951)",
        "effect": "Extended the applicability of IPC to Part B States"
      }
    ],
    "case_law": [
      {
        "case": "State of Jammu and Kashmir v. Triloki Nath Khosa",
        "citation": "AIR 1974 SC 1",
        "ruling": "Confirmed that Jammu and Kashmir has its own penal code separate from the IPC"
      }
    ],
    "related_sections": [
      {
        "section": 2,
        "title": "Punishment of offences committed within India"
      },
      {
        "section": 3,
        "title": "Punishment of offences committed beyond but which by law may be tried within India"
      },
      {
        "section": 4,
        "title": "Extension of Code to extra-territorial offences"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 2",
    "short_title": "Punishment of offences committed within India",
    "section_number": 2,
    "keywords": ["punishment", "offences", "within India", "jurisdiction", "India", "legal"],
    "description": "This section establishes the jurisdiction of IPC over offences committed within the territory of India.",
    "text": "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.",
    "explanation": "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.",
    "notes": [
      "This section establishes territorial jurisdiction for criminal offenses in India.",
      "It applies to all persons within India regardless of nationality or citizenship.",
      "The term 'person' includes both natural persons (individuals) and legal persons (corporations).",
      "The words 'and not otherwise' indicate that if an act is not made punishable under the IPC, no punishment can be awarded for it under this Code."
    ],
    "principles": [
      {
        "name": "Principle of Territoriality",
        "description": "Criminal jurisdiction is primarily based on the territory where the offense was committed."
      },
      {
        "name": "Principle of Legality",
        "description": "No person shall be punished for an act that was not defined as an offense under the law at the time of its commission (nullum crimen sine lege)."
      }
    ],
    "case_law": [
      {
        "case": "Mobarik Ali Ahmed v. State of Bombay",
        "citation": "AIR 1957 SC 857",
        "ruling": "Established that Indian courts have jurisdiction over offenses committed within the territorial waters of India."
      },
      {
        "case": "R v. Esop",
        "citation": "(1836) 7 ER 75",
        "ruling": "Established the principle that criminal jurisdiction extends to all persons, including foreigners, who commit offenses within territorial boundaries."
      }
    ],
    "related_sections": [
      {
        "section": 1,
        "title": "Title and extent of operation of the Code"
      },
      {
        "section": 3,
        "title": "Punishment of offences committed beyond but which by law may be tried within India"
      },
      {
        "section": 4,
        "title": "Extension of Code to extra-territorial offences"
      },
      {
        "section": 188,
        "title": "Disobedience to order duly promulgated by public servant"
      }
    ],
    "exceptions": [
      {
        "description": "Diplomatic immunity",
        "explanation": "Foreign diplomats enjoy immunity from criminal prosecution under the Vienna Convention on Diplomatic Relations, 1961."
      },
      {
        "description": "Special legislation",
        "explanation": "Certain special laws may override or complement the IPC for specific offenses."
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 3",
    "short_title": "Punishment of offences committed beyond, but which by law may be tried within India",
    "section_number": 3,
    "keywords": ["punishment", "offences", "beyond India", "extraterritorial", "jurisdiction", "trial"],
    "description": "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.",
    "text": "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.",
    "explanation": "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.",
    "notes": [
      "This section extends the reach of Indian criminal law beyond territorial borders in specific circumstances.",
      "It applies only when another Indian law specifically provides for extraterritorial jurisdiction.",
      "This section does not itself create extraterritorial jurisdiction but relies on other laws to do so."
    ],
    "examples_of_applicable_laws": [
      {
        "law": "The Indian Passport Act, 1967",
        "provision": "Section 12",
        "scenario": "Forgery of Indian passport committed abroad"
      },
      {
        "law": "The Prevention of Corruption Act, 1988",
        "provision": "Section 1(2)",
        "scenario": "Bribery by Indian officials outside India"
      },
      {
        "law": "The Protection of Children from Sexual Offences Act, 2012",
        "provision": "Section 1(2)",
        "scenario": "Sexual offenses against children committed by Indian nationals abroad"
      }
    ],
    "case_law": [
      {
        "case": "State v. Someshwar Sahay",
        "citation": "AIR 1958 Cal 142",
        "ruling": "Affirmed that this section applies only when another law expressly provides for extraterritorial jurisdiction."
      },
      {
        "case": "Mohammed Saeed v. U.P. State",
        "citation": "AIR 1956 All 177",
        "ruling": "Established that the extraterritorial offense must be specifically made triable in India by another law for Section 3 to apply."
      }
    ],
    "related_sections": [
      {
        "section": 2,
        "title": "Punishment of offences committed within India"
      },
      {
        "section": 4,
        "title": "Extension of Code to extra-territorial offences"
      },
      {
        "section": 188,
        "title": "Disobedience to order duly promulgated by public servant"
      }
    ],
    "principles": [
      {
        "name": "Principle of Delegated Extraterritoriality",
        "description": "This section does not itself create extraterritorial jurisdiction but relies on other laws to establish it."
      },
      {
        "name": "Principle of Legislative Reference",
        "description": "Section 3 acts as a reference provision that applies the IPC to extraterritorial offenses when other laws create such jurisdiction."
      }
    ]
  },
   {
    "title": "Indian Penal Code - Section 4",
    "short_title": "Extension of Code to extra-territorial offences",
    "section_number": 4,
     "keywords": ["extension", "code", "extraterritorial", "offences", "jurisdiction"],
    "description": "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.",
    "text": "The provisions of this Code apply also to any offence committed by—\n(1) any citizen of India in any place without and beyond India;\n(2) any person on any ship or aircraft registered in India wherever it may be;\n(3) any person in any place without and beyond India committing offence targeting a computer resource located in India.\nExplanation.—In this section—\n(a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code;\n(b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).",
    "explanation": "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.",
    "notes": [
      "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.",
      "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.",
      "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrime concerns."
    ],
    "key_provisions": [
      {
        "subsection": "4(1)",
        "principle": "Nationality Principle",
        "explanation": "Extends jurisdiction to all Indian citizens for offenses committed anywhere in the world."
      },
      {
        "subsection": "4(2)",
        "principle": "Flag Principle",
        "explanation": "Extends jurisdiction to any person (Indian or foreign) on Indian ships or aircraft regardless of location."
      },
      {
        "subsection": "4(3)",
        "principle": "Effects Doctrine",
        "explanation": "Extends jurisdiction to any person who targets computer resources located in India, regardless of the perpetrator's location or nationality."
      }
    ],
    "case_law": [
      {
        "case": "Central Bank of India v. Ram Narain",
        "citation": "AIR 1955 SC 36",
        "ruling": "Confirmed that offenses committed by Indian citizens abroad are subject to Indian criminal law under Section 4(1)."
      },
      {
        "case": "State of Maharasthra v. Abu Salem Abdul Kayyum Ansari",
        "citation": "(2010) 11 SCC 214",
        "ruling": "Applied Section 4 to prosecute crimes committed outside India by an extradited person."
      },
      {
        "case": "CBI v. Ramesh Gelli",
        "citation": "(2016) 3 SCC 788",
        "ruling": "Clarified the application of Section 4 in conjunction with other special laws."
      }
    ],
    "amendments": [
      {
        "year": 2000,
        "description": "Added subsection (3) and explanation (b) through the Information Technology Act, 2000.",
        "effect": "Extended jurisdiction to cybercrimes targeting computer resources in India."
      }
    ],
    "related_sections": [
      {
        "section": 1,
        "title": "Title and extent of operation of the Code"
      },
      {
        "section": 2,
        "title": "Punishment of offences committed within India"
      },
      {
        "section": 3,
        "title": "Punishment of offences committed beyond but which by law may be tried within India"
      },
      {
        "section": 188,
        "title": "Disobedience to order duly promulgated by public servant"
      }
    ],
    "limitations": [
      {
        "limitation": "Dual Criminality",
        "explanation": "In practice, the principle of dual criminality may sometimes be applied, requiring that the act be criminal in both the country where it was committed and in India."
      },
      {
        "limitation": "International Comity",
        "explanation": "Prosecution may be limited by considerations of international relations and respect for other nations' sovereignty."
      },
      {
        "limitation": "Practical Enforcement",
        "explanation": "Difficulty in gathering evidence and apprehending offenders from foreign jurisdictions may limit practical enforcement."
      }
    ]
  },
   {
    "title": "Indian Penal Code - Section 5",
    "short_title": "Certain laws not to be affected by this Act",
    "section_number": 5,
     "keywords": ["extra territorial jurisdiction", "offences", "criminal", "jurisdiction", "laws"],
    "description": "This section preserves the operation of certain special laws that are not affected by the provisions of the IPC.",
    "text": "Nothing in this Act shall affect the provisions of any Act for punishing mutiny and desertion of officers, soldiers, sailors or airmen in the service of the Government of India or the provisions of any special or local law.",
    "explanation": "Section 5 establishes that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.",
    "notes": [
      "This section recognizes the need for specialized laws for certain contexts, particularly military discipline.",
      "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.",
      "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.",
      "The term 'local law' refers to laws applicable only to particular geographical areas."
    ],
    "scope": [
      {
        "category": "Military Laws",
        "examples": [
          "Army Act, 1950",
          "Navy Act, 1957",
          "Air Force Act, 1950"
        ],
        "explanation": "These laws establish separate codes of conduct and punishment for military personnel."
      },
      {
        "category": "Special Laws",
        "examples": [
          "Prevention of Corruption Act, 1988",
          "Narcotic Drugs and Psychotropic Substances Act, 1985",
          "Protection of Children from Sexual Offences Act, 2012"
        ],
        "explanation": "These laws deal with specific offenses in greater detail than the IPC."
      },
      {
        "category": "Local Laws",
        "examples": [
          "State-specific criminal laws",
          "Municipal regulations with penal provisions"
        ],
        "explanation": "These laws apply only to specific geographical regions."
      }
    ],
    "case_law": [
      {
        "case": "State of Bihar v. Murad Ali Khan",
        "citation": "AIR 1989 SC 1",
        "ruling": "Established that when a special law and general law (IPC) both cover an offense, the special law prevails to the extent of the inconsistency."
      },
      {
        "case": "Jeewan Kumar Raut v. CBI",
        "citation": "(2009) 7 SCC 526",
        "ruling": "Clarified the relationship between general provisions of IPC and special statutes in cases of overlapping jurisdiction."
      },
      {
        "case": "Anil Hada v. Indian Acrylic Ltd.",
        "citation": "(2000) 1 SCC 1",
        "ruling": "Established that in case of conflict between IPC and special law, the principle of 'generalia specialibus non derogant' (general provisions do not override special provisions) applies."
      }
    ],
    "principles": [
      {
        "name": "Principle of Speciality",
        "description": "Special laws prevail over general laws when both cover the same subject matter."
      },
      {
        "name": "Doctrine of Harmonious Construction",
        "description": "Courts attempt to interpret the IPC and special laws to give effect to both without unnecessary conflict."
      }
    ],
    "related_sections": [
      {
        "section": 1,
        "title": "Title and extent of operation of the Code"
      },
      {
        "section": 40,
        "title": "Definitions of 'offence', 'special law', and 'local law'"
      }
    ],
    "implications": [
      {
        "implication": "Concurrent Prosecution",
        "explanation": "In some cases, a person may be prosecuted under both the IPC and a special law for different aspects of the same act."
      },
      {
        "implication": "Military Justice System",
        "explanation": "Military personnel are subject to both the IPC for civilian offenses and military law for service-related offenses."
      },
      {
        "implication": "Legislative Policy",
        "explanation": "This section reflects the legislative policy of allowing specialized legal regimes to operate alongside the general criminal code."
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 6",
    "short_title": "Definitions in the Code to be understood subject to exceptions",
    "section_number": 6,
    "keywords": ["definitions", "exceptions", "interpretation", "general exceptions","laws in force", "repeal", "continuance", "application", "law", "enactments", "IPC"],
    "description": "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.",
    "text": "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.",
    "explanation": "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.",
    "notes": [
      "This is a rule of interpretation that applies to the entire IPC.",
      "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.",
      "Without this section, each offense would need to explicitly reference all applicable exceptions."
    ],
    "illustrations": [
      {
        "example": "First.—The sections in this Code, which contain definitions of offences, do not express that a child under seven years of age cannot commit such offences; but the definitions are to be understood subject to the general exception which provides that nothing shall be an offence which is done by a child under seven years of age.",
        "explanation": "Although individual offense definitions do not specify that children under seven cannot commit those offenses, Section 82 in Chapter IV establishes this exception, and it applies to all offenses."
      },
      {
        "example": "Second.—A, a police officer, without warrant, apprehends Z who has committed murder. Here A is not guilty of the offence of wrongful confinement; for he was bound by law to apprehend Z, and therefore the case falls within the general exception which provides that 'nothing is an offence which is done by a person who is bound by law to do it'.",
        "explanation": "This illustrates the application of Section 76 of the IPC (Act done by a person bound by law) as a general exception that applies to the offense of wrongful confinement without being specifically mentioned in the definition of that offense."
      }
    ],
    "implications": [
      {
        "implication": "Interpretative Efficiency",
        "explanation": "This section streamlines the Code by avoiding repetition of exceptions in each offense definition."
      },
      {
        "implication": "Universal Application of Exceptions",
        "explanation": "Ensures that general exceptions apply uniformly across all offenses without potential for oversight or inconsistency."
      },
      {
        "implication": "Burden of Proof",
        "explanation": "While the prosecution must prove all elements of an offense, the accused typically bears the burden of establishing that their case falls within a general exception."
      }
    ],
    "case_law": [
      {
        "case": "Harbhajan Singh v. State of Punjab",
        "citation": "AIR 1966 SC 97",
        "ruling": "Confirmed that general exceptions in Chapter IV apply to all offenses unless specifically excluded in a particular section."
      },
      {
        "case": "Kehar Singh v. State (Delhi Administration)",
        "citation": "AIR 1988 SC 1883",
        "ruling": "Established that the burden is on the accused to prove the applicability of a general exception to their case."
      }
    ],
    "related_sections": [
      {
        "section": "76-106",
        "title": "Chapter IV - General Exceptions"
      }
    ],
    "principles": [
      {
        "name": "Principle of Economy in Legislation",
        "description": "Avoids unnecessary repetition by making general exceptions applicable to all offenses through a single provision."
      },
      {
        "name": "Principle of Coherent Interpretation",
        "description": "Ensures that the Code is read as a coherent whole, with general exceptions applying consistently throughout."
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 7",
    "short_title": "Sense of expression once explained",
    "section_number": 7,
    "keywords": ["savings", "effect", "law", "existing laws", "continuation","expressions", "explanation", "interpretation", "consistency", "legal terms"],
    "description": "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.",
    "text": "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.",
    "explanation": "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.",
    "notes": [
      "This is a rule of consistent interpretation that applies to the entire IPC.",
      "It prevents different interpretations of the same term in different sections of the Code.",
      "It adds certainty and predictability to the application of criminal law."
    ],
    "purpose": {
      "primary": "Uniformity of Terminology",
      "description": "To ensure that terms and expressions are interpreted consistently throughout the Code, preventing confusion or ambiguity that might arise from varying interpretations."
    },
    "implications": [
      {
        "implication": "Judicial Interpretation",
        "explanation": "Courts must apply defined terms consistently across different sections of the IPC."
      },
      {
        "implication": "Cross-Reference Requirement",
        "explanation": "When interpreting a section, one must check if the terms used in that section are defined elsewhere in the Code."
      },
      {
        "implication": "Contextual Limitations",
        "explanation": "A contrary intention in the context of a specific provision may override the general definition."
      }
    ],
    "examples": [
      {
        "term": "Wrongful gain",
        "defined_in": "Section 23",
        "application": "This definition applies consistently whenever 'wrongful gain' is mentioned in the Code."
      },
      {
        "term": "Dishonestly",
        "defined_in": "Section 24",
        "application": "The definition in Section 24 applies whenever the term 'dishonestly' is used in any offense throughout the Code."
      },
      {
        "term": "Document",
        "defined_in": "Section 29",
        "application": "The meaning of 'document' as defined in Section 29 applies to all sections where the term is used."
      }
    ],
    "case_law": [
      {
        "case": "State of Maharashtra v. Mayer Hans George",
        "citation": "AIR 1965 SC 722",
        "ruling": "Upheld the principle that terms defined in the Code must be consistently applied unless a contrary intention is clearly indicated."
      },
      {
        "case": "Ramesh Chandra Sahu v. State of Orissa",
        "citation": "(1986) 1 SCC 664",
        "ruling": "Emphasized the importance of Section 7 in ensuring uniform interpretation of legal terms throughout the Code."
      }
    ],
    "related_sections": [
      {
        "section": "11 to 52A",
        "title": "Chapter II - General Explanations"
      }
    ],
    "principles": [
      {
        "name": "Principle of Consistency",
        "description": "Ensures consistent interpretation of terms throughout the statute."
      },
      {
        "name": "Principle of Legal Certainty",
        "description": "Provides predictability in how courts will interpret and apply terminology in the Code."
      },
      {
        "name": "Rule Against Internal Contradictions",
        "description": "Prevents internal contradictions within the Code by mandating consistent use of defined terms."
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 8",
    "short_title": "Gender",
    "section_number": 8,
    "keywords": ["gender", "masculine", "feminine", "interpretation", "meaning"],
    "description": "This section establishes that words importing the masculine gender shall be taken to include females.",
    "text": "The pronoun 'he' and its derivatives are used of any person, whether male or female.",
    "explanation": "Section 8 clarifies that whenever the masculine pronoun 'he' or its derivatives (him, his, himself) are used in the IPC, they refer to any person regardless of gender. This ensures that all provisions of the Code apply equally to all persons irrespective of their gender.",
    "notes": [
      "This is an interpretative provision that applies throughout the IPC.",
      "It reflects the drafting style prevalent at the time of the Code's creation in 1860.",
      "Modern legislative drafting tends to use gender-neutral language directly rather than relying on such interpretative provisions."
    ],
    "purpose": {
      "primary": "Gender Neutrality in Application",
      "description": "To ensure that all provisions of the IPC apply equally to persons of all genders, despite the use of masculine pronouns in the text."
    },
    "historical_context": {
      "drafting_convention": "In the 19th century, it was common drafting practice to use masculine pronouns as generic terms referring to all persons.",
      "evolution": "Modern statutes often use gender-neutral language directly or include similar interpretative provisions."
    },
    "implications": [
      {
        "implication": "Equal Application",
        "explanation": "All offenses, defenses, and procedures in the IPC apply equally to all persons regardless of gender."
      },
      {
        "implication": "Interpretation Guide",
        "explanation": "Courts must read all masculine pronouns in the Code as applying to any person regardless of gender."
      },
      {
        "implication": "Legislative Economy",
        "explanation": "Avoided the need to specify both genders throughout the Code, which would have made the text more verbose."
      }
    ],
    "case_law": [
      {
        "case": "Pratibha Rani v. Suraj Kumar",
        "citation": "AIR 1985 SC 628",
        "ruling": "Affirmed that provisions using masculine pronouns apply equally to women in the context of criminal law."
      },
      {
        "case": "Padmavathi v. State of Tamil Nadu",
        "citation": "(1997) 9 SCC 589",
        "ruling": "Applied Section 8 to confirm that offenses described using masculine pronouns are equally applicable when committed by or against women."
      }
    ],
    "related_provisions": [
      {
        "provision": "Section 13 of the General Clauses Act, 1897",
        "text": "In all Central Acts and Regulations, unless there is anything repugnant in the subject or context, words importing the masculine gender shall be taken to include females.",
        "relationship": "Similar provision applicable to all Central Acts, complementing Section 8 of the IPC"
      }
    ],
    "modern_context": {
      "gender_inclusivity": "While Section 8 ensures legal application to all genders, it does not explicitly recognize gender identities beyond the binary. Modern interpretations tend to read this section inclusively.",
      "reform_suggestions": "Some legal scholars have suggested updating this section to explicitly include all gender identities in more inclusive language."
    },
    "related_sections": [
      {
        "section": "10",
        "title": "Man, Woman"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 9",
    "short_title": "Number",
    "section_number": 9,
    "keywords": ["singular", "plural", "interpretation", "meaning"],
    "description": "This section establishes that words importing the singular number shall be taken to include the plural, and vice versa.",
    "text": "Unless the contrary appears from the context, words importing the singular number include the plural number, and words importing the plural number include the singular number.",
    "explanation": "Section 9 is an interpretative provision that ensures words in singular form in the IPC also apply to plural instances, and words in plural form also apply to singular instances, unless the context clearly indicates otherwise.",
    "notes": [
      "This is a standard interpretative provision found in many statutes.",
      "It eliminates the need to specify both singular and plural forms throughout the Code.",
      "The phrase 'unless the contrary appears from the context' introduces an important qualification that context may override this general rule."
    ],
    "purpose": {
      "primary": "Legislative Economy",
      "description": "To avoid unnecessary repetition and verbosity in the Code by allowing singular terms to apply to multiple instances and plural terms to apply to single instances."
    },
    "applications": [
      {
        "scenario": "Section 378 defines theft as 'Whoever intends to take dishonestly any movable property...'",
        "application": "The singular 'any movable property' applies to both single items and multiple items taken in one act of theft."
      },
      {
        "scenario": "Section 319 defines 'hurt' as causing 'bodily pain, disease or infirmity to any person'",
        "application": "This applies whether pain is caused to one person or multiple persons."
      },
      {
        "scenario": "Section 499 on defamation refers to 'imputations concerning any person'",
        "application": "The provision applies whether defamatory statements concern one person or multiple people."
      }
    ],
    "implications": [
      {
        "implication": "Comprehensive Coverage",
        "explanation": "Ensures provisions cover both single and multiple instances without requiring explicit statement."
      },
      {
        "implication": "Contextual Interpretation",
        "explanation": "The qualification 'unless the contrary appears from the context' requires careful reading of each provision to determine if context limits application to either singular or plural."
      },
      {
        "implication": "Judicial Flexibility",
        "explanation": "Gives courts flexibility to interpret provisions according to their purpose and the facts of each case."
      }
    ],
    "case_law": [
      {
        "case": "State of Maharashtra v. Mohd. Yakub",
        "citation": "(1980) 3 SCC 57",
        "ruling": "Applied Section 9 to interpret a provision referring to 'weapon' to include multiple weapons."
      },
      {
        "case": "Bhagirath v. Delhi Administration",
        "citation": "AIR 1975 SC 1267",
        "ruling": "Used Section 9 to interpret a provision mentioning 'offense' to include multiple offenses."
      }
    ],
    "related_provisions": [
      {
        "provision": "Section 13 of the General Clauses Act, 1897",
        "text": "In all Central Acts and Regulations, unless there is anything repugnant in the subject or context, words in the singular shall include the plural, and vice versa.",
        "relationship": "Similar provision applicable to all Central Acts, complementing Section 9 of the IPC"
      }
    ],
    "limitations": {
      "contextual_override": "The phrase 'unless the contrary appears from the context' means that in some provisions, the context may indicate that only singular or only plural application is intended.",
      "specific_quantity_terms": "When a provision specifically mentions numbers or quantities (such as 'three or more persons'), Section 9 does not override these specific limitations."
    },
    "related_sections": [
      {
        "section": "8",
        "title": "Gender"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 10",
    "short_title": "Man, Woman",
    "section_number": 10,
    "keywords": ["singular", "plural", "interpretation", "meaning"],
    "description": "This section defines the terms 'man' and 'woman' as used throughout the Indian Penal Code.",
    "text": "The word 'man' denotes a male human being of any age; the word 'woman' denotes a female human being of any age.",
    "explanation": "Section 10 provides clear definitions for the terms 'man' and 'woman' as used in the IPC. It specifies that these terms refer to male and female human beings of any age, respectively, including children, adults, and the elderly.",
    "notes": [
      "This definition ensures that provisions referring to 'man' or 'woman' apply regardless of the person's age.",
      "Unlike some other legal contexts where 'man' might refer only to adult males, in the IPC it includes male children.",
      "Similarly, 'woman' includes female children, unlike some contexts where it might refer only to adult females."
    ],
    "purpose": {
      "primary": "Comprehensive Scope",
      "description": "To ensure provisions using these terms apply to persons of all ages, eliminating potential ambiguity about whether children are included."
    },
    "implications": [
      {
        "implication": "Age-Inclusive Application",
        "explanation": "Offenses specifying 'man' or 'woman' as perpetrator or victim apply regardless of the person's age."
      },
      {
        "implication": "Distinction from Adult-Specific Terms",
        "explanation": "Distinguishes these terms from others like 'adult' that specifically denote age requirements."
      },
      {
        "implication": "Gender-Specific Provisions",
        "explanation": "Allows the Code to create gender-specific offenses or protections where deemed necessary."
      }
    ],
    "significant_applications": [
      {
        "provision": "Section 304B (Dowry Death)",
        "relevance": "Specifically refers to the death of a 'woman', applying to females of any age who die in dowry-related circumstances."
      },
      {
        "provision": "Section 375 (Rape)",
        "relevance": "Defines rape as committed by a 'man' against a 'woman', with specific age-related clauses included separately."
      },
      {
        "provision": "Section 354 (Assault on Woman with Intent to Outrage her Modesty)",
        "relevance": "Applies to assault on any 'woman' regardless of age."
      }
    ],
    "case_law": [
      {
        "case": "Pratap Misra v. State of Orissa",
        "citation": "AIR 1977 SC 1307",
        "ruling": "Applied Section 10 to confirm that provisions protecting 'women' extend to female children as well."
      },
      {
        "case": "State of Punjab v. Major Singh",
        "citation": "AIR 1967 SC 63",
        "ruling": "Confirmed that a female infant falls within the definition of 'woman' for the purposes of Section 354 of the IPC."
      }
    ],
    "constitutional_context": {
      "equality_considerations": "While the IPC makes certain distinctions based on gender, these distinctions must be interpreted in light of constitutional guarantees of equality under Articles 14 and 15 of the Indian Constitution.",
      "protective_discrimination": "Some gender-specific provisions may be justified under the doctrine of protective discrimination where they aim to address historical disadvantages or biological differences."
    },
    "modern_debates": {
      "gender_identity": "The binary definition in Section 10 does not explicitly address transgender, non-binary, or other gender identities.",
      "legal_developments": "Recent judicial pronouncements, particularly NALSA v. Union of India (2014), have recognized transgender identities, raising questions about the interpretation of gender-specific provisions in the IPC."
    },
    "related_sections": [
      {
        "section": "8",
        "title": "Gender"
      }
    ]
  },
  {
  "title": "Indian Penal Code - Section 11",
  "short_title": "Person",
  "section_number": 11,
  "keywords": ["plural", "singular", "interpretation", "meaning"],
  "description": "This section defines the term 'person' as used throughout the Indian Penal Code.",
  "text": "The word 'person' includes any Company or Association or body of persons, whether incorporated or not.",
  "explanation": "Section 11 establishes that the term 'person' in the IPC is not limited to natural persons (individuals) but extends to artificial legal entities such as companies, associations, and other bodies of persons, regardless of whether they are incorporated or unincorporated.",
  "notes": [
    "This is an inclusive definition that expands the meaning of 'person' beyond natural persons.",
    "It enables the application of certain provisions of the IPC to legal entities.",
    "The phrase 'whether incorporated or not' ensures that both registered entities and unregistered groups are covered."
  ],
  "purpose": {
    "primary": "Extended Liability",
    "description": "To ensure that legal entities can be held responsible for criminal actions where appropriate, rather than limiting criminal liability solely to natural persons."
  },
  "implications": [
    {
      "implication": "Corporate Criminal Liability",
      "explanation": "Allows for companies and other legal entities to be held criminally liable for offenses under appropriate circumstances."
    },
    {
      "implication": "Representative Liability",
      "explanation": "When a company is deemed to have committed an offense, responsible individuals within the company may also be held liable."
    },
    {
      "implication": "Practical Limitations",
      "explanation": "Certain offenses, by their nature, can only be committed by natural persons (e.g., offenses requiring physical actions like assault)."
    }
  ],
  "types_of_persons_covered": [
    {
      "type": "Natural Persons",
      "description": "Individual human beings"
    },
    {
      "type": "Incorporated Companies",
      "description": "Companies registered under the Companies Act or similar legislation"
    },
    {
      "type": "Statutory Corporations",
      "description": "Bodies created by specific legislative acts"
    },
    {
      "type": "Registered Societies",
      "description": "Associations registered under the Societies Registration Act"
    },
    {
      "type": "Partnerships",
      "description": "Business entities formed by agreement between partners"
    },
    {
      "type": "Unincorporated Associations",
      "description": "Groups of persons without formal legal registration"
    }
  ],
  "case_law": [
    {
      "case": "Standard Chartered Bank v. Directorate of Enforcement",
      "citation": "(2005) 4 SCC 530",
      "ruling": "Affirmed that companies can be prosecuted and punished for offenses, with fines being the appropriate punishment where imprisonment is prescribed."
    },
    {
      "case": "Iridium India Telecom Ltd. v. Motorola Inc.",
      "citation": "(2011) 1 SCC 74",
      "ruling": "Established that companies can be held liable for offenses requiring mens rea (criminal intent) through the doctrine of attribution."
    },
    {
      "case": "Assistant Commissioner v. Velliappa Textiles Ltd.",
      "citation": "(2003) 11 SCC 405",
      "ruling": "Discussed the limitations of corporate criminal liability where the punishment prescribed is imprisonment only."
    }
  ],
  "limitations": [
    {
      "limitation": "Nature of Punishment",
      "explanation": "When only imprisonment is specified as punishment, legal entities cannot be directly subjected to such punishment, though fines may be imposed."
    },
    {
      "limitation": "Offenses Requiring Personal Action",
      "explanation": "Certain offenses inherently require human action or human mental states that cannot be directly attributed to a corporation."
    }
  ],
  "related_provisions": [
    {
      "provision": "Section 11 of the General Clauses Act, 1897",
      "text": "The word 'person' shall include any company or association or body of individuals, whether incorporated or not.",
      "relationship": "Nearly identical provision applicable to all Central Acts"
    },
    {
      "provision": "Section 2(31) of the Income Tax Act, 1961",
      "relationship": "Similar definition of 'person' for tax law purposes, showing consistency across legal domains"
    }
  ],
  "related_sections": [
    {
      "section": "8",
      "title": "Gender"
    },
    {
      "section": "10",
      "title": "Man, Woman"
    }
  ]
  },
  {
    "title": "Indian Penal Code - Section 12",
    "short_title": "Public",
    "section_number": 12,
    "keywords": ["man", "male", "definition"],
    "description": "This section defines the word 'public' as used in various provisions of the Indian Penal Code.",
    "text": "The word 'public' includes any class of the public or any community.",
    "explanation": "Section 12 establishes that the term 'public' in the IPC is not limited to the entire population but includes any class or section of the public or any community. This expansive definition ensures that offenses against specific groups or communities are treated as offenses against the public.",
    "notes": [
      "This is an inclusive definition that broadens the scope of 'public' beyond its ordinary meaning.",
      "It enables the application of public-related offenses to cases involving specific segments of society.",
      "The definition is particularly important for offenses related to public tranquility, public health, and public decency."
    ],
    "purpose": {
      "primary": "Inclusive Protection",
      "description": "To ensure that provisions aimed at protecting the public interest also protect the interests of specific groups, classes, or communities within society."
    },
    "scope_of_definition": [
      {
        "term": "Class of the public",
        "explanation": "Any identifiable segment or section of the general population based on profession, location, shared characteristics, etc."
      },
      {
        "term": "Community",
        "explanation": "A group of people sharing common interests, religion, ethnicity, language, or other identifying factors."
      }
    ],
    "practical_applications": [
      {
        "offense": "Section 268 (Public Nuisance)",
        "application": "An act causing annoyance specifically to residents of a particular locality constitutes a public nuisance."
      },
      {
        "offense": "Section 295 (Defiling places of worship)",
        "application": "Damaging a place of worship of a specific religious community is an offense against the public."
      },
      {
        "offense": "Section 153A (Promoting enmity between groups)",
        "application": "Actions targeting specific communities are considered offenses against public tranquility."
      }
    ],
    "implications": [
      {
        "implication": "Group Protection",
        "explanation": "Allows for prosecution of offenses affecting specific communities or groups rather than requiring impact on the general populace."
      },
      {
        "implication": "Social Harmony",
        "explanation": "Recognizes that peaceful coexistence between various communities and classes constitutes public interest."
      },
      {
        "implication": "Minority Protection",
        "explanation": "Ensures that smaller communities or classes receive the same protection as the majority."
      }
    ],
    "case_law": [
      {
        "case": "Ramji Lal Modi v. State of U.P.",
        "citation": "AIR 1957 SC 620",
        "ruling": "Applied the definition of 'public' to include religious communities in the context of offenses against religious feelings."
      },
      {
        "case": "Shreya Singhal v. Union of India",
        "citation": "(2015) 5 SCC 1",
        "ruling": "Discussed the application of Section 12 in the context of public order offenses and free speech."
      },
      {
        "case": "Swaran Singh v. State",
        "citation": "AIR 1957 P&H 209",
        "ruling": "Confirmed that activities affecting a particular section of society fall within the meaning of 'public' under Section 12."
      }
    ],
    "application_in_constitutional_context": {
      "fundamental_rights": "The broad definition of 'public' must be interpreted in harmony with fundamental rights, particularly freedom of speech and expression under Article 19(1)(a).",
      "reasonable_restrictions": "The definition helps clarify the scope of 'public order' as a ground for reasonable restrictions under Article 19(2)."
    },
    "related_concepts": [
      {
        "concept": "Public order",
        "relationship": "Different from but related to 'public' as defined in Section 12; refers to the orderly state of society."
      },
      {
        "concept": "Public policy",
        "relationship": "Broader concept encompassing general welfare and interest of society as a whole."
      }
    ],
    "related_sections": [
      {
        "section": "268",
        "title": "Public nuisance"
      },
      {
        "section": "153A",
        "title": "Promoting enmity between different groups"
      },
      {
        "section": "295",
        "title": "Injuring or defiling place of worship"
      },
      {
        "section": "Chapter VIII",
        "title": "Offences against the Public Tranquillity"
      },
      {
        "section": "Chapter XIV",
        "title": "Offences affecting the Public Health, Safety, Convenience, Decency and Morals"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 13",
    "short_title": "[Repealed]",
    "section_number": 13,
    "keywords": ["woman", "female", "definition"],
    "description": "This section, which originally defined 'Queen', was repealed by the Adaptation of Laws Order, 1950.",
    "text": "[Repealed by the Adaptation of Laws Order, 1950.]",
    "explanation": "Section 13 of the IPC originally contained a definition of the word 'Queen', relating to the British monarch during colonial rule in India. This section became obsolete after India gained independence and became a republic, and was subsequently repealed through the Adaptation of Laws Order, 1950.",
    "historical_context": [
      {
        "original_text": "The word 'Queen' denotes Her Majesty Queen Victoria, and Her heirs and successors to the British Crown.",
        "period_of_validity": "1860-1950",
        "explanation": "The section was relevant during British colonial rule when the Indian Penal Code was initially enacted in 1860."
      },
      {
        "event": "Indian Independence Act, 1947",
        "significance": "After India gained independence on August 15, 1947, references to the British Crown became largely obsolete."
      },
      {
        "event": "Constitution of India, 1950",
        "significance": "When India became a republic on January 26, 1950, all remaining constitutional ties with the British Crown were severed."
      },
      {
        "event": "Adaptation of Laws Order, 1950",
        "significance": "This order was issued to adapt pre-independence laws to the republican context, removing references to the British Crown."
      }
    ],
    "reasons_for_repeal": [
      {
        "reason": "Constitutional Change",
        "explanation": "India's transition from a British dominion to a sovereign republic made references to the British monarch inappropriate."
      },
      {
        "reason": "Sovereignty",
        "explanation": "References to foreign monarchs were inconsistent with India's status as a sovereign nation."
      },
      {
        "reason": "Legislative Modernization",
        "explanation": "The repeal was part of a broader effort to update colonial-era laws to reflect India's independence."
      }
    ],
    "legal_implications": [
      {
        "implication": "References in Other Sections",
        "explanation": "Where the word 'Queen' appeared in other sections of the IPC, these references were either removed or replaced with appropriate terms such as 'Government of India' or 'State'."
      },
      {
        "implication": "Historical Interpretation",
        "explanation": "For historical cases decided before 1950, the original meaning of 'Queen' remains relevant for understanding those judgments."
      },
      {
        "implication": "Transitional Provisions",
        "explanation": "The Adaptation of Laws Order included transitional provisions to ensure legal continuity despite the terminological changes."
      }
    ],
    "similar_adaptations": [
      {
        "section": "Section 17",
        "adaptation": "Definition of 'Government' was modified to reflect India's republican status."
      },
      {
        "section": "Various sections",
        "adaptation": "References to 'Her Majesty' or 'Crown' were replaced with appropriate republican equivalents throughout the IPC."
      }
    ],
    "historical_significance": {
      "colonial_legacy": "The repeal of Section 13 symbolizes the transition from colonial legal structures to a sovereign legal system.",
      "legal_continuity": "Despite such repeals and adaptations, the core structure and principles of the IPC were maintained, showing continuity amidst political change."
    },
    "related_sections": [
      {
        "section": "17",
        "title": "Government"
      }
    ],
    "related_legislation": [
      {
        "act": "The Constitution of India, 1950",
        "relationship": "Established India as a sovereign democratic republic, necessitating adaptations to colonial-era laws."
      },
      {
        "act": "The Adaptation of Laws Order, 1950",
        "relationship": "The legal instrument through which Section 13 was repealed, issued under constitutional provisions for adapting existing laws."
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 14",
    "short_title": "Servant of Government",
    "section_number": 14,
    "keywords": ["person", "individual", "definition"],
    "description": "This section defines the term 'servant of Government' as used in the Indian Penal Code.",
    "text": "The words 'servant of Government' denote any officer or servant continued, appointed or employed in India by or under the authority of Government.",
    "explanation": "Section 14 establishes that the expression 'servant of Government' in the IPC refers to any officer or employee who is continued, appointed, or employed in India by or under the authority of the Government.",
    "notes": [
      "This definition is significant for provisions that specifically relate to government servants or that create special offenses or protections for them.",
      "The phrase 'continued, appointed or employed' covers different modes of entry into government service.",
      "The term applies to all levels of government employees, from high-ranking officers to lower-level staff."
    ],
    "key_elements": [
      {
        "element": "Continued",
        "explanation": "Refers to those who were appointed before a certain administrative change but continued in service afterward, such as colonial officers who continued after independence."
      },
      {
        "element": "Appointed",
        "explanation": "Refers to formal appointment to a government post through established procedures."
      },
      {
        "element": "Employed",
        "explanation": "Covers those in government employment who may not have formal 'appointments' but are engaged to perform government functions."
      },
      {
        "element": "By or under the authority of Government",
        "explanation": "Indicates that the appointment or employment must derive from governmental authority, either directly or indirectly."
      }
    ],
    "scope_of_application": [
      {
        "category": "Central Government Employees",
        "examples": "IAS officers, central secretariat staff, employees of central PSUs"
      },
      {
        "category": "State Government Employees",
        "examples": "State civil servants, staff of state departments, state police"
      },
      {
        "category": "Judicial Officers",
        "examples": "Judges of various courts, judicial staff"
      },
      {
        "category": "Local Government Employees",
        "examples": "Municipal officers, panchayat employees"
      },
      {
        "category": "Statutory Authorities",
        "examples": "Employees of regulatory bodies and statutory corporations"
      }
    ],
    "relevant_provisions": [
      {
        "section": "Section 21",
        "relationship": "Defines 'public servant' more broadly than 'servant of Government', including many officials not directly employed by the government."
      },
      {
        "section": "Section 167",
        "title": "Public servant framing an incorrect document with intent to cause injury",
        "relationship": "Applies specifically to government servants who prepare incorrect documents."
      },
      {
        "section": "Section 197, CrPC",
        "title": "Prosecution of Judges and public servants",
        "relationship": "Provides procedural protection to government servants for acts done in official capacity."
      }
    ],
    "case_law": [
      {
        "case": "State of Uttar Pradesh v. Paras Nath Singh",
        "citation": "AIR 2009 SC 1401",
        "ruling": "Clarified the distinction between 'servant of Government' and 'public servant' in the context of protective provisions."
      },
      {
        "case": "K.C. Sareen v. CBI, Chandigarh",
        "citation": "(2001) 6 SCC 584",
        "ruling": "Discussed the scope of governmental authority in determining who qualifies as a servant of Government."
      }
    ],
    "adaptations_post_independence": {
      "interpretation": "After independence, the term 'Government' has been interpreted to include both the Central Government and State Governments as defined in the General Clauses Act.",
      "constitutional_context": "Article 310 of the Constitution provides that civil servants of the Union and States hold office during the pleasure of the President or Governor, respectively, establishing the constitutional basis for government service."
    },
    "distinctions": [
      {
        "term": "Servant of Government (Section 14)",
        "scope": "Limited to those directly employed by or appointed under government authority."
      },
      {
        "term": "Public Servant (Section 21)",
        "scope": "Broader term that includes government servants but also judges, arbitrators, and others performing public functions who may not be directly employed by the government."
      }
    ],
    "related_sections": [
      {
        "section": "21",
        "title": "Public servant"
      },
      {
        "section": "Chapter IX",
        "title": "Offences by or relating to Public Servants"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 17",
    "short_title": "Government",
    "section_number": 17,
    "keywords": ["life", "human life", "definition"],
    "description": "Defines the term 'Government' in the context of the IPC.",
    "text": "The word 'Government' denotes the Central Government or the Government of a State.",
    "explanation": "This section clarifies that references to 'Government' in the IPC pertain to both the Central and State Governments.",
    "notes": [
      "Ensures clarity in legal provisions involving governmental authority.",
      "Applicable to offenses involving or against government entities."
    ],
    "purpose": {
      "primary": "Legal Clarity",
      "description": "To provide a clear definition of 'Government' for consistent application across the IPC."
    },
    "implications": [
      {
        "implication": "Uniform Interpretation",
        "explanation": "Facilitates consistent legal interpretation in cases involving governmental bodies."
      }
    ],
    "significant_applications": [
      {
        "provision": "Offenses involving public servants",
        "relevance": "Determines the scope of government-related offenses."
      }
    ],
    "constitutional_context": {
      "governance": "Supports the constitutional framework by delineating the scope of governmental authority."
    },
    "modern_debates": {
      "federalism": "Debates on balance of power between Central and State Governments."
    },
    "related_sections": [
      {
        "section": "21",
        "title": "Public Servant"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 18",
    "short_title": "India",
    "section_number": 18,
    "keywords": ["dangerous weapon", "weapon", "arms", "definition"],
    "description": "Defines the territorial scope of 'India' for the purposes of the IPC.",
    "text": "'India' means the territory of India excluding the State of Jammu and Kashmir.",
    "explanation": "Originally excluded Jammu and Kashmir due to its special status. After abrogation of Article 370, IPC applies uniformly including J&K.",
    "notes": [
      "Reflects historical constitutional arrangements.",
      "Updated applicability post-2019 constitutional changes."
    ],
    "purpose": {
      "primary": "Jurisdictional Clarity",
      "description": "To delineate the geographical applicability of the IPC."
    },
    "implications": [
      {
        "implication": "Legal Uniformity",
        "explanation": "Ensures consistent application of criminal law across all Indian territories."
      }
    ],
    "significant_applications": [
      {
        "provision": "Application in Union Territories",
        "relevance": "Determines reach of criminal law enforcement."
      }
    ],
    "constitutional_context": {
      "territorial_integrity": "Supports the constitutional mandate of uniform legal application."
    },
    "modern_debates": {
      "regional_autonomy": "Discussions on balance between national laws and regional governance."
    },
    "related_sections": [
      {
        "section": "1",
        "title": "Title and extent of operation of the Code"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 19",
    "short_title": "Judge",
    "section_number": 19,
    "keywords": ["fatal injury", "injury", "death", "definition"],
    "description": "Defines who is considered a 'Judge' under the IPC.",
    "text": "The word 'Judge' denotes not only every person who is officially designated as a Judge, but also every person who is empowered by law to give, in any legal proceeding, civil or criminal, a definitive judgment...",
    "explanation": "Broadly includes any person or body empowered by law to deliver judgments in legal proceedings, not limited to those officially titled as judges.",
    "notes": [
      "Covers various adjudicatory authorities.",
      "Includes members of tribunals and other legal forums."
    ],
    "purpose": {
      "primary": "Judicial Clarity",
      "description": "To identify individuals whose actions are subject to provisions concerning judges."
    },
    "implications": [
      {
        "implication": "Legal Accountability",
        "explanation": "Determines applicability of laws pertaining to judicial conduct and offenses."
      }
    ],
    "significant_applications": [
      {
        "provision": "Offenses by or against judges",
        "relevance": "Clarifies scope and protections involving judicial officers."
      }
    ],
    "constitutional_context": {
      "judicial_independence": "Supports the integrity and accountability of the judiciary."
    },
    "modern_debates": {
      "judicial_reforms": "Debates about expanding or redefining the roles of adjudicating officers."
    },
    "related_sections": [
      {
        "section": "20",
        "title": "Court of Justice"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 20",
    "short_title": "Court of Justice",
    "section_number": 20,
    "keywords": ["cause of death", "death", "injury", "definition"],
    "description": "Defines what constitutes a 'Court of Justice' under the IPC.",
    "text": "The words 'Court of Justice' denote a Judge who is empowered by law to act judicially alone, or a body of Judges which is empowered by law to act judicially as a body, when such Judge or body is acting judicially.",
    "explanation": "Specifies that a 'Court of Justice' includes individuals or groups legally authorized to act judicially.",
    "notes": [
      "Clarifies entities recognized as courts under IPC.",
      "Essential for identifying jurisdiction and authority."
    ],
    "purpose": {
      "primary": "Judicial System Definition",
      "description": "To establish what bodies are considered courts under Indian criminal law."
    },
    "implications": [
      {
        "implication": "Clear Jurisdiction",
        "explanation": "Enables enforcement of laws based on judicial authority."
      }
    ],
    "significant_applications": [
      {
        "provision": "Court-based procedural offenses",
        "relevance": "Determines applicability of contempt or perjury-related laws."
      }
    ],
    "constitutional_context": {
      "judicial_structure": "Supports organized and clear judicial hierarchy."
    },
    "modern_debates": {
      "digital_courts": "How virtual and online courts fit into the definition of 'Court of Justice'."
    },
    "related_sections": [
      {
        "section": "19",
        "title": "Judge"
      }
    ]
  },
  {
      "title": "Indian Penal Code - Section 25",
      "short_title": "Fraudulently",
      "section_number": 25,
      "keywords": ["wrongful gain", "wrongful loss", "gain", "loss", "definition"],
      "description": "This section defines the term 'fraudulently' as used throughout the Indian Penal Code.",
      "text": "A person is said to do a thing fraudulently if he does that thing with intent to defraud but not otherwise.",
      "explanation": "Section 25 defines 'fraudulently' as acting with intent to defraud. Unlike 'dishonestly', which relates specifically to wrongful gain or loss, 'fraudulently' involves an intention to deceive or to act in bad faith.",
      "notes": [
        "This definition is distinct from 'dishonestly' though they often overlap in practice.",
        "The term 'intent to defraud' is not further defined in the IPC.",
        "Courts have interpreted 'intent to defraud' to involve deception with the purpose of securing an unfair or unlawful advantage."
      ],
      "purpose": {
        "primary": "Deception Element",
        "description": "To define a mental element involving deception that is required for certain offenses."
      },
      "implications": [
        {
          "implication": "Proof of Deception",
          "explanation": "Prosecution must prove intent to deceive, not just wrongful gain/loss."
        },
        {
          "implication": "Scope of Fraud Offenses",
          "explanation": "Defines the mental element for various fraud-related offenses."
        },
        {
          "implication": "Distinction from Dishonesty",
          "explanation": "Creates a legal distinction between fraud and mere dishonesty."
        }
      ],
      "significant_applications": [
        {
          "provision": "Section 206 (Fraudulent removal of property)",
          "relevance": "Requires acting fraudulently to prevent distribution among creditors."
        },
        {
          "provision": "Section 415 (Cheating)",
          "relevance": "Often involves fraudulent behavior though not explicitly required."
        },
        {
          "provision": "Section 463 (Forgery)",
          "relevance": "Requires that document be made fraudulently or dishonestly."
        }
      ],
      "case_law": [
        {
          "case": "Dr. S. Dutt v. State of Uttar Pradesh",
          "citation": "AIR 1966 SC 523",
          "ruling": "Clarified the distinction between fraudulently and dishonestly."
        },
        {
          "case": "State of Karnataka v. J. Devaraju",
          "citation": "(1998) 9 SCC 318",
          "ruling": "Applied the fraudulence standard to complex transaction patterns."
        }
      ],
      "constitutional_context": {
        "fair_process": "Supports constitutional principles of fair process by requiring proof of deceptive intent.",
        "clarity_in_criminal_law": "Provides clarity about mental elements required for criminal liability."
      },
      "modern_debates": {
        "corporate_fraud": "Application to sophisticated corporate fraud cases.",
        "digital_deception": "Whether the definition adequately covers modern forms of online deception."
      },
      "related_sections": [
        {
          "section": "24",
          "title": "Dishonestly"
        },
        {
          "section": "415-420",
          "title": "Cheating offenses"
        }
      ]
  },
  {
      "title": "Indian Penal Code - Section 26",
      "short_title": "Reason to Believe",
      "section_number": 26,
      "keywords": ["court of justice", "court", "legal", "judicial", "definition"],
      "description": "This section defines when a person is said to have 'reason to believe' something for the purposes of the Indian Penal Code.",
      "text": "A person is said to have 'reason to believe' a thing, if he has sufficient cause to believe that thing but not otherwise.",
      "explanation": "Section 26 defines 'reason to believe' as having sufficient cause to believe something. This establishes an objective standard for knowledge or belief that falls short of actual knowledge but is more than mere suspicion.",
      "notes": [
        "This standard appears in numerous provisions throughout the IPC.",
        "It creates a middle ground between actual knowledge and mere suspicion.",
        "Courts generally apply an objective test, asking what a reasonable person would believe in the circumstances."
      ],
      "purpose": {
        "primary": "Knowledge Standard",
        "description": "To establish a standard of knowledge or belief that can trigger criminal liability in certain circumstances."
      },
      "implications": [
        {
          "implication": "Evidentiary Standard",
          "explanation": "Allows prosecution without proving actual knowledge in certain cases."
        },
        {
          "implication": "Due Diligence Defense",
          "explanation": "May allow defenses based on reasonable precautions taken."
        },
        {
          "implication": "Constructive Knowledge",
          "explanation": "Creates a form of constructive knowledge in criminal law."
        }
      ],
      "significant_applications": [
        {
          "provision": "Section 52 (Good faith)",
          "relevance": "Interacts with the definition of good faith, which requires absence of reason to believe harm would result."
        },
        {
          "provision": "Section 202 (Intentional omission to give information)",
          "relevance": "Applies when a person has reason to believe an offense has been committed."
        },
        {
          "provision": "Section 411 (Receiving stolen property)",
          "relevance": "Requires reason to believe property is stolen."
        }
      ],
      "case_law": [
        {
          "case": "Sushil Kumar v. State of Bihar",
          "citation": "(1975) 1 SCC 774",
          "ruling": "Clarified that 'reason to believe' requires more than mere suspicion but less than certainty."
        },
        {
          "case": "State of Maharashtra v. Mohd. Yakub",
          "citation": "(1980) 3 SCC 57",
          "ruling": "Applied the standard to knowledge of contraband possession."
        }
      ],
      "constitutional_context": {
        "presumption_of_innocence": "Must be applied in a manner consistent with presumption of innocence.",
        "reasonable_liability": "Supports principle that criminal liability should be reasonably foreseeable."
      },
      "modern_debates": {
        "willful_blindness": "Relationship to the concept of 'willful blindness' in criminal law.",
        "due_diligence": "Whether compliance programs and due diligence can negate 'reason to believe'."
      },
      "related_sections": [
        {
          "section": "52",
          "title": "Good faith"
        },
        {
          "section": "79",
          "title": "Act done in good faith by person justified by law"
        }
      ]
  },
  {
      "title": "Indian Penal Code - Section 27",
      "short_title": "Property in Possession of Wife, Clerk or Servant",
      "section_number": 27,
      "keywords": ["public place", "public", "area", "location", "definition"],
      "description": "This section explains when property is considered to be in the possession of a person's wife, clerk or servant for the purposes of the Indian Penal Code.",
      "text": "When property is in the possession of a person's wife, clerk or servant, on account of that person, it is in that person's possession within the meaning of this Code.",
      "explanation": "Section 27 extends the legal concept of possession to include property held by a person's wife, clerk, or servant on their behalf. This means that for the purposes of the IPC, property physically possessed by these persons is considered to be in the possession of the principal person if held on their account.",
      "notes": [
        "This section creates a legal fiction of constructive possession.",
        "It's particularly relevant for property offenses where possession is an element.",
        "The section reflects historical views of agency relationships and marital property."
      ],
      "purpose": {
        "primary": "Extending Possession",
        "description": "To extend the concept of possession to include property held by certain agents or family members on behalf of another."
      },
      "implications": [
        {
          "implication": "Protection of Property",
          "explanation": "Allows prosecution for theft of property held by agents on behalf of the principal."
        },
        {
          "implication": "Agency Relationships",
          "explanation": "Recognizes certain agency relationships for criminal law purposes."
        },
        {
          "implication": "Liability Extension",
          "explanation": "Can extend criminal liability in certain circumstances."
        }
      ],
      "significant_applications": [
        {
          "provision": "Section 378 (Theft)",
          "relevance": "Affects what constitutes taking property 'out of the possession' of a person."
        },
        {
          "provision": "Section 405 (Criminal breach of trust)",
          "relevance": "Relates to breach of trust by agents holding property."
        },
        {
          "provision": "Section 410 (Stolen property)",
          "relevance": "Affects determination of whose property was stolen."
        }
      ],
      "case_law": [
        {
          "case": "Pyare Lal v. State",
          "citation": "AIR 1963 SC 1094",
          "ruling": "Applied the concept of constructive possession in a property offense case."
        },
        {
          "case": "Sardul Singh v. State of Bombay",
          "citation": "AIR 1957 SC 747",
          "ruling": "Clarified the scope of possession through agents."
        }
      ],
      "constitutional_context": {
        "gender_equality": "The specific mention of 'wife' (but not 'husband') reflects pre-constitutional gender norms that must be interpreted in light of constitutional equality guarantees.",
        "modern_interpretation": "Courts now interpret this section in a gender-neutral manner consistent with constitutional principles."
      },
      "modern_debates": {
        "gender_neutrality": "Whether the section should be amended to use gender-neutral language.",
        "modern_relationships": "How the section applies to modern domestic and employment relationships."
      },
      "related_sections": [
        {
          "section": "22",
          "title": "Movable property"
        },
        {
          "section": "378",
          "title": "Theft"
        }
      ]
  },
  {
    
    "title": "Indian Penal Code - Section 29",
    "short_title": "Document",
    "section_number": 29,
    "keywords": ["movable property", "goods", "property", "definition"],
    "description": "This section defines the term 'document' in the context of the Indian Penal Code.",
    "text": "The word ‘document’ denotes any matter expressed or described upon any substance by means of letters, figures or marks, or by more than one of those means, intended to be used, or which may be used, as evidence of that matter.",
    "explanation": "Section 29 gives a broad definition of the term 'document', encompassing anything expressed in writing or symbols on any substance, intended to be used as evidence. This includes paper documents, inscriptions, digital printouts, and more.",
    "notes": [
      "Covers both handwritten and printed material.",
      "Includes inscriptions, markings, and symbols that serve evidentiary purposes.",
      "The intention of use as evidence is crucial to qualify as a document under IPC."
    ],
    "purpose": {
      "primary": "Foundational for Forgery Laws",
      "description": "To define 'document' clearly for its application in sections dealing with forgery, falsification, and evidence."
    },
    "implications": [
      {
        "implication": "Broad Legal Scope",
        "explanation": "Allows courts to interpret a wide range of materials as documents."
      },
      {
        "implication": "Evidence-Centric Definition",
        "explanation": "Focuses on the use of the material as evidence, not merely its form."
      }
    ],
    "significant_applications": [
      {
        "provision": "Section 463 (Forgery)",
        "relevance": "Uses the definition of 'document' to determine what can be forged."
      },
      {
        "provision": "Section 470 (Forged document)",
        "relevance": "Relies on this definition to assess whether a material qualifies as a forged document."
      }
    ],
    "case_law": [
      {
        "case": "Ram Narain Popli v. CBI",
        "citation": "2003 Cri LJ 2886",
        "ruling": "Held that even computerized records or printouts can be treated as documents under Section 29."
      }
    ],
    "constitutional_context": {
      "legal_evidence": "Supports the constitutional mandate for fair trials by clearly defining what can be treated as documentary evidence."
    },
    "modern_debates": {
      "digital_documents": "Ongoing discourse on whether digital files, emails, and metadata fall under the definition without needing reinterpretation.",
      "blockchain_evidence": "Emerging questions about the legal status of blockchain-stored information as 'documents'."
    },
    "related_sections": [
      {
        "section": "463",
        "title": "Forgery"
      },
      {
        "section": "470",
        "title": "Forged Document"
      },
      {
        "section": "29A",
        "title": "Electronic Record"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 30",
    "short_title": "Valuable Security",
    "section_number": 30,
     "keywords": ["reason to believe", "belief", "knowledge", "definition"],
    "description": "Defines 'valuable security' as a document that creates, extends, transfers, restricts, extinguishes, or releases a legal right or acknowledges legal liability.",
    "text": "The words 'valuable security' denote a document which is, or purports to be, a document whereby any legal right is created, extended, transferred, restricted, extinguished, or released, or whereby any person acknowledges that he lies under legal liability, or has not a certain legal right.",
    "explanation": "This section clarifies the legal significance of documents that affect legal rights or liabilities, making them subject to laws related to forgery and fraud.",
    "notes": [
      "Includes documents like contracts, deeds, and promissory notes.",
      "Essential for understanding offenses related to document forgery."
    ],
    "purpose": {
      "primary": "Legal Document Definition",
      "description": "To identify documents that hold legal value and are protected under law."
    },
    "implications": [
      {
        "implication": "Forgery Laws",
        "explanation": "Forms the basis for prosecuting document-related offenses."
      }
    ],
    "significant_applications": [
      {
        "provision": "Section 467 (Forgery of valuable security)",
        "relevance": "Applies this definition to determine the severity of forgery offenses."
      }
    ],
    "constitutional_context": {
      "property_rights": "Protects individuals' legal rights and obligations documented formally."
    },
    "modern_debates": {
      "digital_documents": "Discussion on extending the definition to include electronic records."
    },
    "related_sections": [
      {
        "section": "29",
        "title": "Document"
      },
      {
        "section": "29A",
        "title": "Electronic Record"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 31",
    "short_title": "A Will",
    "section_number": 31,
    "keywords": ["counterfeit", "fake", "forgery", "definition"],
    "description": "Defines 'a will' as any legal declaration of a person's intentions regarding the distribution of their property after death.",
    "text": "The words 'a will' denote any testamentary document.",
    "explanation": "This section provides a legal definition of a will, which is crucial in matters of inheritance and succession.",
    "notes": [
      "Covers all forms of testamentary documents.",
      "Important for determining the validity and enforcement of wills."
    ],
    "purpose": {
      "primary": "Succession Law Clarity",
      "description": "To legally define wills for the purpose of inheritance laws."
    },
    "implications": [
      {
        "implication": "Forgery and Fraud Prevention",
        "explanation": "Helps in identifying and preventing fraudulent wills."
      }
    ],
    "significant_applications": [
      {
        "provision": "Section 467 (Forgery of valuable security)",
        "relevance": "Applies when a forged will is presented as genuine."
      }
    ],
    "constitutional_context": {
      "right_to_property": "Ensures individuals can legally declare the distribution of their property."
    },
    "modern_debates": {
      "digital_wills": "Consideration of electronic wills and their legal standing."
    },
    "related_sections": [
      {
        "section": "30",
        "title": "Valuable Security"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 32",
    "short_title": "Words Referring to Acts Include Illegal Omissions",
    "section_number": 32,
    "keywords": ["bodily pain", "harm", "injury", "hurt", "definition"],
    "description": "Clarifies that references to acts in the IPC include illegal omissions.",
    "text": "In every part of this Code, except where a contrary intention appears from the context, words which refer to acts done extend also to illegal omissions.",
    "explanation": "This section ensures that the law covers not only actions but also failures to act when there is a legal duty to do so.",
    "notes": [
      "Expands the scope of criminal liability.",
      "Ensures omissions are treated with the same seriousness as acts."
    ],
    "purpose": {
      "primary": "Comprehensive Legal Coverage",
      "description": "To ensure both acts and omissions are covered under criminal law."
    },
    "implications": [
      {
        "implication": "Duty Enforcement",
        "explanation": "Holds individuals accountable for failing to perform legal duties."
      }
    ],
    "significant_applications": [
      {
        "provision": "Section 36 (Effect caused partly by act and partly by omission)",
        "relevance": "Illustrates combined liability for acts and omissions."
      }
    ],
    "constitutional_context": {
      "rule_of_law": "Promotes accountability for both actions and inactions."
    },
    "modern_debates": {
      "negligence": "Discussions on the extent of liability for omissions in various professions."
    },
    "related_sections": [
      {
        "section": "33",
        "title": "Act, Omission"
      },
      {
        "section": "36",
        "title": "Effect Caused Partly by Act and Partly by Omission"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 33",
    "short_title": "Act, Omission",
    "section_number": 33,
    "keywords": ["wrongful gain", "wrongful loss", "gain", "loss", "definition"],
    "description": "Defines 'act' and 'omission' within the IPC.",
    "text": "The word 'act' denotes as well a series of acts as a single act: the word 'omission' denotes as well a series of omissions as a single omission.",
    "explanation": "This section clarifies that both single and multiple acts or omissions are covered under the law.",
    "notes": [
      "Ensures legal clarity in interpreting actions and failures to act.",
      "Important for understanding the scope of criminal behavior."
    ],
    "purpose": {
      "primary": "Legal Definition",
      "description": "To provide clear definitions for 'act' and 'omission' in legal contexts."
    },
    "implications": [
      {
        "implication": "Broad Legal Interpretation",
        "explanation": "Allows for comprehensive application of the law to various scenarios."
      }
    ],
    "significant_applications": [
      {
        "provision": "Section 32 (Words referring to acts include illegal omissions)",
        "relevance": "Works in tandem to ensure omissions are legally recognized."
      }
    ],
    "constitutional_context": {
      "justice": "Supports fair application of the law to all forms of conduct."
    },
    "modern_debates": {
      "automation": "Consideration of acts and omissions in automated systems."
    },
    "related_sections": [
      {
        "section": "32",
        "title": "Words Referring to Acts Include Illegal Omissions"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 34",
    "short_title": "Acts Done by Several Persons in Furtherance of Common Intention",
    "section_number": 34,
    "keywords": ["common intention", "joint act", "criminal liability", "conspiracy"],
    "description": "Establishes joint liability for criminal acts done by several persons with a common intention.",
    "text": "When a criminal act is done by several persons in furtherance of the common intention of all, each of such persons is liable for that act in the same manner as if it were done by him alone.",
    "explanation": "This section holds all participants equally liable for a criminal act committed with shared intent.",
    "notes": [
      "Crucial for prosecuting group offenses.",
      "Emphasizes the importance of shared intent in criminal liability."
    ],
    "purpose": {
      "primary": "Joint Liability",
      "description": "To ensure all parties with common intent are held accountable."
    },
    "implications": [
      {
        "implication": "Collective Responsibility",
        "explanation": "Discourages group criminal activities by ensuring equal liability."
      }
    ],
    "significant_applications": [
      {
        "provision": "Section 120B (Criminal conspiracy)",
        "relevance": "Often used in conjunction to address group crimes."
      }
    ],
    "constitutional_context": {
      "law_and_order": "Supports the maintenance of public order by deterring collective crimes."
    },
    "modern_debates": {
      "mob_violence": "Application in cases of riots and mob actions."
    },
    "related_sections": [
      {
        "section": "35",
        "title": "When Such an Act is Criminal by Reason of Its Being Done with a Criminal Knowledge or Intention"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 35",
    "short_title": "When such an act is criminal by reason of its being done with a criminal knowledge or intention",
    "section_number": 35,
    "keywords": ["effect caused", "result", "consequence", "definition"],
    "description": "Defines when an act becomes criminal due to being performed with criminal knowledge or intention.",
    "text": "Whenever an act, which is criminal only by reason of its being done with a criminal knowledge or intention, is done by several persons, each of such persons who joins in the act with such knowledge or intention is liable for the act in the same manner as if the act were done by him alone with that knowledge or intention.",
    "explanation": "Establishes individual liability for collective criminal acts when each participant possesses the requisite mental state.",
    "notes": [
      "Focuses on individual mental culpability within group actions.",
      "Prevents dilution of responsibility in joint criminal enterprise."
    ],
    "purpose": {
      "primary": "Individual Accountability",
      "description": "To ensure each participant in a joint criminal act bears full responsibility for their own mental state."
    },
    "implications": [
      {
        "implication": "Shared Liability",
        "explanation": "Each participant with criminal knowledge/intention bears full liability for the act."
      },
      {
        "implication": "Mental Element Focus",
        "explanation": "Emphasizes subjective mental state over physical participation levels."
      }
    ],
    "significant_applications": [
      {
        "provision": "Conspiracy Cases",
        "relevance": "Important in establishing culpability in group criminal activities."
      },
      {
        "provision": "Joint Criminal Enterprise",
        "relevance": "Ensures individual accountability in collective crimes."
      }
    ],
    "constitutional_context": {
      "proportional_justice": "Aligns with principles of fair attribution of criminal liability."
    },
    "modern_debates": {
      "degrees_of_participation": "Questions about proportionality of punishment relative to role."
    },
    "related_sections": [
      {
        "section": "34",
        "title": "Acts done by several persons in furtherance of common intention"
      },
      {
        "section": "149",
        "title": "Every member of unlawful assembly guilty of offence committed in prosecution of common object"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 36",
    "short_title": "Effect caused partly by act and partly by omission",
    "section_number": 36,
    "keywords": ["offence", "crime", "illegal act", "definition"],
    "description": "Addresses criminal liability arising from combined acts and omissions.",
    "text": "Wherever the causing of a certain effect, or an attempt to cause that effect, by an act or by an omission, is an offence, it is to be understood that the causing of that effect partly by an act and partly by an omission is the same offence.",
    "explanation": "Establishes that criminal liability exists whether the effect is caused by an act, omission, or combination of both.",
    "notes": [
      "Prevents technical evasion of liability through combined actions and inactions.",
      "Important for comprehensive coverage of criminal causation."
    ],
    "purpose": {
      "primary": "Comprehensive Liability",
      "description": "To ensure criminal responsibility regardless of causation method."
    },
    "implications": [
      {
        "implication": "Dual Causation Coverage",
        "explanation": "Closes potential loopholes by covering both active and passive contributions to crime."
      },
      {
        "implication": "Complex Causation",
        "explanation": "Addresses scenarios where harm results from multiple factors."
      }
    ],
    "significant_applications": [
      {
        "provision": "Medical Negligence",
        "relevance": "Applied in cases involving both improper treatment and failure to provide care."
      },
      {
        "provision": "Corporate Crime",
        "relevance": "Used in regulatory offenses involving both actions and oversight failures."
      }
    ],
    "constitutional_context": {
      "comprehensive_justice": "Supports constitutional goal of complete legal protection."
    },
    "modern_debates": {
      "causation_complexity": "Discussions about proximate cause and multiple contributing factors."
    },
    "related_sections": [
      {
        "section": "32",
        "title": "Words referring to acts include illegal omissions"
      },
      {
        "section": "33",
        "title": "Act, Omission"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 37",
    "short_title": "Co-operation by doing one of several acts constituting an offence",
    "section_number": 37,
    "keywords": ["cooperation", "joint criminal act", "common intention", "shared responsibility"],
    "description": "Addresses criminal cooperation through performance of constituent acts.",
    "text": "When an offence is committed by means of several acts, whoever intentionally co-operates in the commission of that offence by doing any one of those acts, either singly or jointly with any other person, commits that offence.",
    "explanation": "Establishes liability for those who intentionally participate in one component of a multi-act offense.",
    "notes": [
      "Extends criminal liability to partial participation with criminal intent.",
      "Important for prosecution of complex, multi-stage offenses."
    ],
    "purpose": {
      "primary": "Comprehensive Accountability",
      "description": "To ensure liability for all intentional participants in complex criminal activities."
    },
    "implications": [
      {
        "implication": "Fragmented Participation",
        "explanation": "Enables prosecution of those who perform only one part of a complex crime."
      },
      {
        "implication": "Chain of Criminal Acts",
        "explanation": "Addresses scenarios where multiple discrete acts combine to constitute an offense."
      }
    ],
    "significant_applications": [
      {
        "provision": "Organized Crime",
        "relevance": "Critical for prosecuting division of labor in criminal enterprises."
      },
      {
        "provision": "White Collar Crime",
        "relevance": "Applied to complex financial crimes requiring multiple specialized actions."
      }
    ],
    "constitutional_context": {
      "effective_justice": "Supports constitutional aim of comprehensive crime prevention."
    },
    "modern_debates": {
      "proportional_punishment": "Questions about appropriate sentencing for partial participants."
    },
    "related_sections": [
      {
        "section": "34",
        "title": "Acts done by several persons in furtherance of common intention"
      },
      {
        "section": "120A",
        "title": "Definition of criminal conspiracy"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 38",
    "short_title": "Persons concerned in criminal act may be guilty of different offences",
    "section_number": 38,
    "description": "Establishes that participants in the same criminal act may be guilty of different offenses.",
    "text": "Where several persons are engaged or concerned in the commission of a criminal act, they may be guilty of different offences by means of that act.",
    "explanation": "Recognizes that participants in a joint criminal act may have different levels of culpability or intent.",
    "notes": [
      "Allows for differentiated charging based on individual mental states.",
      "Important for nuanced prosecution of joint criminal enterprise."
    ],
    "purpose": {
      "primary": "Individualized Justice",
      "description": "To ensure proportionate liability based on each participant's specific role and mental state."
    },
    "implications": [
      {
        "implication": "Differentiated Culpability",
        "explanation": "Enables charging different participants with distinct offenses despite involvement in same act."
      },
      {
        "implication": "Intent-Based Prosecution",
        "explanation": "Allows prosecution based on individual mental states rather than merely physical participation."
      }
    ],
    "significant_applications": [
      {
        "provision": "Gang Violence",
        "relevance": "Permits differentiation between instigators, principal offenders, and accessories."
      },
      {
        "provision": "Joint Criminal Enterprise",
        "relevance": "Applied to distinguish between parties with different levels of knowledge or intent."
      }
    ],
    "constitutional_context": {
      "proportional_justice": "Aligns with constitutional principles of fair and individualized liability."
    },
    "modern_debates": {
      "fairness_in_prosecution": "Discussions about consistent application of differentiated charging."
    },
    "related_sections": [
      {
        "section": "34",
        "title": "Acts done by several persons in furtherance of common intention"
      },
      {
        "section": "149",
        "title": "Every member of unlawful assembly guilty of offence committed in prosecution of common object"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 39",
    "short_title": "Voluntary",
    "section_number": 39,
    "keywords": ["voluntarily", "intention", "knowledge", "willful act"],
    "description": "Defines the meaning of 'voluntary' in the context of criminal acts.",
    "text": "A person is said to cause an effect voluntarily when he causes it by means whereby he intended to cause it, or by means which, at the time of employing those means, he knew or had reason to believe to be likely to cause it.",
    "explanation": "Establishes the test for voluntary causation, encompassing both intended and foreseeable consequences.",
    "notes": [
      "Combines direct intention and knowledge-based foreseeability.",
      "Central to determining culpability in criminal law."
    ],
    "purpose": {
      "primary": "Mental State Definition",
      "description": "To establish when an act is legally considered voluntary for criminal liability."
    },
    "implications": [
      {
        "implication": "Knowledge-Based Liability",
        "explanation": "Extends voluntariness to include foreseeable consequences even without direct intention."
      },
      {
        "implication": "Constructive Intent",
        "explanation": "Creates liability for natural and probable consequences of voluntary acts."
      }
    ],
    "significant_applications": [
      {
        "provision": "Recklessness Cases",
        "relevance": "Critical in establishing culpability for dangerous behaviors."
      },
      {
        "provision": "Transferred Malice",
        "relevance": "Applied in cases where harm occurs to unintended victims."
      }
    ],
    "constitutional_context": {
      "mens_rea_principle": "Aligns with constitutional requirements for mental element in crimes."
    },
    "modern_debates": {
      "cognitive_neuroscience": "Emerging research on brain function and voluntary control."
    },
    "related_sections": [
      {
        "section": "33",
        "title": "Act, Omission"
      },
      {
        "section": "40",
        "title": "Offence"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 40",
    "short_title": "Offence",
    "section_number": 40,
    "keywords": ["offense", "punishable", "legal violation", "law-defined crime"],
    "description": "Defines the term 'offence' as used in the Indian Penal Code.",
    "text": "Except in the Chapters and sections mentioned in clauses 2 and 3 of this section, the word 'offence' denotes a thing made punishable by this Code. In Chapter IV, Chapter VA and in the following sections, namely, sections 64, 65, 66, 67, 71, 109, 110, 112, 114, 115, 116, 117, 187, 194, 195, 203, 211, 213, 214, 221, 222, 223, 224, 225, 327, 328, 329, 330, 331, 347, 348, 388, 389 and 445, the word 'offence' denotes a thing punishable under this Code, or under any special or local law as hereinafter defined. And in sections 141, 176, 177, 201, 202, 212, 216 and 441, the word 'offence' has the same meaning when the thing punishable under the special or local law is punishable under such law with imprisonment for a term of six months or upwards, whether with or without fine.",
    "explanation": "Provides a tiered definition of 'offence' with varying scopes depending on the section of the Code in which it appears.",
    "notes": [
      "Establishes three different contextual meanings of 'offence'.",
      "Crucial for proper interpretation of specific IPC provisions."
    ],
    "purpose": {
      "primary": "Definitional Clarity",
      "description": "To establish precise scope of 'offence' in different contexts within the Code."
    },
    "implications": [
      {
        "implication": "Contextual Interpretation",
        "explanation": "Requires different readings of 'offence' depending on location within Code."
      },
      {
        "implication": "Integration with Special Laws",
        "explanation": "Establishes relationship between IPC and special/local legislation."
      }
    ],
    "significant_applications": [
      {
        "provision": "Statutory Interpretation",
        "relevance": "Essential for determining correct application of various IPC sections."
      },
      {
        "provision": "Jurisdictional Questions",
        "relevance": "Determines applicability of procedural provisions to various offenses."
      }
    ],
    "constitutional_context": {
      "legal_certainty": "Supports constitutional requirement for clarity in criminal law."
    },
    "modern_debates": {
      "legislative_coherence": "Questions about complexity and accessibility of criminal definitions."
    },
    "related_sections": [
      {
        "section": "41",
        "title": "Special law"
      },
      {
        "section": "42",
        "title": "Local law"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 41",
    "short_title": "Special law",
    "section_number": 41,
    "keywords": ["special law", "specific statute", "non-IPC law", "special legislation"],
    "description": "Defines what constitutes a 'special law' under the IPC.",
    "text": "A 'special law' is a law applicable to a particular subject.",
    "explanation": "Establishes the concept of specialized legislation dealing with specific subject matters.",
    "notes": [
      "Distinguishes specialized legislation from general criminal law.",
      "Important for determining interactions between IPC and other legislation."
    ],
    "purpose": {
      "primary": "Legal Classification",
      "description": "To distinguish specialized subject-specific laws from general criminal legislation."
    },
    "implications": [
      {
        "implication": "Legislative Hierarchy",
        "explanation": "Helps establish relationships between general and specialized criminal provisions."
      },
      {
        "implication": "Specialized Application",
        "explanation": "Recognizes need for subject-specific legal frameworks."
      }
    ],
    "significant_applications": [
      {
        "provision": "Regulatory Offences",
        "relevance": "Applied to specialized legislation like environmental or financial regulations."
      },
      {
        "provision": "Conflict of Laws",
        "relevance": "Helps determine priority when IPC and special laws overlap."
      }
    ],
    "constitutional_context": {
      "legislative_competence": "Aligns with constitutional division of legislative powers."
    },
    "modern_debates": {
      "increasing_specialization": "Trend toward more specialized criminal legislation."
    },
    "related_sections": [
      {
        "section": "40",
        "title": "Offence"
      },
      {
        "section": "42",
        "title": "Local law"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 42",
    "short_title": "Local law",
    "section_number": 42,
    "keywords": ["local law", "state-specific law", "regional legislation"],
    "description": "Defines what constitutes a 'local law' under the IPC.",
    "text": "A 'local law' is a law applicable only to a particular part of India.",
    "explanation": "Establishes the concept of geographically limited legislation applicable to specific regions.",
    "notes": [
      "Recognizes India's federal structure with region-specific legislation.",
      "Important for determining territorial application of criminal provisions."
    ],
    "purpose": {
      "primary": "Territorial Jurisdiction",
      "description": "To recognize and accommodate region-specific legislation within the criminal law framework."
    },
    "implications": [
      {
        "implication": "Federal Structure",
        "explanation": "Reflects India's system of central and state legislative competence."
      },
      {
        "implication": "Geographical Variance",
        "explanation": "Accommodates regional differences in criminal regulation."
      }
    ],
    "significant_applications": [
      {
        "provision": "State Legislation",
        "relevance": "Applied to criminal provisions enacted by state legislatures."
      },
      {
        "provision": "Regional Regulations",
        "relevance": "Covers area-specific prohibitions and requirements."
      }
    ],
    "constitutional_context": {
      "federal_division": "Aligns with constitutional division of central and state powers."
    },
    "modern_debates": {
      "uniformity_vs_diversity": "Questions about appropriate balance between national and regional criminal law."
    },
    "related_sections": [
      {
        "section": "40",
        "title": "Offence"
      },
      {
        "section": "41",
        "title": "Special law"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 43",
    "short_title": "Illegal, Legally bound to do",
    "section_number": 43,
    "keywords": ["illegal", "unlawful", "not legally permitted", "prohibited by law"],
    "description": "Defines the terms 'illegal', 'legally bound to do', and related concepts.",
    "text": "The word 'illegal' is applicable to everything which is an offence or which is prohibited by law, or which furnishes ground for a civil action; and a person is said to be 'legally bound to do' whatever it is illegal in him to omit.",
    "explanation": "Establishes the scope of illegality beyond criminal offenses and defines legal obligations by reference to prohibited omissions.",
    "notes": [
      "Extends 'illegal' to include civil wrongs and regulatory prohibitions.",
      "Creates reciprocal relationship between illegal omissions and legal duties."
    ],
    "purpose": {
      "primary": "Definitional Breadth",
      "description": "To establish comprehensive meaning of illegality and legal obligation."
    },
    "implications": [
      {
        "implication": "Comprehensive Coverage",
        "explanation": "Expands 'illegal' beyond criminal to include civil and regulatory violations."
      },
      {
        "implication": "Duty Definition",
        "explanation": "Defines legal duties through the inverse of prohibited omissions."
      }
    ],
    "significant_applications": [
      {
        "provision": "Omission Liability",
        "relevance": "Critical for establishing criminal liability for failures to act."
      },
      {
        "provision": "Regulatory Compliance",
        "relevance": "Applied to determine legal duties under various regulatory frameworks."
      }
    ],
    "constitutional_context": {
      "rule_of_law": "Supports constitutional principle of comprehensive legal compliance."
    },
    "modern_debates": {
      "positive_vs_negative_duties": "Questions about scope of affirmative legal obligations."
    },
    "related_sections": [
      {
        "section": "32",
        "title": "Words referring to acts include illegal omissions"
      },
      {
        "section": "33",
        "title": "Act, Omission"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 44",
    "short_title": "Injury",
    "section_number": 44,
    "keywords": ["injury", "bodily harm", "mental injury", "reputation damage", "property loss"],
    "description": "Defines the term 'injury' as used in the IPC.",
    "text": "The word 'injury' denotes any harm whatever illegally caused to any person, in body, mind, reputation or property.",
    "explanation": "Establishes a broad definition of injury encompassing physical, psychological, reputational, and property harm.",
    "notes": [
      "Comprehensively covers all forms of legally cognizable harm.",
      "Focuses on illegality rather than type or extent of harm."
    ],
    "purpose": {
      "primary": "Harm Definition",
      "description": "To establish comprehensive scope of legally recognized injuries."
    },
    "implications": [
      {
        "implication": "Multi-dimensional Protection",
        "explanation": "Extends legal protection to physical, mental, reputational, and property interests."
      },
      {
        "implication": "Illegality Requirement",
        "explanation": "Emphasizes illegal causation as essential element of injury."
      }
    ],
    "significant_applications": [
      {
        "provision": "Assault and Battery",
        "relevance": "Defines scope of physical injury in violent crime prosecutions."
      },
      {
        "provision": "Defamation",
        "relevance": "Establishes reputational harm as legally recognized injury."
      }
    ],
    "constitutional_context": {
      "comprehensive_protection": "Aligns with constitutional goal of protecting all aspects of personhood."
    },
    "modern_debates": {
      "psychological_harm": "Emerging recognition of mental health impacts in criminal law."
    },
    "related_sections": [
      {
        "section": "319",
        "title": "Hurt"
      },
      {
        "section": "350",
        "title": "Criminal force"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 45",
    "short_title": "Life, Death",
    "section_number": 45,
    "keywords": ["life", "human life", "legal life definition"],
    "description": "Defines the terms 'life' and 'death' for legal purposes in the IPC.",
    "text": "The word 'life' denotes the life of a human being, unless the contrary appears from the context. The word 'death' denotes the death of a human being unless the contrary appears from the context.",
    "explanation": "Clarifies that references to life and death in the IPC specifically relate to human beings unless context indicates otherwise.",
    "notes": [
      "Establishes human-centric focus of life and death in criminal law.",
      "Provides for contextual exceptions when necessary."
    ],
    "purpose": {
      "primary": "Definitional Clarity",
      "description": "To specify that life and death provisions apply to humans by default."
    },
    "implications": [
      {
        "implication": "Human-Centric Protection",
        "explanation": "Centers criminal law protections on human rather than other life forms."
      },
      {
        "implication": "Contextual Flexibility",
        "explanation": "Allows for alternative applications when context clearly requires it."
      }
    ],
    "significant_applications": [
      {
        "provision": "Homicide",
        "relevance": "Fundamental to murder and culpable homicide provisions."
      },
      {
        "provision": "Beginning and End of Life",
        "relevance": "Relevant to legal determination of when life begins and ends."
      }
    ],
    "constitutional_context": {
      "right_to_life": "Connected to constitutional protection of human life under Article 21."
    },
    "modern_debates": {
      "medical_definitions": "Questions about brain death, persistent vegetative states, and fetal life."
    },
    "related_sections": [
      {
        "section": "299",
        "title": "Culpable homicide"
      },
      {
        "section": "300",
        "title": "Murder"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 46",
    "short_title": "Death Penalty",
    "section_number": 46,
    "keywords": ["death", "human death", "legal death"],
    "description": "Specifies method of execution for death penalty sentenced under the IPC.",
    "text": "The punishment of death is death by hanging.",
    "explanation": "Establishes hanging as the exclusive method of capital punishment under Indian law.",
    "notes": [
      "Provides uniformity in execution method throughout India.",
      "Subject to constitutional scrutiny regarding cruel and unusual punishment."
    ],
    "purpose": {
      "primary": "Execution Standardization",
      "description": "To specify a uniform method for carrying out the death penalty."
    },
    "implications": [
      {
        "implication": "Procedural Certainty",
        "explanation": "Eliminates discretion in method of execution."
      },
      {
        "implication": "Constitutional Compliance",
        "explanation": "Method chosen has been tested against constitutional standards."
      }
    ],
    "significant_applications": [
      {
        "provision": "Capital Offenses",
        "relevance": "Applied in execution of death sentences for murder and other capital crimes."
      },
      {
        "provision": "Executive Clemency",
        "relevance": "Relevant to considerations of mercy petitions."
      }
    ],
    "constitutional_context": {
      "right_to_life": "Subject to Article 21 protections against cruel and unusual punishment."
    },
    "modern_debates": {
      "humane_execution": "Ongoing discussions about most humane method of execution.",
      "abolition": "Broader debates about retention of death penalty in India."
    },
    "related_sections": [
      {
        "section": "302",
        "title": "Punishment for murder"
      },
      {
        "section": "121",
        "title": "Waging, or attempting to wage war, or abetting waging of war, against the Government of India"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 47",
    "short_title": "Imprisonment for life",
    "section_number": 47,
    "keywords": ["animal", "non-human creature", "living being"],
    "description": "Defines the punishment of imprisonment for life.",
    "text": "In every case in which a sentence of transportation for life shall have been passed, transportation for life shall mean imprisonment for life.",
    "explanation": "Replaces historical transportation (exile) with imprisonment for life as a punishment.",
    "notes": [
      "Reflects historical transition from colonial transportation to modern imprisonment.",
      "Originally involved transportation to penal colonies like Andaman Islands."
    ],
    "purpose": {
      "primary": "Modernization",
      "description": "To update colonial-era punishment of transportation to modern imprisonment."
    },
    "implications": [
      {
        "implication": "Semantic Update",
        "explanation": "Ensures all statutory references to transportation are interpreted as imprisonment."
      },
      {
        "implication": "Punishment Consistency",
        "explanation": "Standardizes understanding of life sentences across legal system."
      }
    ],
    "significant_applications": [
      {
        "provision": "Life Sentences",
        "relevance": "Applied in all cases where life imprisonment is imposed."
      },
      {
        "provision": "Historical Statutes",
        "relevance": "Ensures consistent interpretation of older legal provisions."
      }
    ],
    "constitutional_context": {
      "penal_reform": "Aligns with constitutional principles of humane punishment."
    },
    "modern_debates": {
      "meaning_of_life_imprisonment": "Discussions about whether life means whole life or fixed term."
    },
    "related_sections": [
      {
        "section": "53",
        "title": "Punishments"
      },
      {
        "section": "55",
        "title": "Commutation of sentence of imprisonment for life"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 48",
    "short_title": "Omitted",
    "section_number": 48,
     "keywords": ["vessel", "ship", "boat", "watercraft"],
    "description": "This section has been omitted from the Indian Penal Code.",
    "text": "[Omitted]",
    "explanation": "Section 48 was repealed and is no longer part of the active IPC.",
    "notes": [
      "Removed as part of legislative updates to the code.",
      "Historical provisions became obsolete with changes in penal system."
    ],
    "purpose": {
      "primary": "Legislative Housekeeping",
      "description": "Section removed as part of modernization of the penal code."
    },
    "implications": [
      {
        "implication": "Legal Gap",
        "explanation": "Content once covered may now be addressed elsewhere or deemed unnecessary."
      },
      {
        "implication": "Historical Context",
        "explanation": "Represents evolution of Indian criminal law since original enactment."
      }
    ],
    "significant_applications": [
      {
        "provision": "Not Currently Applicable",
        "relevance": "Section no longer has legal force."
      }
    ],
    "constitutional_context": {
      "legislative_evolution": "Reflects constitutional authority to update colonial-era legislation."
    },
    "modern_debates": {
      "code_modernization": "Part of broader discussion on updating the IPC for contemporary India."
    },
    "related_sections": [
      {
        "section": "49",
        "title": "Omitted"
      },
      {
        "section": "50",
        "title": "Omitted"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 49",
    "short_title": "Omitted",
    "section_number": 49,
     "keywords": ["year", "month", "legal calendar", "time definition"],
    "description": "This section has been omitted from the Indian Penal Code.",
    "text": "[Omitted]",
    "explanation": "Section 49 was repealed and is no longer part of the active IPC.",
    "notes": [
      "Removed as part of legislative updates to the code.",
      "Historical provisions became obsolete with changes in penal system."
    ],
    "purpose": {
      "primary": "Legislative Housekeeping",
      "description": "Section removed as part of modernization of the penal code."
    },
    "implications": [
      {
        "implication": "Legal Gap",
        "explanation": "Content once covered may now be addressed elsewhere or deemed unnecessary."
      },
      {
        "implication": "Historical Context",
        "explanation": "Represents evolution of Indian criminal law since original enactment."
      }
    ],
    "significant_applications": [
      {
        "provision": "Not Currently Applicable",
        "relevance": "Section no longer has legal force."
      }
    ],
    "constitutional_context": {
      "legislative_evolution": "Reflects constitutional authority to update colonial-era legislation."
    },
    "modern_debates": {
      "code_modernization": "Part of broader discussion on updating the IPC for contemporary India."
    },
    "related_sections": [
      {
        "section": "48",
        "title": "Omitted"
      },
      {
        "section": "50",
        "title": "Omitted"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 50",
    "short_title": "Omitted",
    "section_number": 50,
    "keywords": ["gender", "male", "female", "legal gender term"],
    "description": "This section has been omitted from the Indian Penal Code.",
    "text": "[Omitted]",
    "explanation": "Section 50 was repealed and is no longer part of the active IPC.",
    "notes": [
      "Removed as part of legislative updates to the code.",
      "Historical provisions became obsolete with changes in penal system."
    ],
    "purpose": {
      "primary": "Legislative Housekeeping",
      "description": "Section removed as part of modernization of the penal code."
    },
    "implications": [
      {
        "implication": "Legal Gap",
        "explanation": "Content once covered may now be addressed elsewhere or deemed unnecessary."
      },
      {
        "implication": "Historical Context",
        "explanation": "Represents evolution of Indian criminal law since original enactment."
      }
    ],
    "significant_applications": [
      {
        "provision": "Not Currently Applicable",
        "relevance": "Section no longer has legal force."
      }
    ],
    "constitutional_context": {
      "legislative_evolution": "Reflects constitutional authority to update colonial-era legislation."
    },
    "modern_debates": {
      "code_modernization": "Part of broader discussion on updating the IPC for contemporary India."
    },
    "related_sections": [
      {
        "section": "48",
        "title": "Omitted"
      },
      {
        "section": "49",
        "title": "Omitted"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 51",
    "short_title": "Forfeiture of property",
    "section_number": 51,
     "keywords": ["oath", "affirmation", "declaration", "legal statement"],
    "description": "This section has been omitted from the Indian Penal Code.",
    "text": "[Omitted]",
    "explanation": "Section 51, which previously dealt with forfeiture of property, was repealed and is no longer part of the active IPC.",
    "notes": [
      "Originally concerned with forfeiture of property as a punishment.",
      "Removed as part of modernization of Indian criminal justice system."
    ],
    "purpose": {
      "primary": "Legislative Reform",
      "description": "Removed to align punishment framework with contemporary standards."
    },
    "implications": [
      {
        "implication": "Punishment Restriction",
        "explanation": "Eliminated general forfeiture as a criminal punishment."
      },
      {
        "implication": "Property Rights",
        "explanation": "Strengthened property protections in criminal proceedings."
      }
    ],
    "significant_applications": [
      {
        "provision": "Not Currently Applicable",
        "relevance": "Section no longer has legal force."
      }
    ],
    "constitutional_context": {
      "property_rights": "Removal aligns with constitutional protections of property rights."
    },
    "modern_debates": {
      "targeted_forfeiture": "Now addressed through specific provisions in special laws rather than general power."
    },
    "related_sections": [
      {
        "section": "53",
        "title": "Punishments"
      },
      {
        "section": "60",
        "title": "Sentence may be (in certain cases of imprisonment) wholly or partly rigorous or simple"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 52",
    "short_title": "Good faith",
    "section_number": 52,
    "keywords": ["good faith", "honesty", "due care", "belief in truth"],
    "description": "Defines what constitutes 'good faith' for the purposes of the IPC.",
    "text": "Nothing is said to be done or believed in 'good faith' which is done or believed without due care and attention.",
    "explanation": "Establishes a negative definition of good faith, requiring due care and attention for actions or beliefs to qualify.",
    "notes": [
      "Defines good faith through its absence rather than positive attributes.",
      "Sets an objective standard requiring reasonable care."
    ],
    "purpose": {
      "primary": "Legal Standard",
      "description": "To establish an objective threshold for good faith defenses and qualifications."
    },
    "implications": [
      {
        "implication": "Negligence Standard",
        "explanation": "Incorporates negligence principles into good faith determination."
      },
      {
        "implication": "Due Diligence Requirement",
        "explanation": "Requires demonstrable care and attention for good faith claims."
      }
    ],
    "significant_applications": [
      {
        "provision": "Defenses",
        "relevance": "Critical in evaluating good faith claims in criminal defenses."
      },
      {
        "provision": "Professional Duties",
        "relevance": "Applied in cases involving professional negligence."
      }
    ],
    "constitutional_context": {
      "reasonable_standards": "Aligns with constitutional principles of reasonableness in law."
    },
    "modern_debates": {
      "subjective_vs_objective": "Questions about proper balance between subjective belief and objective standards."
    },
    "related_sections": [
      {
        "section": "79",
        "title": "Act done by a person justified, or by mistake of fact believing himself justified, by law"
      },
      {
        "section": "105",
        "title": "Commencement and continuance of the right of private defence of property"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 53",
    "short_title": "Punishments",
    "section_number": 53,
    "keywords": ["punishments", "legal penalties", "imprisonment", "fine", "forfeiture"],
    "description": "Enumerates the types of punishments that may be imposed under the IPC.",
    "text": "The punishments to which offenders are liable under the provisions of this Code are— First.—Death; Secondly.—Imprisonment for life; Thirdly.—[Omitted by Act 17 of 1949]; Fourthly.—Imprisonment, which is of two descriptions, namely:— (1) Rigorous, that is, with hard labour; (2) Simple; Fifthly.—Forfeiture of property; Sixthly.—Fine.",
    "explanation": "Provides a comprehensive list of punishments available to courts when sentencing under the IPC.",
    "notes": [
      "Creates a hierarchical structure of punishments from death to fine.",
      "Some historical punishments have been omitted through amendments."
    ],
    "purpose": {
      "primary": "Punishment Framework",
      "description": "To establish the complete range of penalties available under the code."
    },
    "implications": [
      {
        "implication": "Judicial Guidance",
        "explanation": "Provides courts with defined sentencing options."
      },
      {
        "implication": "Legislative Boundaries",
        "explanation": "Limits punishments to those explicitly enumerated."
      }
    ],
    "significant_applications": [
      {
        "provision": "Sentencing",
        "relevance": "Fundamental to all criminal sentencing under IPC."
      },
      {
        "provision": "Penal Reform",
        "relevance": "Framework for discussions on penal system modification."
      }
    ],
    "constitutional_context": {
      "proportional_justice": "Subject to constitutional requirements for proportionate punishment."
    },
    "modern_debates": {
      "reformative_justice": "Questions about integrating rehabilitation into punishment framework."
    },
    "related_sections": [
      {
        "section": "54",
        "title": "Commutation of sentence of death"
      },
      {
        "section": "55",
        "title": "Commutation of sentence of imprisonment for life"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 54",
    "short_title": "Commutation of sentence of death",
    "section_number": 54,
     "keywords": ["commutation", "death sentence", "reduce punishment", "presidential powers"],
    "description": "Provides for the commutation of death sentences to other punishments.",
    "text": "In every case in which sentence of death shall have been passed, the appropriate Government may, without the consent of the offender, commute the punishment for any other punishment provided by this Code.",
    "explanation": "Grants government the power to convert death sentences to lesser punishments without requiring the convict's consent.",
    "notes": [
      "Provides crucial executive check on judicial capital sentencing.",
      "Forms basis for mercy petition process."
    ],
    "purpose": {
      "primary": "Executive Clemency",
      "description": "To establish governmental authority to mitigate death sentences."
    },
    "implications": [
      {
        "implication": "Life Preservation",
        "explanation": "Creates mechanism to avoid execution when deemed appropriate."
      },
      {
        "implication": "Separation of Powers",
        "explanation": "Establishes executive branch role in final sentencing outcomes."
      }
    ],
    "significant_applications": [
      {
        "provision": "Mercy Petitions",
        "relevance": "Provides legal basis for presidential and gubernatorial mercy powers."
      },
      {
        "provision": "Human Rights Concerns",
        "relevance": "Applied in cases raising significant humanitarian or rights issues."
      }
    ],
    "constitutional_context": {
      "clemency_powers": "Connected to constitutional provisions for executive clemency."
    },
    "modern_debates": {
      "delay_in_decisions": "Concerns about prolonged pendency of commutation decisions."
    },
    "related_sections": [
      {
        "section": "46",
        "title": "Death Penalty"
      },
      {
        "section": "55",
        "title": "Commutation of sentence of imprisonment for life"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 55",
    "short_title": "Commutation of sentence of imprisonment for life",
    "section_number": 55,
    "keywords": ["commutation", "life imprisonment", "sentence reduction"],
    "description": "Provides for the commutation of life imprisonment sentences.",
    "text": "In every case in which sentence of imprisonment for life shall have been passed, the appropriate Government may, without the consent of the offender, commute the punishment for imprisonment of either description for a term not exceeding fourteen years.",
    "explanation": "Grants government the power to convert life sentences to fixed-term imprisonment not exceeding 14 years.",
    "notes": [
      "Establishes 14 years as upper limit for commuted life sentences.",
      "Provides mechanism for early release in appropriate cases."
    ],
    "purpose": {
      "primary": "Sentencing Flexibility",
      "description": "To allow adjustment of life sentences based on rehabilitation and other factors."
    },
    "implications": [
      {
        "implication": "Rehabilitation Recognition",
        "explanation": "Provides mechanism to recognize and reward prisoner rehabilitation."
      },
      {
        "implication": "Executive Discretion",
        "explanation": "Grants government significant power over actual time served."
      }
    ],
    "significant_applications": [
      {
        "provision": "Long-Term Prisoners",
        "relevance": "Creates possibility of release for reformed life-term prisoners."
      },
      {
        "provision": "Remission Policies",
        "relevance": "Forms basis for state remission guidelines and policies."
      }
    ],
    "constitutional_context": {
      "reformative_justice": "Aligns with constitutional principles of reformation in justice system."
    },
    "modern_debates": {
      "life_means_life": "Discussions about whether certain heinous offenses should be ineligible for commutation."
    },
    "related_sections": [
      {
        "section": "47",
        "title": "Imprisonment for life"
      },
      {
        "section": "54",
        "title": "Commutation of sentence of death"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 66",
    "short_title": "Omitted",
    "section_number": 66,
    "keywords": ["imprisonment description", "fine default", "rigorous/simple"],
    "description": "This section has been omitted from the Indian Penal Code.",
    "text": "[Omitted]",
    "explanation": "Section 66 was repealed and is no longer part of the active IPC.",
    "notes": [
      "Originally dealt with provisions related to transportation as punishment.",
      "Removed as part of modernization of the penal system."
    ],
    "purpose": {
      "primary": "Legislative Update",
      "description": "Removed to reflect changes in punishment methodology."
    },
    "implications": [
      {
        "implication": "Punishment Evolution",
        "explanation": "Reflects transition from colonial to modern punishment frameworks."
      },
      {
        "implication": "Historical Context",
        "explanation": "Demonstrates how penal provisions have been updated over time."
      }
    ],
    "significant_applications": [
      {
        "provision": "Not Currently Applicable",
        "relevance": "Section no longer has legal force."
      }
    ],
    "constitutional_context": {
      "legislative_modernization": "Aligns with constitutional mandate for contemporary legal frameworks."
    },
    "modern_debates": {
      "code_reform": "Part of broader discussions about comprehensive IPC reform."
    },
    "related_sections": [
      {
        "section": "53",
        "title": "Punishments"
      },
      {
        "section": "65",
        "title": "Sentence of imprisonment for non-payment of fine"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 67",
    "short_title": "Imprisonment in default of fine when offence punishable with fine only",
    "section_number": 67,
    "keywords": ["fine only", "imprisonment in default", "maximum duration"],
    "description": "Addresses imprisonment for non-payment of fine when the offense is punishable only with fine.",
    "text": "If the offence be punishable with fine only, the imprisonment which the Court imposes in default of payment of the fine shall be simple, and the term for which the Court directs the offender to be imprisoned, in default of payment of fine, shall not exceed the following scale, that is to say, for any term not exceeding two months when the amount of the fine shall not exceed fifty rupees, and for any term not exceeding four months when the amount shall not exceed one hundred rupees, and for any term not exceeding six months in any other case.",
    "explanation": "Establishes a graduated scale limiting imprisonment terms for non-payment of fines, when the original offense is punishable only by fine.",
    "notes": [
      "Creates proportionality between fine amount and default imprisonment.",
      "Limited to simple imprisonment rather than rigorous imprisonment."
    ],
    "purpose": {
      "primary": "Proportional Punishment",
      "description": "To ensure default imprisonment remains proportionate to seriousness of fine-only offenses."
    },
    "implications": [
      {
        "implication": "Economic Justice",
        "explanation": "Prevents excessive imprisonment merely due to poverty or inability to pay."
      },
      {
        "implication": "Judicial Limitation",
        "explanation": "Places clear upper limits on judicial discretion for default imprisonment."
      }
    ],
    "significant_applications": [
      {
        "provision": "Petty Offenses",
        "relevance": "Frequently applied in minor regulatory and public order violations."
      },
      {
        "provision": "Economically Disadvantaged Offenders",
        "relevance": "Protects poorer defendants from disproportionate consequences."
      }
    ],
    "constitutional_context": {
      "equality_before_law": "Aligns with constitutional principles against discrimination based on economic status."
    },
    "modern_debates": {
      "decriminalization": "Questions about whether fine-only offenses should carry imprisonment at all."
    },
    "related_sections": [
      {
        "section": "64",
        "title": "Sentence of imprisonment for non-payment of fine"
      },
      {
        "section": "65",
        "title": "Limit to imprisonment for non-payment of fine, when imprisonment and fine awardable"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 68",
    "short_title": "Imprisonment to terminate on payment of fine",
    "section_number": 68,
     "keywords": ["part payment", "reduction of imprisonment", "fine installment"],
    "description": "Provides for the termination of imprisonment upon payment of fine.",
    "text": "The imprisonment which is imposed in default of payment of a fine shall terminate whenever that fine is either paid or levied by process of law.",
    "explanation": "Establishes that imprisonment imposed for non-payment of a fine ends as soon as the fine is paid or collected by legal process.",
    "notes": [
      "Ensures punishment ends when its purpose (securing payment) is achieved.",
      "Applies to both full payment and collection through legal means."
    ],
    "purpose": {
      "primary": "Remedial Justice",
      "description": "To ensure imprisonment serves only as incentive for payment, not additional punishment."
    },
    "implications": [
      {
        "implication": "Immediate Release",
        "explanation": "Requires prompt release upon payment without administrative delay."
      },
      {
        "implication": "Third-Party Payment",
        "explanation": "Allows release when anyone pays the fine, not just the offender."
      }
    ],
    "significant_applications": [
      {
        "provision": "Default Imprisonment",
        "relevance": "Applied whenever fines are paid during default imprisonment."
      },
      {
        "provision": "Property Seizure",
        "relevance": "Ensures release when fine is satisfied through property attachment."
      }
    ],
    "constitutional_context": {
      "personal_liberty": "Supports constitutional principles of minimal restriction on liberty."
    },
    "modern_debates": {
      "administrative_efficiency": "Questions about delays in processing payments and releasing prisoners."
    },
    "related_sections": [
      {
        "section": "69",
        "title": "Termination of imprisonment on payment of proportional part of fine"
      },
      {
        "section": "70",
        "title": "Fine leviable within six years, or during imprisonment; Death not to discharge property from liability"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 69",
    "short_title": "Termination of imprisonment on payment of proportional part of fine",
    "section_number": 69,
    "keywords": ["fine for recovery", "property attachment", "imprisonment"],
    "description": "Provides for partial termination of imprisonment upon payment of proportional fine.",
    "text": "If, before the expiration of the term of imprisonment fixed in default of payment, such a proportion of the fine be paid or levied that the term of imprisonment suffered in default of payment is not less than proportional to the part of the fine still unpaid, the imprisonment shall terminate.",
    "explanation": "Establishes that partial payment of a fine leads to proportional reduction in the default imprisonment term.",
    "notes": [
      "Creates mathematical relationship between fine payment and imprisonment.",
      "Incentivizes partial payment when full payment is impossible."
    ],
    "purpose": {
      "primary": "Proportional Justice",
      "description": "To ensure imprisonment duration remains proportionate to unpaid fine amount."
    },
    "implications": [
      {
        "implication": "Partial Relief",
        "explanation": "Allows reduction of imprisonment through partial payment."
      },
      {
        "implication": "Mathematical Calculation",
        "explanation": "Requires courts to calculate proportionate reduction."
      }
    ],
    "significant_applications": [
      {
        "provision": "Partial Resources",
        "relevance": "Particularly important for offenders with limited financial means."
      },
      {
        "provision": "Installment Payments",
        "relevance": "Enables family members to secure gradual release through staged payments."
      }
    ],
    "constitutional_context": {
      "equitable_justice": "Supports constitutional principles of fairness and proportion."
    },
    "modern_debates": {
      "calculation_complexity": "Questions about proper method for calculating proportional reductions."
    },
    "related_sections": [
      {
        "section": "68",
        "title": "Imprisonment to terminate on payment of fine"
      },
      {
        "section": "70",
        "title": "Fine leviable within six years, or during imprisonment; Death not to discharge property from liability"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 70",
    "short_title": "Fine leviable within six years, or during imprisonment; Death not to discharge property from liability",
    "section_number": 70,
     "keywords": ["fine recovery", "after death", "time limitation"],
    "description": "Establishes time limits for fine collection and survival of liability after death.",
    "text": "The fine, or any part thereof which remains unpaid, may be levied at any time within six years after the passing of the sentence, and if, under the sentence, the offender be liable to imprisonment for a longer period than six years, then at any time previous to the expiration of that period; and the death of the offender does not discharge from the liability any property which would, after his death, be legally liable for his debts.",
    "explanation": "Sets a six-year limitation period for collecting fines, extends this when imprisonment exceeds six years, and clarifies that death does not extinguish property liability.",
    "notes": [
      "Balances finality with ongoing enforceability of monetary penalties.",
      "Treats fines as debt-like obligations that survive death."
    ],
    "purpose": {
      "primary": "Collection Framework",
      "description": "To establish clear parameters for fine enforcement over time."
    },
    "implications": [
      {
        "implication": "Extended Recovery",
        "explanation": "Allows state to pursue fine collection long after sentencing."
      },
      {
        "implication": "Estate Liability",
        "explanation": "Creates potential liability for offender's estate after death."
      }
    ],
    "significant_applications": [
      {
        "provision": "Large Fines",
        "relevance": "Particularly important for substantial financial penalties."
      },
      {
        "provision": "Deceased Offenders",
        "relevance": "Applied when considering recovery from estates of deceased convicts."
      }
    ],
    "constitutional_context": {
      "effective_justice": "Supports constitutional interest in effective enforcement of judicial orders."
    },
    "modern_debates": {
      "intergenerational_justice": "Questions about fairness of pursuing fines from heirs."
    },
    "related_sections": [
      {
        "section": "68",
        "title": "Imprisonment to terminate on payment of fine"
      },
      {
        "section": "69",
        "title": "Termination of imprisonment on payment of proportional part of fine"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 71",
    "short_title": "Limit of punishment of offence made up of several offences",
    "section_number": 71,
    "keywords": ["limitation of punishment", "multiple offenses", "single act", "maximum penalty"],
    "description": "Establishes punishment limitations for acts constituting multiple offenses.",
    "text": "Where anything which is an offence is made up of parts, any of which parts is itself an offence, the offender shall not be punished with the punishment of more than one of such his offences, unless it be so expressly provided. Where anything is an offence falling within two or more separate definitions of any law in force for the time being by which offences are defined or punished, or where several acts, of which one or more than one would by itself or themselves constitute an offence, constitute, when combined, a different offence, the offender shall not be punished with a more severe punishment than the Court which tries him could award for any one of such offences.",
    "explanation": "Prevents multiple punishments for the same criminal act and limits punishment to the most severe offense when one act constitutes multiple offenses.",
    "notes": [
      "Embodies principle against double jeopardy and double punishment.",
      "Creates tiered approach to compound offenses and overlapping definitions."
    ],
    "purpose": {
      "primary": "Proportional Sentencing",
      "description": "To prevent excessive punishment through multiple charges for same conduct."
    },
    "implications": [
      {
        "implication": "Single Punishment",
        "explanation": "Generally restricts punishment to one offense even when conduct violates multiple provisions."
      },
      {
        "implication": "Maximum Severity",
        "explanation": "Allows punishment for most serious applicable offense."
      }
    ],
    "significant_applications": [
      {
        "provision": "Overlapping Offenses",
        "relevance": "Critical in cases where one act violates multiple sections."
      },
      {
        "provision": "Compound Acts",
        "relevance": "Applied when combining several acts creates a different offense."
      }
    ],
    "constitutional_context": {
      "double_jeopardy": "Supports constitutional protection against double punishment."
    },
    "modern_debates": {
      "prosecutorial_discretion": "Questions about appropriate charging decisions with overlapping offenses."
    },
    "related_sections": [
      {
        "section": "72",
        "title": "Punishment of person guilty of one of several offences, the judgment stating that it is doubtful of which"
      },
      {
        "section": "220",
        "title": "Commitment on charge and refusal to committal"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 72",
    "short_title": "Punishment of person guilty of one of several offences, the judgment stating that it is doubtful of which",
    "section_number": 72,
    "keywords": ["punishment", "act not legally punishable", "intent to commit crime"],
    "description": "Addresses punishment in cases of uncertainty between multiple possible offenses.",
    "text": "In all cases in which judgment is given that a person is guilty of one of several offences specified in the judgment, but that it is doubtful of which of these offences he is guilty, the offender shall be punished for the offence for which the lowest punishment is provided if the same punishment is not provided for all.",
    "explanation": "When a verdict establishes guilt of one among several possible offenses but cannot determine which specific offense, the punishment must be for the least serious offense.",
    "notes": [
      "Embodies principle of lenity - resolving doubt in favor of the accused.",
      "Applies only when verdict specifically indicates uncertainty between identified offenses."
    ],
    "purpose": {
      "primary": "Fair Sentencing",
      "description": "To ensure fairness when precise determination of offense is impossible."
    },
    "implications": [
      {
        "implication": "Benefit of Doubt",
        "explanation": "Gives defendant benefit of legal uncertainty in sentencing."
      },
      {
        "implication": "Judicial Transparency",
        "explanation": "Requires explicit acknowledgment of uncertainty in judgment."
      }
    ],
    "significant_applications": [
      {
        "provision": "Alternative Charges",
        "relevance": "Applied when verdict doesn't specify between alternative charges."
      },
      {
        "provision": "Evidentiary Ambiguity",
        "relevance": "Used when evidence establishes guilt but is unclear which specific offense occurred."
      }
    ],
    "constitutional_context": {
      "fair_trial": "Supports constitutional requirements for fair trial procedures."
    },
    "modern_debates": {
      "verdict_specificity": "Questions about appropriate level of specificity in criminal verdicts."
    },
    "related_sections": [
      {
        "section": "71",
        "title": "Limit of punishment of offence made up of several offences"
      },
      {
        "section": "367",
        "title": "Power to direct that persons imprisoned be brought before Court"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 73",
    "short_title": "Solitary confinement",
    "section_number": 73,
    "keywords": ["solitary confinement", "rigorous imprisonment", "punishment limits"],
    "description": "Provides for solitary confinement as part of imprisonment.",
    "text": "Whenever any person is convicted of an offence for which under this Code the Court has power to sentence him to rigorous imprisonment, the Court may, by its sentence, order that the offender shall be kept in solitary confinement for any portion or portions of the imprisonment to which he is sentenced, not exceeding three months in the whole, according to the following scale, that is to say—a time not exceeding one month if the term of imprisonment shall not exceed six months; a time not exceeding two months if the term of imprisonment shall exceed six months and shall not exceed one year; a time not exceeding three months if the term of imprisonment shall exceed one year.",
    "explanation": "Authorizes courts to impose solitary confinement as part of rigorous imprisonment, with graduated limitations based on total sentence length.",
    "notes": [
      "Creates tiered system limiting solitary confinement duration.",
      "Applicable only with rigorous imprisonment, not simple imprisonment."
    ],
    "purpose": {
      "primary": "Punishment Enhancement",
      "description": "To provide an additional punitive element for more serious offenses."
    },
    "implications": [
      {
        "implication": "Judicial Discretion",
        "explanation": "Gives courts option to impose solitary confinement but doesn't require it."
      },
      {
        "implication": "Duration Limits",
        "explanation": "Places strict temporal boundaries on solitary confinement."
      }
    ],
    "significant_applications": [
      {
        "provision": "Serious Offenses",
        "relevance": "Historically applied in cases of grave criminal conduct."
      },
      {
        "provision": "Prison Discipline",
        "relevance": "Sometimes used as part of prison disciplinary systems."
      }
    ],
    "constitutional_context": {
      "cruel_punishment": "Subject to constitutional scrutiny regarding cruel punishment."
    },
    "modern_debates": {
      "psychological_impact": "Growing concerns about mental health effects of solitary confinement.",
      "human_rights": "Questions about compatibility with human rights standards."
    },
    "related_sections": [
      {
        "section": "74",
        "title": "Limit of solitary confinement"
      },
      {
        "section": "53",
        "title": "Punishments"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 74",
    "short_title": "Limit of solitary confinement",
    "section_number": 74,
    "keywords": ["solitary confinement", "duration", "intermission", "consecutive periods"],
    "description": "Establishes limits on continuous solitary confinement.",
    "text": "In executing a sentence of solitary confinement, such confinement shall in no case exceed fourteen days at a time, with intervals between the periods of solitary confinement of not less duration than such periods; and when the imprisonment awarded shall exceed three months, the solitary confinement shall not exceed seven days in any one month of the whole imprisonment awarded, with intervals between the periods of solitary confinement of not less duration than such periods.",
    "explanation": "Places strict limits on duration of continuous solitary confinement and mandates intervals between confinement periods.",
    "notes": [
      "Prevents extended continuous solitary confinement.",
      "Establishes both maximum duration and minimum intervals."
    ],
    "purpose": {
      "primary": "Humanitarian Safeguard",
      "description": "To prevent excessive psychological harm from extended isolation."
    },
    "implications": [
      {
        "implication": "Intermittent Application",
        "explanation": "Requires breaks between solitary confinement periods."
      },
      {
        "implication": "Progressive Reduction",
        "explanation": "Reduces maximum duration for longer sentences."
      }
    ],
    "significant_applications": [
      {
        "provision": "Prison Administration",
        "relevance": "Guides implementation of solitary confinement sentences."
      },
      {
        "provision": "Prisoner Rights",
        "relevance": "Provides basis for challenging excessive isolation."
      }
    ],
    "constitutional_context": {
      "humane_treatment": "Reflects constitutional principles against cruel punishment."
    },
    "modern_debates": {
      "elimination_proposals": "Growing calls to abolish solitary confinement entirely.",
      "international_standards": "Questions about compliance with international human rights norms."
    },
    "related_sections": [
      {
        "section": "73",
        "title": "Solitary confinement"
      },
      {
        "section": "53",
        "title": "Punishments"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 75",
    "short_title": "Enhanced punishment for certain offences under Chapter XII or Chapter XVII after previous conviction",
    "section_number": 75,
    "keywords": ["enhanced punishment", "repeat offenders", "habitual offenders"],
    "description": "Provides for enhanced punishment for repeat offenders in property and body offenses.",
    "text": "Whoever, having been convicted,—(a) by a Court in India, of an offence punishable under Chapter XII or Chapter XVII of this Code with imprisonment of either description for a term of three years or upwards, shall be guilty of any offence punishable under either of those Chapters with like imprisonment for the like term, shall be subject for every such subsequent offence to imprisonment for life, or to imprisonment of either description for a term which may extend to ten years.",
    "explanation": "Establishes harsher penalties for repeat offenders convicted of serious offenses against property or the human body.",
    "notes": [
      "Creates specific recidivism provisions for selected offense categories.",
      "Significantly increases maximum punishment for subsequent offenses."
    ],
    "purpose": {
      "primary": "Recidivism Deterrence",
      "description": "To create stronger deterrent for repeat offenders through enhanced penalties."
    },
    "implications": [
      {
        "implication": "Escalating Punishment",
        "explanation": "Dramatically increases sentence potential for subsequent convictions."
      },
      {
        "implication": "Category Specificity",
        "explanation": "Applies only to serious offenses under specified chapters."
      }
    ],
    "significant_applications": [
      {
        "provision": "Habitual Offenders",
        "relevance": "Applied to persistent property and violent offenders."
      },
      {
        "provision": "Sentencing Hearings",
        "relevance": "Requires verification of previous conviction records."
      }
    ],
    "constitutional_context": {
      "proportional_punishment": "Raises constitutional questions about proportionality."
    },
    "modern_debates": {
      "rehabilitation_focus": "Questions about effectiveness versus rehabilitation approaches.",
      "disparate_impact": "Concerns about potentially disproportionate effects on marginalized communities."
    },
    "related_sections": [
      {
        "section": "376E",
        "title": "Punishment for repeat offenders in sexual offenses"
      },
      {
        "section": "53",
        "title": "Punishments"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 76",
    "short_title": "Act done by a person bound, or by mistake of fact believing himself bound, by law",
    "section_number": 76,
    "keywords": ["act under mistake of fact", "belief in lawfulness", "justifiable act"],
    "description": "Provides defense for acts done under legal obligation or mistaken belief of legal obligation.",
    "text": "Nothing is an offence which is done by a person who is, or who by reason of a mistake of fact and not by reason of a mistake of law in good faith believes himself to be, bound by law to do it.",
    "explanation": "Establishes legal excuse for actions performed under actual legal duty or genuine mistaken belief about legal duty based on factual error.",
    "notes": [
      "Distinguishes between mistake of fact (excusable) and mistake of law (generally not excusable).",
      "Requires good faith in mistaken belief."
    ],
    "purpose": {
      "primary": "Legal Duty Protection",
      "description": "To protect persons acting under legal requirement or perceived legal requirement."
    },
    "implications": [
      {
        "implication": "Dual Coverage",
        "explanation": "Protects both actual legal duty and mistaken belief in legal duty."
      },
      {
        "implication": "Factual Error Limitation",
        "explanation": "Excuses only mistakes about facts, not misunderstanding of law."
      }
    ],
    "significant_applications": [
      {
        "provision": "Law Enforcement",
        "relevance": "Applied to police and other officials performing legal duties."
      },
      {
        "provision": "Civilian Compliance",
        "relevance": "Used when civilians act believing they are legally required to do so."
      }
    ],
    "constitutional_context": {
      "rule_of_law": "Supports constitutional principle that following the law should not be punishable."
    },
    "modern_debates": {
      "mistake_boundaries": "Questions about proper limits of mistake of fact defense.",
      "reasonable_belief": "Debates about what constitutes reasonable mistaken belief."
    },
    "related_sections": [
      {
        "section": "79",
        "title": "Act done by a person justified, or by mistake of fact believing himself justified, by law"
      },
      {
        "section": "52",
        "title": "Good faith"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 77",
    "short_title": "Act of Judge when acting judicially",
    "section_number": 77,
    "keywords": ["judicial act", "judge", "lawful authority"],
    "description": "Provides immunity to judges for acts done in their judicial capacity.",
    "text": "Nothing is an offence which is done by a Judge when acting judicially in the exercise of any power which is, or which in good faith he believes to be, given to him by law.",
    "explanation": "Ensures judicial independence by protecting judges from criminal liability for acts done in good faith during judicial proceedings.",
    "notes": [
      "Reinforces the principle of judicial immunity."
    ],
    "purpose": {
      "primary": "Judicial Protection",
      "description": "To safeguard judges from legal repercussions for their judicial acts."
    },
    "implications": [
      {
        "implication": "Judicial Independence",
        "explanation": "Allows judges to perform their duties without fear of personal liability."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "judicial_independence": "Supports the autonomy of the judiciary as envisaged in the Constitution."
    },
    "modern_debates": {
      "judicial_accountability": "Discussions on balancing judicial immunity with accountability."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 78",
    "short_title": "Act done pursuant to the judgment or order of Court",
    "section_number": 78,
     "keywords": ["act done under law", "legal compulsion", "authorized act"],
    "description": "Protects individuals acting under court orders from criminal liability.",
    "text": "Nothing which is done in pursuance of, or which is warranted by the judgment or order of, a Court of Justice, if done whilst such judgment or order remains in force, is an offence, notwithstanding the Court may have had no jurisdiction to pass such judgment or order, provided the person doing the act in good faith believes that the Court had such jurisdiction.",
    "explanation": "Ensures that individuals are not penalized for executing court orders they believe to be lawful.",
    "notes": [
      "Emphasizes the importance of good faith in executing judicial orders."
    ],
    "purpose": {
      "primary": "Legal Compliance",
      "description": "To protect those who act in accordance with judicial directives."
    },
    "implications": [
      {
        "implication": "Operational Clarity",
        "explanation": "Provides assurance to law enforcement and others executing court orders."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "rule_of_law": "Upholds the principle that lawful orders must be followed."
    },
    "modern_debates": {
      "jurisdictional_errors": "Concerns about actions taken under orders from courts lacking proper jurisdiction."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 79",
    "short_title": "Act done by a person justified, or by mistake of fact believing himself justified, by law",
    "section_number": 79,
    "keywords": ["mistake of fact", "good faith", "belief of justification", "no offense"],
    "description": "Exempts individuals from liability when acting under a mistaken belief of legal justification.",
    "text": "Nothing is an offence which is done by any person who is justified by law, or who by reason of a mistake of fact and not by reason of a mistake of law in good faith believes himself to be justified by law, in doing it.",
    "explanation": "Recognizes the defense of mistake of fact when actions are taken in good faith.",
    "notes": [
      "Differentiates between mistakes of fact and law in legal defenses."
    ],
    "purpose": {
      "primary": "Good Faith Protection",
      "description": "To shield individuals acting under honest misconceptions of fact."
    },
    "implications": [
      {
        "implication": "Legal Fairness",
        "explanation": "Prevents punishment for actions taken without criminal intent due to factual errors."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "mens_rea": "Aligns with the principle that intent is crucial for criminal liability."
    },
    "modern_debates": {
      "scope_of_mistake": "Debates on the extent to which mistakes of fact can be excused."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 80",
    "short_title": "Accident in doing a lawful act",
    "section_number": 80,
    "keywords": ["accident", "without criminal intent", "lawful act", "no negligence"],
    "description": "Provides that accidents occurring during lawful acts without criminal intent are not offenses.",
    "text": "Nothing is an offence which is done by accident or misfortune, and without any criminal intention or knowledge in the doing of a lawful act in a lawful manner by lawful means and with proper care and caution.",
    "explanation": "Acknowledges that not all harmful outcomes are criminal if they occur accidentally during lawful activities.",
    "notes": [
      "Highlights the importance of intent in determining criminal liability."
    ],
    "purpose": {
      "primary": "Accident Recognition",
      "description": "To distinguish between genuine accidents and criminal acts."
    },
    "implications": [
      {
        "implication": "Legal Clarity",
        "explanation": "Ensures individuals are not unjustly penalized for unintended consequences."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "justice": "Supports fair treatment under the law."
    },
    "modern_debates": {
      "negligence_vs_accident": "Discussions on differentiating negligence from genuine accidents."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 81",
    "short_title": "Act likely to cause harm, but done without criminal intent, and to prevent other harm",
    "section_number": 81,
    "keywords": ["act likely to cause harm", "necessity", "prevention of greater harm"],
    "description": "Allows for actions that may cause harm if done in good faith to prevent greater harm.",
    "text": "Nothing is an offence merely by reason of its being done with the knowledge that it is likely to cause harm, if it be done without any criminal intention to cause harm, and in good faith for the purpose of preventing or avoiding other harm to person or property.",
    "explanation": "Introduces the doctrine of necessity as a defense in criminal law.",
    "notes": [
      "Balances individual actions against potential greater harms."
    ],
    "purpose": {
      "primary": "Necessity Defense",
      "description": "To permit actions taken to prevent greater harm."
    },
    "implications": [
      {
        "implication": "Moral Justification",
        "explanation": "Recognizes moral dilemmas in legal contexts."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "proportionality": "Ensures legal responses are proportionate to circumstances."
    },
    "modern_debates": {
      "scope_of_necessity": "Debates on what constitutes sufficient necessity."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 82",
    "short_title": "Act of a child under seven years of age",
    "section_number": 82,
    "keywords": ["child under 7", "no criminal responsibility", "legal incapacity"],
    "description": "States that children under seven cannot be held criminally liable.",
    "text": "Nothing is an offence which is done by a child under seven years of age.",
    "explanation": "Acknowledges the lack of criminal intent in very young children.",
    "notes": [
      "Establishes age-based thresholds for criminal responsibility."
    ],
    "purpose": {
      "primary": "Child Protection",
      "description": "To protect young children from criminal prosecution."
    },
    "implications": [
      {
        "implication": "Juvenile Justice",
        "explanation": "Aligns with principles of juvenile justice and child development."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "child_rights": "Supports the rights and protections afforded to children."
    },
    "modern_debates": {
      "age_of_criminal_responsibility": "Discussions on appropriate age thresholds for criminal liability."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 83",
    "short_title": "Act of a child above seven and under twelve of immature understanding",
    "section_number": 83,
     "keywords": ["child between 7 and 12", "immature understanding", "conditional immunity"],
    "description": "Provides conditional immunity to children aged seven to twelve based on maturity.",
    "text": "Nothing is an offence which is done by a child above seven years of age and under twelve, who has not attained sufficient maturity of understanding to judge of the nature and consequences of his conduct on that occasion.",
    "explanation": "Recognizes that not all children in this age group possess the same level of understanding.",
    "notes": [
      "Introduces a subjective test for criminal responsibility in children."
    ],
    "purpose": {
      "primary": "Conditional Immunity",
      "description": "To assess criminal liability based on individual maturity."
    },
    "implications": [
      {
        "implication": "Case-by-Case Assessment",
        "explanation": "Requires evaluation of each child's understanding in legal proceedings."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "individualized_justice": "Supports tailored legal responses based on individual circumstances."
    },
    "modern_debates": {
      "assessment_methods": "Discussions on how to effectively assess a child's maturity."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 84",
    "short_title": "Act of a person of unsound mind",
    "section_number": 84,
    "keywords": ["unsound mind", "insanity defense", "incapacity to understand act"],
    "description": "Provides immunity to individuals of unsound mind from criminal liability.",
    "text": "Nothing is an offence which is done by a person who, at the time of doing it, by reason of unsoundness of mind, is incapable of knowing the nature of the act, or that he is doing what is either wrong or contrary to law.",
    "explanation": "Establishes the insanity defense, exempting individuals who cannot understand the nature of their actions due to mental illness.",
    "notes": [
      "Aligns with the M'Naghten Rules for determining criminal responsibility.",
      "Focuses on the cognitive ability to understand the act's nature and wrongfulness."
    ],
    "purpose": {
      "primary": "Mental Health Consideration",
      "description": "To ensure individuals with mental disorders are treated appropriately in the justice system."
    },
    "implications": [
      {
        "implication": "Legal Fairness",
        "explanation": "Prevents punishment of those incapable of understanding their actions."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "mental_health_rights": "Supports the rights and protections afforded to individuals with mental illnesses."
    },
    "modern_debates": {
      "assessment_of_insanity": "Discussions on the criteria and methods for determining legal insanity."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 85",
    "short_title": "Act of a person incapable of judgment by reason of intoxication caused against his will",
    "section_number": 85,
    "keywords": ["involuntary intoxication", "without knowledge", "no criminal intent"],
    "description": "Provides immunity to individuals involuntarily intoxicated from criminal liability.",
    "text": "Nothing is an offence which is done by a person who, at the time of doing it, is, by reason of intoxication, incapable of knowing the nature of the act, or that he is doing what is either wrong, or contrary to law: provided that the thing which intoxicated him was administered to him without his knowledge or against his will.",
    "explanation": "Recognizes that involuntary intoxication can impair judgment, exempting such individuals from liability.",
    "notes": [
      "Differentiates between voluntary and involuntary intoxication.",
      "Emphasizes the importance of consent in intoxication cases."
    ],
    "purpose": {
      "primary": "Protection Against Involuntary Intoxication",
      "description": "To shield individuals from liability when their judgment is impaired without their consent."
    },
    "implications": [
      {
        "implication": "Legal Fairness",
        "explanation": "Prevents punishment of those whose actions result from involuntary intoxication."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "individual_rights": "Supports the protection of individuals from harm caused without their consent."
    },
    "modern_debates": {
      "proof_of_involuntariness": "Discussions on the evidentiary standards for establishing involuntary intoxication."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 86",
    "short_title": "Offence requiring a particular intent or knowledge committed by one who is intoxicated",
    "section_number": 86,
    "keywords": ["voluntary intoxication", "intention matters", "no excuse"],
    "description": "Holds voluntarily intoxicated individuals accountable for offenses requiring specific intent.",
    "text": "In cases where an act done is not an offence unless done with a particular knowledge or intent, a person who does the act in a state of intoxication shall be liable to be dealt with as if he had the same knowledge as he would have had if he had not been intoxicated, unless the intoxication was involuntary.",
    "explanation": "Establishes that voluntary intoxication does not excuse criminal intent.",
    "notes": [
      "Serves as an exception to Section 85.",
      "Emphasizes personal responsibility in cases of voluntary intoxication."
    ],
    "purpose": {
      "primary": "Accountability for Voluntary Intoxication",
      "description": "To ensure individuals cannot evade liability by claiming intoxication."
    },
    "implications": [
      {
        "implication": "Legal Responsibility",
        "explanation": "Maintains that voluntary intoxication does not absolve one from criminal intent."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "justice": "Supports the principle that individuals are responsible for their voluntary actions."
    },
    "modern_debates": {
      "extent_of_liability": "Discussions on the boundaries of liability in cases of voluntary intoxication."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 87",
    "short_title": "Act not intended and not known to be likely to cause death or grievous hurt, done by consent",
    "section_number": 87,
    "keywords": ["consent", "harm", "age above 18", "not intended to cause death"],
    "description": "Exempts acts done with consent that do not intend or are not known to cause serious harm.",
    "text": "Nothing which is not intended to cause death, or grievous hurt, and which is not known by the doer to be likely to cause death or grievous hurt, is an offence by reason of any harm which it may cause, or be intended by the doer to cause or be known by the doer to be likely to cause to any person above eighteen years of age, who has given consent, whether express or implied, to suffer that harm; or to take the risk of that harm.",
    "explanation": "Recognizes the validity of consent in certain non-serious harm situations.",
    "notes": [
      "Applies to adults consenting to activities with potential minor harm.",
      "Does not cover acts leading to death or grievous hurt."
    ],
    "purpose": {
      "primary": "Consent in Non-Serious Harm",
      "description": "To allow individuals to consent to activities involving minor risks."
    },
    "implications": [
      {
        "implication": "Personal Autonomy",
        "explanation": "Respects individuals' rights to consent to certain activities."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "individual_freedom": "Supports the right to personal autonomy and freedom of choice."
    },
    "modern_debates": {
      "scope_of_consent": "Discussions on the limits of consent in activities involving harm."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 88",
    "short_title": "Act not intended to cause death, done by consent in good faith for person's benefit",
    "section_number": 88,
     "keywords": ["act done in good faith", "person’s benefit", "with consent"],
    "description": "Exempts acts done in good faith for a person's benefit with their consent, even if harm results.",
    "text": "Nothing, which is not intended to cause death, is an offence by reason of any harm which it may cause, or be intended by the doer to cause or be known by the doer to be likely to cause, to any person for whose benefit it is done in good faith, and who has given a consent, whether express or implied, to suffer that harm, or to take the risk of that harm.",
    "explanation": "Acknowledges that some beneficial acts may cause harm, but are not offenses if done with consent and good intent.",
    "notes": [
      "Commonly applies to medical procedures.",
      "Emphasizes the importance of good faith and consent."
    ],
    "purpose": {
      "primary": "Good Faith Actions with Consent",
      "description": "To protect individuals performing beneficial acts with consent from liability."
    },
    "implications": [
      {
        "implication": "Legal Protection",
        "explanation": "Shields well-intentioned individuals from criminal charges."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "beneficence": "Supports actions taken for the benefit of others with their consent."
    },
    "modern_debates": {
      "definition_of_benefit": "Discussions on what constitutes a person's benefit in various contexts."
    },
    "related_sections": []
  },
  {
    "title": "Indian Penal Code - Section 89",
    "short_title": "Act done in good faith for benefit of child or insane person, by or by consent of guardian",
    "section_number": 89,
    "keywords": ["consent of guardian", "benefit of child or insane person", "good faith"],
    "description": "Exempts acts done in good faith for the benefit of a child or person of unsound mind, with guardian's consent.",
    "text": "Nothing which is done in good faith for the benefit of a person under twelve years of age, or of unsound mind, by or by consent, either express or implied, of the guardian or other person having lawful charge of that person, is an offence by reason of any harm which it may cause, or be intended by the doer to cause or be known by the doer to be likely to cause to that person: Provided that this exception shall not extend to the intentional causing of death, or to the attempting to cause death; or to the doing of anything which the person doing it knows to be likely to cause death, for any purpose other than the preventing of death or grievous hurt, or the curing of any grievous disease or infirmity; or to the voluntary causing of grievous hurt, or to the attempting to cause grievous hurt, unless it be for the purpose of preventing death or grievous hurt, or the curing of any grievous disease or infirmity; or to the abetment of any offence, to the committing of which offence it would not extend.",
    "explanation": "Provides legal protection for caretakers acting in good faith for the benefit of those unable to consent, under strict limitations.",
    "notes": [
      "Applies only when the act is genuinely for the benefit of the child or person of unsound mind.",
      "Does not cover acts causing or attempting to cause death or grievous hurt unless for medical or life-saving purposes.",
      "Consent of the guardian or caretaker is required."
    ],
    "purpose": {
      "primary": "Protection of Vulnerable Persons",
      "description": "To safeguard caretakers and guardians performing beneficial acts for those who can't consent."
    },
    "implications": [
      {
        "implication": "Legal Protection for Guardians",
        "explanation": "Shields caretakers from criminal liability when acting in good faith and within legal limits."
      }
    ],
    "significant_applications": [
      {
        "provision": "Medical Treatment for Minors or the Insane",
        "relevance": "Permits necessary actions with guardian consent, like surgery or emergency care."
      }
    ],
    "constitutional_context": {
      "child_and_disability_rights": "Supports the welfare responsibilities toward individuals incapable of self-consent."
    },
    "modern_debates": {
      "scope_and_limitations": "Debates exist over how much discretion guardians should have and what constitutes 'good faith'."
    },
    "related_sections": [
      {
        "section": "88",
        "title": "Act not intended to cause death, done by consent in good faith for person's benefit"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 90",
    "short_title": "Consent known to be given under fear or misconception",
    "section_number": 90,
    "keywords": ["invalid consent", "fear", "misconception", "under 12", "unsound mind"],
    "description": "Defines circumstances under which consent is not considered valid under the IPC.",
    "text": "A consent is not such a consent as is intended by any section of this Code—\nif the consent is given by a person under fear of injury, or under a misconception of fact, and if the person doing the act knows, or has reason to believe, that the consent was given in consequence of such fear or misconception;\n or\nif the consent is given by a person who, from unsoundness of mind, or intoxication, is unable to understand the nature and consequences of that to which he gives his consent;\n or\nunless the contrary appears from the context, if the consent is given by a person who is under twelve years of age.",
    "explanation": "This section invalidates consent if it is obtained through fear, misunderstanding, or from persons who are mentally incapacitated, intoxicated, or minors.",
    "notes": [
      "Acts as a safeguard against coercion and exploitation.",
      "Applies across multiple IPC sections wherever consent is relevant.",
      "Includes mental capacity and age as critical factors in assessing valid consent."
    ],
    "purpose": {
      "primary": "Validity of Consent",
      "description": "To ensure that only genuine, informed, and voluntary consent is recognized under criminal law."
    },
    "implications": [
      {
        "implication": "Protection from Coerced Actions",
        "explanation": "Invalidates consent given under duress, deception, or by persons unable to make informed decisions."
      }
    ],
    "significant_applications": [
      {
        "provision": "Consent in sexual offences or medical procedures",
        "relevance": "Determines whether the consent was legally valid in cases involving bodily autonomy."
      }
    ],
    "constitutional_context": {
      "bodily_autonomy_and_protection": "Supports constitutional values of dignity, protection from exploitation, and informed decision-making."
    },
    "modern_debates": {
      "consent_and_agency": "Current debates revolve around informed consent, especially in sexual offences, medical ethics, and minors’ autonomy."
    },
    "related_sections": [
      {
        "section": "87",
        "title": "Act not intended and not known to be likely to cause death or grievous hurt, done by consent"
      },
      {
        "section": "88",
        "title": "Act not intended to cause death, done by consent in good faith for person's benefit"
      },
      {
        "section": "89",
        "title": "Act done in good faith for benefit of child or insane person, by or by consent of guardian"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 91",
    "short_title": "Exclusion of Repeated Offence",
    "section_number": 91,
    "keywords": ["exceptions to consent", "death or grievous hurt", "illegal acts"],
    "description": "Exclusion of offences requiring a particular punishment on second and subsequent convictions from operation of certain exceptions.",
    "text": "Except where it is expressly provided by this Code, nothing in this Code shall affect any of the provisions of any special or local law, or any special jurisdiction or power conferred, or any special form of procedure prescribed, by any other law for the time being in force.",
    "explanation": "This provision ensures that special or local laws remain effective alongside the IPC unless explicitly overridden.",
    "notes": [
      "Prevents technical loopholes in prosecution of repeat offenders.",
      "Maintains integrity of enhanced punishment provisions."
    ],
    "purpose": {
      "primary": "Legislative Coordination",
      "description": "To establish relationship between IPC and special/local laws."
    },
    "implications": [
      {
        "implication": "Legal Harmony",
        "explanation": "Ensures coherent application of criminal laws without conflicts between general and special provisions."
      }
    ],
    "significant_applications": [
      {
        "provision": "Special Acts Enforcement",
        "relevance": "Clarifies priority of special acts in their designated domains."
      }
    ],
    "constitutional_context": {
      "federalism": "Respects legislative domains of center and states in criminal law framework."
    },
    "modern_debates": {
      "legal_uniformity": "Discussions on harmonizing multiple criminal statutes."
    },
    "related_sections": [
      {
        "section": "5",
        "title": "Certain laws not to be affected by this Act"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 92",
    "short_title": "Act done in good faith for benefit",
    "section_number": 92,
    "keywords": ["act for benefit", "without consent", "emergency", "good faith"],
    "description": "Provides protection for acts done in good faith for the benefit of a person without consent.",
    "text": "Nothing is an offence by reason of any harm which it may cause to a person for whose benefit it is done in good faith, even without that person's consent, if the circumstances are such that it is impossible for that person to signify consent, or if that person is incapable of giving consent, and has no guardian or other person in lawful charge of him from whom it is possible to obtain consent in time for the thing to be done with benefit.",
    "explanation": "Protects actions taken in emergencies to help incapacitated persons who cannot provide consent.",
    "notes": [
      "Commonly applied in medical emergencies.",
      "Requires both good faith and benefit to the person."
    ],
    "purpose": {
      "primary": "Protection of Necessity",
      "description": "To enable necessary intervention in emergencies without fear of criminal liability."
    },
    "implications": [
      {
        "implication": "Medical Protection",
        "explanation": "Shields medical professionals providing emergency treatment to unconscious patients."
      }
    ],
    "significant_applications": [
      {
        "provision": "Emergency Medical Care",
        "relevance": "Ensures legal protection for doctors in life-saving procedures."
      }
    ],
    "constitutional_context": {
      "right_to_life": "Balances autonomy with protection of life in emergencies."
    },
    "modern_debates": {
      "medical_ethics": "Discussions on boundaries of medical intervention without consent."
    },
    "related_sections": [
      {
        "section": "93",
        "title": "Communication made in good faith"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 93",
    "short_title": "Communication made in good faith",
    "section_number": 93,
    "keywords": ["communication", "good faith", "benefit", "truthful intent"],
    "description": "Protects communications made in good faith for the benefit of a person.",
    "text": "No communication made in good faith is an offence by reason of any harm to the person to whom it is made, if it is made for the benefit of that person.",
    "explanation": "Protects honest communications intended to benefit the recipient, even if they cause distress.",
    "notes": [
      "Applies to professional advice and personal warnings.",
      "Must be both in good faith and for recipient's benefit."
    ],
    "purpose": {
      "primary": "Protection of Honest Communication",
      "description": "To enable beneficial communication without fear of legal repercussions."
    },
    "implications": [
      {
        "implication": "Professional Protection",
        "explanation": "Shields professionals giving necessary but potentially distressing advice."
      }
    ],
    "significant_applications": [
      {
        "provision": "Medical Diagnosis",
        "relevance": "Protects doctors communicating difficult diagnoses."
      }
    ],
    "constitutional_context": {
      "freedom_of_speech": "Balances expression with protection from harmful speech."
    },
    "modern_debates": {
      "professional_ethics": "Discussions on boundaries of professional communication."
    },
    "related_sections": [
      {
        "section": "92",
        "title": "Act done in good faith for benefit"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 94",
    "short_title": "Compulsion by threats",
    "section_number": 94,
    "keywords": ["compulsion", "threat to life", "excused offense", "duress"],
    "description": "Provides partial defense for acts done under threat, except murder and offenses against the State.",
    "text": "Except murder, and offences against the State punishable with death, nothing is an offence which is done by a person who is compelled to do it by threats, which, at the time of doing it, reasonably cause the apprehension that instant death to that person will otherwise be the consequence: Provided the person doing the act did not of his own accord, or from a reasonable apprehension of harm to himself short of instant death, place himself in the situation by which he became subject to such constraint.",
    "explanation": "Recognizes duress as a defense while excluding the most serious offenses.",
    "notes": [
      "Limited to threat of instant death only.",
      "Does not apply if person voluntarily entered the threatening situation."
    ],
    "purpose": {
      "primary": "Recognition of Duress",
      "description": "To acknowledge that criminal liability may be reduced when acting under extreme coercion."
    },
    "implications": [
      {
        "implication": "Limited Defense",
        "explanation": "Provides partial protection while maintaining accountability for serious crimes."
      }
    ],
    "significant_applications": [
      {
        "provision": "Hostage Situations",
        "relevance": "May apply to persons forced to commit crimes under death threats."
      }
    ],
    "constitutional_context": {
      "proportionality": "Balances individual culpability with societal protection."
    },
    "modern_debates": {
      "mental_element": "Discussions on expanding recognition of psychological coercion."
    },
    "related_sections": [
      {
        "section": "95",
        "title": "Act causing slight harm"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 95",
    "short_title": "Act causing slight harm",
    "section_number": 95,
    "keywords": ["trivial acts", "minimal harm", "no offense", "social tolerance"],
    "description": "Excludes acts causing slight harm from being offenses.",
    "text": "Nothing is an offence by reason that it causes, or that it is intended to cause, or that it is known to be likely to cause, any harm, if that harm is so slight that no person of ordinary sense and temper would complain of such harm.",
    "explanation": "Incorporates the principle of de minimis non curat lex (the law does not concern itself with trifles).",
    "notes": [
      "Prevents criminalization of trivial matters.",
      "Depends on reasonable person standard."
    ],
    "purpose": {
      "primary": "Judicial Economy",
      "description": "To prevent legal system overload with trivial matters."
    },
    "implications": [
      {
        "implication": "Proportionality",
        "explanation": "Ensures criminal law focuses on meaningful harms to society."
      }
    ],
    "significant_applications": [
      {
        "provision": "Minor Physical Contact",
        "relevance": "Excludes incidental touching in crowds from assault charges."
      }
    ],
    "constitutional_context": {
      "reasonableness": "Applies common sense standards to law enforcement."
    },
    "modern_debates": {
      "zero_tolerance": "Discussions on balance between strict enforcement and reasonableness."
    },
    "related_sections": [
      {
        "section": "94",
        "title": "Compulsion by threats"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 96",
    "short_title": "Right of private defence",
    "section_number": 96,
    "keywords": ["right of private defense", "no offense", "self-defense"],
    "description": "Establishes the general right of private defense of person and property.",
    "text": "Nothing is an offence which is done in the exercise of the right of private defence.",
    "explanation": "Recognizes the inherent right to protect oneself and one's property from harm.",
    "notes": [
      "Fundamental right recognized across legal systems.",
      "Subject to limitations in subsequent sections."
    ],
    "purpose": {
      "primary": "Self-Protection",
      "description": "To recognize individual's right to defend against immediate threats."
    },
    "implications": [
      {
        "implication": "Legal Protection",
        "explanation": "Ensures individuals can act to protect themselves without fear of prosecution."
      }
    ],
    "significant_applications": [
      {
        "provision": "Home Defence",
        "relevance": "Applies to protection against home invasions."
      }
    ],
    "constitutional_context": {
      "natural_rights": "Recognizes pre-political right to self-preservation."
    },
    "modern_debates": {
      "proportionality": "Discussions on appropriate limits of defensive force."
    },
    "related_sections": [
      {
        "section": "97",
        "title": "Right of private defence of the body and of property"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 97",
    "short_title": "Right of defence of body and property",
    "section_number": 97,
    "keywords": ["private defense", "body", "property", "against offense"],
    "description": "Specifies the scope of the right of private defense of body and property.",
    "text": "Every person has a right, subject to the restrictions contained in section 99, to defend—First.—His own body, and the body of any other person, against any offence affecting the human body; Secondly.—The property, whether movable or immovable, of himself or of any other person, against any act which is an offence falling under the definition of theft, robbery, mischief or criminal trespass, or which is an attempt to commit theft, robbery, mischief or criminal trespass.",
    "explanation": "Delineates defense rights for both person and property against specified offenses.",
    "notes": [
      "Extends to defense of others.",
      "Limits property defense to specific crimes."
    ],
    "purpose": {
      "primary": "Scope Definition",
      "description": "To clearly define what may be defended and against what threats."
    },
    "implications": [
      {
        "implication": "Legal Boundaries",
        "explanation": "Creates clear parameters for justified defensive action."
      }
    ],
    "significant_applications": [
      {
        "provision": "Defense of Others",
        "relevance": "Justifies intervention to protect third parties."
      }
    ],
    "constitutional_context": {
      "personal_liberty": "Supports constitutional right to security of person."
    },
    "modern_debates": {
      "property_rights": "Discussions on extent of force justified for property protection."
    },
    "related_sections": [
      {
        "section": "96",
        "title": "Right of private defence"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 98",
    "short_title": "Right of defence against attack by person of unsound mind",
    "section_number": 98,
     "keywords": ["right of defense", "unsound mind", "intoxication", "minors"],
    "description": "Extends right of defense against persons of unsound mind, intoxication, or under misconception.",
    "text": "When an act, which would otherwise be a certain offence, is not that offence, by reason of the youth, the want of maturity of understanding, the unsoundness of mind or the intoxication of the person doing that act, or by reason of any misconception on the part of that person, every person has the same right of private defence against that act which he would have if the act were that offence.",
    "explanation": "Ensures defense rights exist even when the attacker lacks criminal responsibility.",
    "notes": [
      "Focuses on objective threat rather than subjective culpability.",
      "Recognizes right to defend regardless of attacker's mental state."
    ],
    "purpose": {
      "primary": "Comprehensive Protection",
      "description": "To ensure defense rights against all threats regardless of perpetrator's mental state."
    },
    "implications": [
      {
        "implication": "Practical Security",
        "explanation": "Recognizes that harm is equally damaging regardless of attacker's mental state."
      }
    ],
    "significant_applications": [
      {
        "provision": "Mental Illness Cases",
        "relevance": "Allows defense against violent mentally ill persons."
      }
    ],
    "constitutional_context": {
      "objective_protection": "Prioritizes actual safety over subjective culpability."
    },
    "modern_debates": {
      "mental_health": "Discussions on balancing rights of mentally ill with public safety."
    },
    "related_sections": [
      {
        "section": "99",
        "title": "Acts against which there is no right of private defence"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 99",
    "short_title": "Limitations on right of defence",
    "section_number": 99,
    "keywords": ["limits of private defense", "no more harm than necessary", "authority presence"],
    "description": "Sets out restrictions on the exercise of the right of private defense.",
    "text": "There is no right of private defence against an act which does not reasonably cause the apprehension of death or of grievous hurt, if done, or attempted to be done, by a public servant acting in good faith under colour of his office, though that act, may not be strictly justifiable by law. There is no right of private defence against an act which does not reasonably cause the apprehension of death or of grievous hurt, if done, or attempted to be done, by the direction of a public servant acting in good faith under colour of his office, though that direction may not be strictly justifiable by law. There is no right of private defence in cases in which there is time to have recourse to protection of the public authorities. Extent to which the right may be exercised.—The right of private defence in no case extends to the inflicting of more harm than it is necessary to inflict for the purpose of defence.",
    "explanation": "Places important limitations on private defense, including proportionality and deference to public authority.",
    "notes": [
      "Restricts defense against public servants acting in good faith.",
      "Requires proportionality between threat and defensive action."
    ],
    "purpose": {
      "primary": "Balanced Protection",
      "description": "To prevent misuse of defense rights while preserving their core purpose."
    },
    "implications": [
      {
        "implication": "Proportional Response",
        "explanation": "Requires defensive actions to be reasonably related to the threat faced."
      }
    ],
    "significant_applications": [
      {
        "provision": "Police Encounters",
        "relevance": "Limits resistance against law enforcement actions."
      }
    ],
    "constitutional_context": {
      "rule_of_law": "Balances individual rights with respect for legitimate authority."
    },
    "modern_debates": {
      "police_powers": "Discussions on rights against potentially unlawful police actions."
    },
    "related_sections": [
      {
        "section": "100",
        "title": "When the right of private defence of the body extends to causing death"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 100",
    "short_title": "Right of defence extending to causing death",
    "section_number": 100,
     "keywords": ["right of private defense of body", "causing death", "grave threat", "self-defense"],
    "description": "Enumerates situations where the right of private defense of body extends to causing death.",
    "text": "The right of private defence of the body extends, under the restrictions mentioned in the last preceding section, to the voluntary causing of death or of any other harm to the assailant, if the offence which occasions the exercise of the right be of any of the descriptions hereinafter enumerated, namely:— First.—Such an assault as may reasonably cause the apprehension that death will otherwise be the consequence of such assault; Secondly.—Such an assault as may reasonably cause the apprehension that grievous hurt will otherwise be the consequence of such assault; Thirdly.—An assault with the intention of committing rape; Fourthly.—An assault with the intention of gratifying unnatural lust; Fifthly.—An assault with the intention of kidnapping or abducting; Sixthly.—An assault with the intention of wrongfully confining a person, under circumstances which may reasonably cause him to apprehend that he will be unable to have recourse to the public authorities for his release.",
    "explanation": "Outlines specific severe threats that justify lethal defensive force.",
    "notes": [
      "Limited to specified serious threats only.",
      "Based on reasonable apprehension not actual intent."
    ],
    "purpose": {
      "primary": "Ultimate Protection",
      "description": "To define circumstances where maximum defensive force is justified."
    },
    "implications": [
      {
        "implication": "Life Protection",
        "explanation": "Recognizes that some threats justify lethal defensive response."
      }
    ],
    "significant_applications": [
      {
        "provision": "Sexual Assault Defense",
        "relevance": "Allows potentially lethal defense against sexual assault."
      }
    ],
    "constitutional_context": {
      "right_to_life": "Supports fundamental right to protect one's life and dignity."
    },
    "modern_debates": {
      "gender_justice": "Discussions on defense rights in sexual violence contexts."
    },
    "related_sections": [
      {
        "section": "101",
        "title": "When such right extends to causing any harm other than death"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 101",
    "short_title": "Right of defence with non-fatal harm",
    "section_number": 101,
    "keywords": ["right of private defense", "body", "harm less than death", "self-defense limits"],
    "description": "Limits of the right of private defence of body when harm other than death may be inflicted.",
    "text": "If the offence be not of any of the descriptions enumerated in the last preceding section, the right of private defence of the body does not extend to the voluntary causing of death to the assailant, but does extend, under the restrictions mentioned in section 99, to the voluntary causing to the assailant of any harm other than death.",
    "explanation": "Specifies that for threats not listed in Section 100, non-lethal force may be used in self-defense.",
    "notes": [
      "Creates a proportionality requirement for defensive force.",
      "Maintains the right to non-lethal defensive action."
    ],
    "purpose": {
      "primary": "Proportional Response",
      "description": "To ensure defensive force is proportionate to the threat faced."
    },
    "implications": [
      {
        "implication": "Graduated Defense",
        "explanation": "Establishes a tiered approach to defensive force based on threat severity."
      }
    ],
    "significant_applications": [
      {
        "provision": "Minor Assaults",
        "relevance": "Guides defensive responses to non-life-threatening attacks."
      }
    ],
    "constitutional_context": {
      "proportionality": "Supports constitutional principle of proportional response."
    },
    "modern_debates": {
      "self_defence_training": "Discussions on teaching appropriate defensive force levels."
    },
    "related_sections": [
      {
        "section": "100",
        "title": "When the right of private defence of the body extends to causing death"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 102",
    "short_title": "Commencement and continuance of right",
    "section_number": 102,
    "keywords": ["commencement of defense", "continuance of defense", "imminent danger"],
    "description": "Defines when the right of private defence of body commences and continues.",
    "text": "The right of private defence of the body commences as soon as a reasonable apprehension of danger to the body arises from an attempt or threat to commit the offence though the offence may not have been committed; and it continues as long as such apprehension of danger to the body continues.",
    "explanation": "Establishes that defense rights begin with reasonable fear of danger and last until the threat subsides.",
    "notes": [
      "Based on reasonable apprehension, not actual attack.",
      "Continues only as long as the threat reasonably persists."
    ],
    "purpose": {
      "primary": "Temporal Definition",
      "description": "To define the time window during which defensive action is justified."
    },
    "implications": [
      {
        "implication": "Preventive Defense",
        "explanation": "Allows defensive action before physical attack begins if threat is apparent."
      }
    ],
    "significant_applications": [
      {
        "provision": "Threatened Violence",
        "relevance": "Applies to cases where attack is imminent but not yet initiated."
      }
    ],
    "constitutional_context": {
      "preemptive_protection": "Balances waiting for harm with right to prevent it."
    },
    "modern_debates": {
      "threat_assessment": "Discussions on objective vs. subjective fear standards."
    },
    "related_sections": [
      {
        "section": "105",
        "title": "Commencement and continuance of the right of private defence of property"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 103",
    "short_title": "Right of defence of property extending to death",
    "section_number": 103,
     "keywords": ["right of private defense", "property", "causing death", "house trespass", "robbery"],
    "description": "Specifies when the right of private defence of property extends to causing death.",
    "text": "The right of private defence of property extends, under the restrictions mentioned in section 99, to the voluntary causing of death or of any other harm to the wrong-doer, if the offence, the committing of which, or the attempting to commit which, occasions the exercise of the right, be an offence of any of the descriptions hereinafter enumerated, namely:— First.—Robbery; Secondly.—House-breaking by night; Thirdly.—Mischief by fire committed on any building, tent or vessel, which building, tent or vessel is used as a human dwelling, or as a place for the custody of property; Fourthly.—Theft, mischief, or house-trespass, under such circumstances as may reasonably cause apprehension that death or grievous hurt will be the consequence, if such right of private defence is not exercised.",
    "explanation": "Outlines specific serious property crimes that justify lethal defensive force.",
    "notes": [
      "More restricted than defense of person.",
      "Limited to specified serious property crimes only."
    ],
    "purpose": {
      "primary": "Property Protection",
      "description": "To define extreme circumstances where property defense justifies maximum force."
    },
    "implications": [
      {
        "implication": "Limited Application",
        "explanation": "Restricts lethal force to cases where property crimes create life threats."
      }
    ],
    "significant_applications": [
      {
        "provision": "Night Home Invasions",
        "relevance": "Provides stronger defense rights during vulnerable nighttime break-ins."
      }
    ],
    "constitutional_context": {
      "property_rights": "Balances property protection with value of human life."
    },
    "modern_debates": {
      "castle_doctrine": "Discussions on extent of home defense rights."
    },
    "related_sections": [
      {
        "section": "104",
        "title": "When such right extends to causing any harm other than death"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 104",
    "short_title": "Right of defence for property with non-fatal harm",
    "section_number": 104,
    "keywords": ["private defense of property", "lesser harm", "no death", "mischief", "theft"],
    "description": "Defines when property defense is limited to non-lethal force.",
    "text": "If the offence, the committing of which, or the attempting to commit which occasions the exercise of the right of private defence, be theft, mischief, or criminal trespass, not of any of the descriptions enumerated in the last preceding section, that right does not extend to the voluntary causing of death, but does extend, subject to the restrictions mentioned in section 99, to the voluntary causing to the wrong-doer of any harm other than death.",
    "explanation": "For lesser property crimes, defense is limited to non-lethal force.",
    "notes": [
      "Creates proportionality between crime and defensive response.",
      "Recognizes property rights while prioritizing human life."
    ],
    "purpose": {
      "primary": "Balanced Protection",
      "description": "To permit property defense while maintaining proportionality."
    },
    "implications": [
      {
        "implication": "Value Hierarchy",
        "explanation": "Establishes human life as more valuable than property in most cases."
      }
    ],
    "significant_applications": [
      {
        "provision": "Minor Theft",
        "relevance": "Limits defensive force for petty property crimes."
      }
    ],
    "constitutional_context": {
      "proportionality": "Aligns with constitutional values of human dignity."
    },
    "modern_debates": {
      "property_values": "Discussions on proportional response to property crimes."
    },
    "related_sections": [
      {
        "section": "103",
        "title": "When the right of private defence of property extends to causing death"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 105",
    "short_title": "Right of defence of property - timeframe",
    "section_number": 105,
    "keywords": ["duration of defense", "property", "offense timing", "continuance of threat"],
    "description": "Defines when the right of private defence of property begins and ends.",
    "text": "The right of private defence of property commences when a reasonable apprehension of danger to property commences. The right of private defence of property against theft continues till the offender has effected his retreat with the property or either the assistance of the public authorities is obtained, or the property has been recovered. The right of private defence of property against robbery continues as long as the offender causes or attempts to cause to any person death or hurt or wrongful restraint or as long as the fear of instant death or of instant hurt or of instant personal restraint continues. The right of private defence of property against criminal trespass or mischief continues as long as the offender continues in the commission of criminal trespass or mischief. The right of private defence of property against house-breaking by night continues as long as the house-trespass which has been begun by such house-breaking continues.",
    "explanation": "Defines different duration rules for property defense based on the nature of the offense.",
    "notes": [
      "Varies by type of property crime.",
      "Generally ends when threat subsides or authorities intervene."
    ],
    "purpose": {
      "primary": "Temporal Boundaries",
      "description": "To establish clear timeframes for justified property defense."
    },
    "implications": [
      {
        "implication": "Defense Limitations",
        "explanation": "Prevents revenge attacks after threat has passed."
      }
    ],
    "significant_applications": [
      {
        "provision": "Recovery Attempts",
        "relevance": "Defines limits of force during property recovery."
      }
    ],
    "constitutional_context": {
      "due_process": "Balances self-help with rule of law."
    },
    "modern_debates": {
      "citizen_arrest": "Discussions on rights to pursue and detain property offenders."
    },
    "related_sections": [
      {
        "section": "102",
        "title": "Commencement and continuance of the right of private defence of the body"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 106",
    "short_title": "Right of defence against deadly assault",
    "section_number": 106,
     "keywords": ["private defense", "risk to bystander", "innocent harm", "unavoidable danger"],
    "description": "Right of private defence against deadly assault when there is risk of harm to innocent person.",
    "text": "If in the exercise of the right of private defence against an assault which reasonably causes the apprehension of death, the defender be so situated that he cannot effectually exercise that right without risk of harm to an innocent person, his right of private defence extends to the running of that risk.",
    "explanation": "Permits defensive action even when innocent bystanders might be harmed if there is no alternative.",
    "notes": [
      "Limited to defense against deadly threats.",
      "Requires that no safer alternative be available."
    ],
    "purpose": {
      "primary": "Practical Defense",
      "description": "To address real-world defense scenarios with potential collateral risks."
    },
    "implications": [
      {
        "implication": "Necessity Recognition",
        "explanation": "Acknowledges that perfect defense options may not always exist."
      }
    ],
    "significant_applications": [
      {
        "provision": "Hostage Situations",
        "relevance": "May apply when defender must act despite risk to bystanders."
      }
    ],
    "constitutional_context": {
      "balance_of_harms": "Weighs competing rights in emergency situations."
    },
    "modern_debates": {
      "collateral_damage": "Discussions on acceptable risk to bystanders in defensive actions."
    },
    "related_sections": [
      {
        "section": "100",
        "title": "When the right of private defence of the body extends to causing death"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 107",
    "short_title": "Abetment definition",
    "section_number": 107,
     "keywords": ["abetment", "instigation", "conspiracy", "aiding crime"],
    "description": "Defines the offense of abetment by instigation, conspiracy, or aid.",
    "text": "A person abets the doing of a thing, who— First.—Instigates any person to do that thing; or Secondly.—Engages with one or more other person or persons in any conspiracy for the doing of that thing, if an act or illegal omission takes place in pursuance of that conspiracy, and in order to the doing of that thing; or Thirdly.—Intentionally aids, by any act or illegal omission, the doing of that thing.",
    "explanation": "Outlines three distinct modes of abetment: instigation, conspiracy, and aid.",
    "notes": [
      "Does not require direct participation in the crime.",
      "Focuses on contribution to criminal activity by others."
    ],
    "purpose": {
      "primary": "Accomplice Liability",
      "description": "To extend criminal liability to those who facilitate crimes by others."
    },
    "implications": [
      {
        "implication": "Extended Responsibility",
        "explanation": "Creates liability for those who enable or encourage criminal acts."
      }
    ],
    "significant_applications": [
      {
        "provision": "Criminal Conspiracy",
        "relevance": "Establishes liability for planners and organizers of criminal activity."
      }
    ],
    "constitutional_context": {
      "joint_liability": "Ensures all contributors to crime face appropriate consequences."
    },
    "modern_debates": {
      "digital_abetment": "Discussions on online encouragement of criminal activity."
    },
    "related_sections": [
      {
        "section": "108",
        "title": "Abettor"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 108",
    "short_title": "Abettor definition",
    "section_number": 108,
    "keywords": ["abettor", "instigator", "co-conspirator", "aid giver"],
    "description": "Defines who qualifies as an abettor.",
    "text": "A person abets an offence, who abets either the commission of an offence, or the commission of an act which would be an offence, if committed by a person capable by law of committing an offence with the same intention or knowledge as that of the abettor.",
    "explanation": "Establishes that abetment applies even when the principal actor lacks criminal capacity.",
    "notes": [
      "Extends to abetting those who lack criminal responsibility.",
      "Focuses on abettor's intention regardless of principal's status."
    ],
    "purpose": {
      "primary": "Comprehensive Liability",
      "description": "To prevent evasion of liability through use of legally incompetent actors."
    },
    "implications": [
      {
        "implication": "Protection of Vulnerable",
        "explanation": "Prevents exploitation of children or mentally ill persons for criminal purposes."
      }
    ],
    "significant_applications": [
      {
        "provision": "Use of Minors",
        "relevance": "Criminalizes using children to commit offenses."
      }
    ],
    "constitutional_context": {
      "exploitation_prevention": "Protects vulnerable persons from manipulation."
    },
    "modern_debates": {
      "criminal_capacity": "Discussions on responsibility when using persons with diminished capacity."
    },
    "related_sections": [
      {
        "section": "107",
        "title": "Abetment of a thing"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 109",
    "short_title": "Punishment for abetment",
    "section_number": 109,
    "keywords": ["punishment for abetment", "no express provision", "abettor liable"],
    "description": "Prescribes punishment for abetment when the act abetted is committed.",
    "text": "Whoever abets any offence shall, if the act abetted is committed in consequence of the abetment, and no express provision is made by this Code for the punishment of such abetment, be punished with the punishment provided for the offence.",
    "explanation": "Establishes that abettors generally face the same punishment as principal offenders.",
    "notes": [
      "Creates parity between abettors and principals.",
      "Applies when no specific abetment punishment exists."
    ],
    "purpose": {
      "primary": "Deterrence",
      "description": "To discourage facilitation of crimes through equivalent punishments."
    },
    "implications": [
      {
        "implication": "Equal Culpability",
        "explanation": "Recognizes that enabling crime can be as blameworthy as committing it."
      }
    ],
    "significant_applications": [
      {
        "provision": "Organized Crime",
        "relevance": "Ensures planners face same consequences as direct perpetrators."
      }
    ],
    "constitutional_context": {
      "deterrence": "Supports systemic criminal justice objectives."
    },
    "modern_debates": {
      "principal_liability": "Discussions on proportionate punishment for different roles."
    },
    "related_sections": [
      {
        "section": "110",
        "title": "Punishment of abetment if person abetted does act with different intention"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 110",
    "short_title": "Abetment with different intention",
    "section_number": 110,
    "keywords": ["abetment by public servant", "official duty abuse"],
    "description": "Addresses punishment for abetment when the act is done with a different intention.",
    "text": "Whoever abets the commission of an offence shall, if the person abetted does the act with a different intention or knowledge from that of the abettor, be punished with the punishment provided for the offence which would have been committed if the act had been done with the intention or knowledge of the abettor and with no other.",
    "explanation": "Establishes that an abettor's punishment is based on their own intent, not the principal's modified intent.",
    "notes": [
      "Focuses on subjective culpability of the abettor.",
      "Prevents escape from liability due to principal's different intentions."
    ],
    "purpose": {
      "primary": "Intent-Based Liability",
      "description": "To ensure punishment reflects individual culpability rather than outcomes alone."
    },
    "implications": [
      {
        "implication": "Subjective Assessment",
        "explanation": "Requires courts to determine what the abettor actually intended."
      }
    ],
    "significant_applications": [
      {
        "provision": "Escalated Violence",
        "relevance": "Applies when principal exceeds the violence intended by abettor."
      }
    ],
    "constitutional_context": {
      "culpability_principle": "Aligns punishment with mental state and blameworthiness."
    },
    "modern_debates": {
      "felony_murder": "Discussions on liability for unintended escalations of criminal acts."
    },
    "related_sections": [
      {
        "section": "111",
        "title": "Liability of abettor when one act abetted and different act done"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 111",
    "short_title": "Liability of abettor when one act abetted and different act done",
    "section_number": 111,
    "keywords": ["abetment with different act", "unintended consequence", "criminal liability"],
    "description": "Holds an abettor liable when a different act is committed than the one abetted, if the act done was a probable consequence of the abetment.",
    "text": "When an act is abetted and a different act is done, the abettor is liable for the act done, in the same manner and to the same extent as if he had directly abetted it, provided the act done was a probable consequence of the abetment.",
    "explanation": "This section ensures that abettors cannot escape liability if their encouragement leads to a different but foreseeable offence.",
    "notes": [
      "Covers situations where the outcome differs from the intended act.",
      "Focuses on the foreseeability of the consequence."
    ],
    "purpose": {
      "primary": "Accountability in Abetment",
      "description": "To hold abettors responsible for unintended but probable outcomes of their actions."
    },
    "implications": [
      {
        "implication": "Extended Liability",
        "explanation": "Abettors may be punished for acts they did not specifically intend but were probable results of their abetment."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "justice": "Supports the principle that individuals are responsible for the foreseeable consequences of their actions."
    },
    "modern_debates": {
      "scope_of_foreseeability": "Discussions on how far liability should extend for unintended consequences."
    },
    "related_sections": [
      {
        "section": "112",
        "title": "Abettor when liable to cumulative punishment for act abetted and for act done"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 112",
    "short_title": "Abettor when liable to cumulative punishment for act abetted and for act done",
    "section_number": 112,
    "keywords": ["combined liability", "abetment and actual offense", "same punishment"],
    "description": "Specifies that an abettor is liable for both the act abetted and the act done if they constitute distinct offences.",
    "text": "If the act for which the abettor is liable under the last preceding section is committed in addition to the act abetted, and constitutes a distinct offence, the abettor is liable to punishment for each of the offences.",
    "explanation": "This section ensures that abettors can be punished for multiple offences arising from their abetment.",
    "notes": [
      "Addresses situations where multiple offences result from a single act of abetment.",
      "Emphasizes cumulative punishment."
    ],
    "purpose": {
      "primary": "Comprehensive Accountability",
      "description": "To ensure abettors are held responsible for all offences resulting from their abetment."
    },
    "implications": [
      {
        "implication": "Multiple Liabilities",
        "explanation": "Abettors may face punishment for each distinct offence arising from their actions."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "justice": "Aligns with the principle that individuals should be accountable for all consequences of their actions."
    },
    "modern_debates": {
      "fairness_in_punishment": "Discussions on the proportionality of cumulative punishments."
    },
    "related_sections": [
      {
        "section": "111",
        "title": "Liability of abettor when one act abetted and different act done"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 113",
    "short_title": "Liability of abettor for an effect caused by the act abetted different from that intended by the abettor",
    "section_number": 113,
    "keywords": ["abetment with different intent", "criminal intent variation"],
    "description": "Holds an abettor liable for unintended consequences of the act abetted if such consequences were likely.",
    "text": "When an act is abetted with the intention on the part of the abettor of causing a particular effect, and the act for which the abettor is liable in consequence of the abetment causes a different effect from that intended by the abettor, the abettor is liable for the effect caused, in the same manner and to the same extent as if he had abetted the act with the intention of causing that effect, provided he knew that the act abetted was likely to cause that effect.",
    "explanation": "This section addresses situations where the abettor's actions lead to different but foreseeable outcomes.",
    "notes": [
      "Focuses on the knowledge of the abettor regarding potential outcomes.",
      "Emphasizes liability for likely consequences."
    ],
    "purpose": {
      "primary": "Foreseeable Consequences",
      "description": "To hold abettors accountable for outcomes they knew were likely."
    },
    "implications": [
      {
        "implication": "Extended Responsibility",
        "explanation": "Abettors are liable for different effects if they were aware of the likelihood."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "justice": "Supports the notion that individuals should foresee and account for the consequences of their actions."
    },
    "modern_debates": {
      "knowledge_threshold": "Discussions on the level of knowledge required to establish liability."
    },
    "related_sections": [
      {
        "section": "111",
        "title": "Liability of abettor when one act abetted and different act done"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 114",
    "short_title": "Abettor present when offence is committed",
    "section_number": 114,
    "keywords": ["abettor present", "offense committed", "instigator as principal"],
    "description": "Deems an abettor present at the commission of an offence as having committed the offence.",
    "text": "Whenever any person who, if absent, would be liable to be punished as an abettor, is present when the act or offence for which he would be punishable in consequence of the abetment is committed, he shall be deemed to have committed such act or offence.",
    "explanation": "This section elevates the liability of an abettor who is present during the commission of the offence.",
    "notes": [
      "Presence during the offence increases the abettor's liability.",
      "Treats the abettor as a principal offender."
    ],
    "purpose": {
      "primary": "Enhanced Accountability",
      "description": "To hold abettors present during the offence equally liable as the main offenders."
    },
    "implications": [
      {
        "implication": "Principal Liability",
        "explanation": "Abettors present at the scene are treated as having committed the offence."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "justice": "Ensures that those who facilitate crimes are held to the same standards as those who commit them."
    },
    "modern_debates": {
      "degree_of_participation": "Discussions on the extent of involvement required to be deemed a principal offender."
    },
    "related_sections": [
      {
        "section": "107",
        "title": "Abetment of a thing"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 115",
    "short_title": "Abetment of offence punishable with death or imprisonment for life—if offence not committed",
    "section_number": 115,
    "keywords": ["abetment of offense punishable with death or life imprisonment", "attempt", "preparation"],
    "description": "Prescribes punishment for abetment of serious offences even if the offence is not committed.",
    "text": "Whoever abets the commission of an offence punishable with death or imprisonment for life shall, if that offence be not committed in consequence of the abetment, be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine; and if any act for which the abetment was made is done in consequence of the abetment, the abettor shall be punished with imprisonment of either description for a term which may extend to fourteen years, and shall also be liable to fine.",
    "explanation": "This section emphasizes the seriousness of abetting grave offences, regardless of their completion.",
    "notes": [
      "Focuses on the intent and potential danger posed by the abettor.",
      "Punishment increases if any act is done in consequence of the abetment."
    ],
    "purpose": {
      "primary": "Deterrence",
      "description": "To deter individuals from encouraging serious crimes by imposing strict penalties."
    },
    "implications": [
      {
        "implication": "Punishment for Intent",
        "explanation": "Abettors face consequences even if the crime is not completed."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "public_safety": "Supports the protection of society from potential threats."
    },
    "modern_debates": {
      "proportionality": "Discussions on whether the punishment fits the uncompleted crime."
    },
    "related_sections": [
      {
        "section": "116",
        "title": "Abetment of offence punishable with imprisonment—if offence be not committed"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 116",
    "short_title": "Abetment of offence punishable with imprisonment—if offence be not committed",
    "section_number": 116,
     "keywords": ["abetment of offense not committed", "instigation", "partial offense"],
    "description": "Prescribes punishment for abetment of offences punishable with imprisonment when the offence is not committed.",
    "text": "Whoever abets an offence punishable with imprisonment shall, if that offence be not committed in consequence of the abetment, and no express provision is made by this Code for the punishment of such abetment, be punished with imprisonment of any description provided for that offence for a term which may extend to one-fourth part of the longest term provided for that offence; or with such fine as is provided for that offence, or with both. If the abettor or the person abetted is a public servant whose duty it is to prevent the commission of such offence, the abettor shall be punished with imprisonment of any description provided for that offence, for a term which may extend to one-half of the longest term provided for that offence, or with such fine as is provided for the offence, or with both.",
    "explanation": "This section ensures that abettors are punished even if the offence is not completed.",
    "notes": [
      "Addresses abetment of less severe offences.",
      "Punishment is proportionate to the intended offence."
    ],
    "purpose": {
      "primary": "Preventive Measure",
      "description": "To discourage individuals from encouraging offences by imposing penalties."
    },
    "implications": [
      {
        "implication": "Punishment for Abetment",
        "explanation": "Abettors face consequences even if the crime is not completed."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "public_safety": "Supports the protection of society from potential threats."
    },
    "modern_debates": {
      "proportionality": "Discussions on whether the punishment fits the uncompleted crime."
    },
    "related_sections": [
      {
        "section": "115",
        "title": "Abetment of offence punishable with death or imprisonment for life—if offence not committed"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 117",
    "short_title": "Abetting commission of offence by the public or by more than ten persons",
    "section_number": 117,
    "keywords": ["abetment of public servant", "illegal omission", "instigating non-action"],
    "description": "Punishes abetment of offences by the public generally or by a group exceeding ten persons.",
    "text": "Whoever abets the commission of an offence by the public generally or by any number or class of persons exceeding ten shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    "explanation": "This section addresses situations where an individual incites a large group to commit an offence.",
    "notes": [
      "Focuses on mass abetment scenarios.",
      "Emphasizes the potential danger of inciting large groups."
    ],
    "purpose": {
      "primary": "Public Order",
      "description": "To prevent individuals from encouraging mass offences that can disrupt public peace."
    },
    "implications": [
      {
        "implication": "Deterrence",
        "explanation": "Discourages instigation of large groups to commit offences."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "law_and_order": "Ensures maintenance of public order and safety."
    },
    "modern_debates": {
      "freedom_of_expression": "Discussions on the balance between free speech and incitement."
    },
    "related_sections": [
      {
        "section": "116",
        "title": "Abetment of offence punishable with imprisonment—if offence be not committed"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 118",
    "short_title": "Concealing design to commit offence punishable with death or imprisonment for life",
    "section_number": 118,
    "keywords": ["concealing design", "offense punishable with death/life", "intention to commit"],
    "description": "Punishes individuals who conceal plans to commit serious offences.",
    "text": "Whoever intending to facilitate or knowing it to be likely that he will thereby facilitate the commission of an offence punishable with death or imprisonment for life, voluntarily conceals, by any act or illegal omission, the existence of a design to commit such offence or makes any representation which he knows to be false respecting such design, shall, if the offence be committed, be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine; and if the offence be not committed, shall be punished with imprisonment of either description for a term which may extend to three years, and shall also be liable to fine.",
    "explanation": "This section emphasizes the seriousness of concealing plans for grave offences.",
    "notes": [
      "Focuses on the intent and potential danger posed by the individual.",
      "Punishment varies based on whether the offence is committed."
    ],
    "purpose": {
      "primary": "Preventive Measure",
      "description": "To deter individuals from hiding plans of serious crimes."
    },
    "implications": [
      {
        "implication": "Punishment for Concealment",
        "explanation": "Individuals face consequences for hiding plans of serious offences."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "public_safety": "Supports the protection of society from potential threats."
    },
    "modern_debates": {
      "privacy_vs_security": "Discussions on the balance between individual privacy and public safety."
    },
    "related_sections": [
      {
        "section": "119",
        "title": "Public servant concealing design to commit offence which it is his duty to prevent"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 119",
    "short_title": "Public servant concealing design to commit offence which it is his duty to prevent",
    "section_number": 119,
     "keywords": ["public servant", "concealing offense", "failure to prevent crime"],
    "description": "Punishes public servants who conceal plans to commit offences they are duty-bound to prevent.",
    "text": "Whoever, being a public servant intending to facilitate or knowing it to be likely that he will thereby facilitate the commission of an offence which it is his duty as such public servant to prevent, voluntarily conceals, by any act or illegal omission, the existence of a design to commit such offence, or makes any representation which he knows to be false respecting such design, shall, if the offence be committed, be punished with imprisonment of any description provided for the offence, for a term which may extend to one-half of the longest term of such imprisonment, or with such fine as is provided for the offence, or with both; or, if the offence be punishable with death or imprisonment for life, with imprisonment of either description for a term which may extend to ten years; or, if the offence be not committed, shall be punished with imprisonment of any description provided for the offence for a term which may extend to one-fourth part of the longest term of such imprisonment or with such fine as is provided for the offence, or with both.",
    "explanation": "This section emphasizes the responsibility of public servants to prevent offences.",
    "notes": [
      "Addresses the duty of public servants.",
      "Punishment varies based on the severity of the concealed offence."
    ],
    "purpose": {
      "primary": "Accountability",
      "description": "To ensure public servants uphold their duty to prevent crimes."
    },
    "implications": [
      {
        "implication": "Deterrence",
        "explanation": "Discourages public servants from neglecting their duties."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "public_trust": "Maintains trust in public institutions by ensuring accountability."
    },
    "modern_debates": {
      "whistleblower_protection": "Discussions on protecting those who expose plans of offences."
    },
    "related_sections": [
      {
        "section": "118",
        "title": "Concealing design to commit offence punishable with death or imprisonment for life"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 120",
    "short_title": "Concealing design to commit offence punishable with imprisonment",
    "section_number": 120,
    "keywords": ["concealing design to commit offense", "punishable offense", "intention"],
    "description": "Punishes individuals who conceal plans to commit offences punishable with imprisonment.",
    "text": "Whoever, intending to facilitate or knowing it to be likely that he will thereby facilitate the commission of an offence punishable with imprisonment, voluntarily conceals, by any act or illegal omission, the existence of a design to commit such offence or makes any representation which he knows to be false respecting such design, shall, if the offence be committed, be punished with imprisonment of either description for a term which may extend to one-fourth part of the longest term provided for the offence, or with such fine as is provided for the offence, or with both; or, if the offence be not committed, shall be punished with imprisonment of either description for a term which may extend to one-eighth part of the longest term provided for the offence, or with such fine as is provided for the offence, or with both.",
    "explanation": "This section addresses the concealment of plans for less severe offences.",
    "notes": [
      "Focuses on the intent and potential danger posed by the individual.",
      "Punishment varies based on whether the offence is committed."
    ],
    "purpose": {
      "primary": "Preventive Measure",
      "description": "To deter individuals from hiding plans of offences."
    },
    "implications": [
      {
        "implication": "Punishment for Concealment",
        "explanation": "Individuals face consequences for hiding plans of offences."
      }
    ],
    "significant_applications": [],
    "constitutional_context": {
      "public_safety": "Supports the protection of society from potential threats."
    },
    "modern_debates": {
      "privacy_vs_security": "Discussions on the balance between individual privacy and public safety."
    },
    "related_sections": [
      {
        "section": "118",
        "title": "Concealing design to commit offence punishable with death or imprisonment for life"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 121",
    "short_title": "Waging, or attempting to wage war, or abetting waging of war, against the Government of India",
    "section_number": 121,
    "keywords": ["waging war", "against government of India", "rebellion", "treason"],
    "description": "Punishes acts of waging war against the Government of India or attempting or abetting such acts.",
    "text": "Whoever wages war against the Government of India, or attempts to wage such war, or abets the waging of such war, shall be punished with death, or imprisonment for life and shall also be liable to fine.",
    "explanation": "This section deals with the most serious offences against the state - acts of war against the government.",
    "notes": [
      "Capital punishment or life imprisonment is prescribed.",
      "Fine is also imposed in addition to imprisonment.",
      "Covers actual waging, attempting, and abetting war against the state."
    ],
    "purpose": {
      "primary": "National Security",
      "description": "To protect the sovereignty and integrity of the nation against acts of war."
    },
    "implications": [
      {
        "implication": "Severest Punishment",
        "explanation": "Death penalty or life imprisonment reflects the gravity of the offence."
      },
      {
        "implication": "Broad Coverage",
        "explanation": "Includes not just actual warfare but attempts and abetment as well."
      }
    ],
    "significant_applications": [
      "Cases involving armed rebellion against the state",
      "Terrorist activities aimed at overthrowing the government"
    ],
    "constitutional_context": {
      "national_security": "Fundamental duty to protect the nation's sovereignty and integrity."
    },
    "modern_debates": {
      "terrorism_vs_sedition": "Debates on distinguishing between acts of war and other anti-national activities."
    },
    "related_sections": [
      {
        "section": "122",
        "title": "Collecting arms, etc., with intention of waging war against the Government of India"
      },
      {
        "section": "124A",
        "title": "Sedition"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 122",
    "short_title": "Collecting arms, etc., with intention of waging war against the Government of India",
    "section_number": 122,
    "keywords": ["collecting arms", "preparing war", "against government"],
    "description": "Punishes the collection of arms or other preparations for waging war against the Government of India.",
    "text": "Whoever collects men, arms or ammunition or otherwise prepares to wage war with the intention of either waging or being prepared to wage war against the Government of India, shall be punished with imprisonment for life or imprisonment of either description for a term not exceeding ten years, and shall also be liable to fine.",
    "explanation": "This section criminalizes preparatory acts for waging war against the state.",
    "notes": [
      "Covers collection of men, arms, ammunition, or other preparations.",
      "Intention to wage war is the key element.",
      "Punishment is life imprisonment or up to 10 years imprisonment."
    ],
    "purpose": {
      "primary": "Preventive Security Measure",
      "description": "To prevent war against the state by criminalizing preparatory acts."
    },
    "implications": [
      {
        "implication": "Early Intervention",
        "explanation": "Allows authorities to act before actual warfare begins."
      },
      {
        "implication": "Intent-based Punishment",
        "explanation": "Focuses on the intention behind the preparatory acts."
      }
    ],
    "significant_applications": [
      "Cases involving stockpiling of weapons for anti-national activities",
      "Recruitment of personnel for armed rebellion"
    ],
    "constitutional_context": {
      "preventive_justice": "Supports early intervention to maintain national security."
    },
    "modern_debates": {
      "preparation_vs_intention": "Balancing legitimate activities with suspicious preparations."
    },
    "related_sections": [
      {
        "section": "121",
        "title": "Waging war against the Government of India"
      },
      {
        "section": "123",
        "title": "Concealing with intent to facilitate design to wage war"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 123",
    "short_title": "Concealing with intent to facilitate design to wage war",
    "section_number": 123,
    "keywords": ["concealing plan", "waging war", "intent to aid"],
    "description": "Punishes concealment of designs to wage war against the Government of India.",
    "text": "Whoever by any act, or by any illegal omission, conceals the existence of a design to wage war against the Government of India, intending by such concealment to facilitate, or knowing it to be likely that such concealment will facilitate, the waging of such war, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    "explanation": "This section addresses the concealment of plans to wage war against the state.",
    "notes": [
      "Applies to both acts and illegal omissions that conceal war designs.",
      "Intent to facilitate or knowledge of likely facilitation is required.",
      "Maximum punishment is 10 years imprisonment plus fine."
    ],
    "purpose": {
      "primary": "Information Security",
      "description": "To ensure that designs to wage war are not concealed from authorities."
    },
    "implications": [
      {
        "implication": "Duty to Disclose",
        "explanation": "Creates an obligation not to conceal knowledge of war plans."
      },
      {
        "implication": "Complicity Punishment",
        "explanation": "Treats concealment as a form of complicity in the offence."
      }
    ],
    "significant_applications": [
      "Cases where individuals hide information about planned rebellions",
      "Situations involving knowledge of terrorist plots against the state"
    ],
    "constitutional_context": {
      "citizen_duty": "Reflects the duty of citizens to protect national security."
    },
    "modern_debates": {
      "informant_protection": "Balancing the duty to inform with protection of informants."
    },
    "related_sections": [
      {
        "section": "121",
        "title": "Waging war against the Government of India"
      },
      {
        "section": "122",
        "title": "Collecting arms with intention of waging war"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 124",
    "short_title": "Assaulting President, Governor, etc., with intent to compel or restrain the exercise of any lawful power",
    "section_number": 124,
     "keywords": ["assault on president", "governor", "restraint of authority"],
    "description": "Punishes assault on high constitutional authorities to compel or restrain their lawful powers.",
    "text": "Whoever, with the intention of inducing or compelling the President of India, or Governor of any State, to exercise or refrain from exercising in any manner any of the lawful powers of such President or Governor, assaults or wrongfully restrains, or attempts wrongfully to restrain, or overawes, by means of criminal intimidation, or attempts to overawe by means of criminal intimidation, such President or Governor, shall be punished with imprisonment of either description for a term which may extend to seven years, or with fine, or with both.",
    "explanation": "This section protects high constitutional functionaries from coercion through assault or intimidation.",
    "notes": [
      "Applies specifically to President and Governors.",
      "Intent must be to compel or restrain exercise of lawful powers.",
      "Includes assault, wrongful restraint, and criminal intimidation.",
      "Maximum punishment is 7 years imprisonment or fine or both."
    ],
    "purpose": {
      "primary": "Constitutional Protection",
      "description": "To protect the independence and dignity of high constitutional offices."
    },
    "implications": [
      {
        "implication": "Executive Protection",
        "explanation": "Ensures that executive authorities can function without coercion."
      },
      {
        "implication": "Democratic Governance",
        "explanation": "Protects the democratic process from physical intimidation."
      }
    ],
    "significant_applications": [
      "Cases involving threats to constitutional authorities",
      "Attempts to coerce government officials through violence"
    ],
    "constitutional_context": {
      "separation_of_powers": "Protects the executive branch from unlawful interference."
    },
    "modern_debates": {
      "security_vs_accessibility": "Balancing protection of officials with democratic accessibility."
    },
    "related_sections": [
      {
        "section": "124A",
        "title": "Sedition"
      },
      {
        "section": "353",
        "title": "Assault or criminal force to deter public servant from duty"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 124A",
    "short_title": "Sedition",
    "section_number": "124A",
     "keywords": ["sedition", "hatred against government", "spoken or written"],
    "description": "Punishes attempts to bring hatred or contempt towards the government established by law in India.",
    "text": "Whoever, by words, either spoken or written, or by signs, or by visible representation, or otherwise, brings or attempts to bring into hatred or contempt, or excites or attempts to excite disaffection towards, the Government established by law in India, shall be punished with imprisonment for life, to which fine may be added, or with imprisonment of either description for a term which may extend to three years, to which fine may be added, or with fine.",
    "explanation": "This section defines and punishes sedition - acts intended to incite disaffection against the government.",
    "notes": [
      "Covers words (spoken/written), signs, visible representations, and other means.",
      "Key elements are bringing hatred/contempt or exciting disaffection.",
      "Punishment ranges from fine to life imprisonment.",
      "Has been subject to extensive judicial interpretation."
    ],
    "purpose": {
      "primary": "State Security",
      "description": "To maintain public order and prevent incitement against lawfully established government."
    },
    "implications": [
      {
        "implication": "Free Speech Limitation",
        "explanation": "Creates restrictions on expression that incites against the government."
      },
      {
        "implication": "Public Order",
        "explanation": "Aims to prevent disorder and violence through inflammatory speech."
      }
    ],
    "significant_applications": [
      "Colonial-era independence movement cases",
      "Modern cases involving anti-government speeches and writings",
      "Social media posts against government policies"
    ],
    "constitutional_context": {
      "fundamental_rights": "Balances free speech (Article 19) with reasonable restrictions for public order."
    },
    "modern_debates": {
      "free_speech_vs_sedition": "Ongoing debates about the scope and validity of sedition laws in a democracy.",
      "colonial_legacy": "Discussions about whether sedition laws are appropriate in post-colonial India."
    },
    "related_sections": [
      {
        "section": "121",
        "title": "Waging war against the Government of India"
      },
      {
        "section": "153A",
        "title": "Promoting enmity between different groups"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 125",
    "short_title": "Waging war against any Asiatic power in alliance with the Government of India",
    "section_number": 125,
    "keywords": ["waging war", "against friendly foreign state", "hostility"],
    "description": "Punishes waging war against allied Asiatic powers.",
    "text": "Whoever wages war against the Government of any Asiatic power in alliance or at peace with the Government of India or attempts to wage such war, or abets the waging of such war, shall be punished with imprisonment for life, to which fine may be added, or with imprisonment of either description for a term which may extend to seven years, to which fine may be added, or with fine.",
    "explanation": "This section extends protection to allied or peaceful Asiatic powers by criminalizing acts of war against them.",
    "notes": [
      "Applies specifically to Asiatic powers in alliance or at peace with India.",
      "Covers waging war, attempting to wage war, and abetting such acts.",
      "Maximum punishment is life imprisonment with fine.",
      "Reflects historical context of regional alliances."
    ],
    "purpose": {
      "primary": "International Relations",
      "description": "To maintain peaceful relations with allied and friendly Asiatic nations."
    },
    "implications": [
      {
        "implication": "Diplomatic Protection",
        "explanation": "Protects India's international relationships and treaties."
      },
      {
        "implication": "Regional Stability",
        "explanation": "Contributes to maintaining peace in the Asian region."
      }
    ],
    "significant_applications": [
      "Historically relevant during British colonial period",
      "Modern applications in context of neighboring country relations"
    ],
    "constitutional_context": {
      "foreign_policy": "Supports constitutional provisions related to international peace and security."
    },
    "modern_debates": {
      "contemporary_relevance": "Questions about the current applicability of this historically specific provision."
    },
    "related_sections": [
      {
        "section": "121",
        "title": "Waging war against the Government of India"
      },
      {
        "section": "126",
        "title": "Committing depredation on territories of power at peace with the Government of India"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 126",
    "short_title": "Committing depredation on territories of power at peace with the Government of India",
    "section_number": 126,
     "keywords": ["committing depredation", "territory of friendly state"],
    "description": "Punishes acts of depredation on territories of powers at peace with India.",
    "text": "Whoever commits depredation on the territories of any power in alliance or at peace with the Government of India or upon the persons or property of the subjects of any such power, shall be punished with imprisonment of either description for a term which may extend to seven years, or with fine, or with both.",
    "explanation": "This section criminalizes acts of plunder or violence against territories and subjects of friendly powers.",
    "notes": [
      "Covers depredation on territories, persons, or property.",
      "Applies to powers in alliance or at peace with India.",
      "Maximum punishment is 7 years imprisonment or fine or both.",
      "Broader than warfare - includes raids and plunder."
    ],
    "purpose": {
      "primary": "International Peace",
      "description": "To prevent acts that could disturb peaceful relations with other nations."
    },
    "implications": [
      {
        "implication": "Cross-border Crime Control",
        "explanation": "Addresses criminal activities that could affect international relations."
      },
      {
        "implication": "Territorial Respect",
        "explanation": "Enforces respect for the territorial integrity of friendly nations."
      }
    ],
    "significant_applications": [
      "Border-related criminal activities",
      "Cross-border raids and plunder",
      "Attacks on foreign nationals or their property"
    ],
    "constitutional_context": {
      "international_law": "Aligns with principles of international law and peaceful coexistence."
    },
    "modern_debates": {
      "cross_border_terrorism": "Modern applications in context of cross-border terrorism and infiltration."
    },
    "related_sections": [
      {
        "section": "125",
        "title": "Waging war against Asiatic power in alliance with Government of India"
      },
      {
        "section": "127",
        "title": "Receiving property taken by war or depredation"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 127",
    "short_title": "Receiving property taken by war or depredation mentioned in sections 125 and 126",
    "section_number": 127,
    "keywords": ["receiving property", "from war against friendly state"],
    "description": "Punishes receiving property obtained through war or depredation against friendly powers.",
    "text": "Whoever receives any property knowing the same to have been taken in the commission of any of the offences mentioned in sections 125 and 126, shall be punished with imprisonment of either description for a term which may extend to seven years, or with fine, or with both.",
    "explanation": "This section addresses the receipt of property obtained through acts of war or depredation against friendly powers.",
    "notes": [
      "Requires knowledge that property was obtained through offences under sections 125-126.",
      "Maximum punishment is 7 years imprisonment or fine or both.",
      "Targets the economic incentives behind acts of war and depredation.",
      "Creates liability for those who benefit from such acts."
    ],
    "purpose": {
      "primary": "Economic Deterrent",
      "description": "To eliminate economic incentives for acts of war and depredation by criminalizing receipt of stolen property."
    },
    "implications": [
      {
        "implication": "Supply Chain Liability",
        "explanation": "Makes receivers of war booty criminally liable."
      },
      {
        "implication": "Economic Discouragement",
        "explanation": "Removes profit motive from acts against friendly powers."
      }
    ],
    "significant_applications": [
      "Cases involving receipt of looted property from cross-border raids",
      "Handling of property obtained through acts against foreign nationals"
    ],
    "constitutional_context": {
      "property_rights": "Protects legitimate property rights and international commerce."
    },
    "modern_debates": {
      "money_laundering": "Modern parallels with anti-money laundering provisions."
    },
    "related_sections": [
      {
        "section": "125",
        "title": "Waging war against Asiatic power in alliance with Government of India"
      },
      {
        "section": "126",
        "title": "Committing depredation on territories of friendly powers"
      },
      {
        "section": "411",
        "title": "Dishonestly receiving stolen property"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 128",
    "short_title": "Public servant voluntarily allowing prisoner of state or war to escape",
    "section_number": 128,
      "keywords": ["public servant", "voluntarily allowing prisoner escape", "state prisoner"],
    "description": "Punishes public servants who voluntarily allow state or war prisoners to escape.",
    "text": "Whoever, being a public servant and having the custody of any State prisoner or prisoner of war, voluntarily allows such prisoner to escape from any place in which such prisoner is confined, or voluntarily omits to prevent the escape of such prisoner from any such place, shall be punished with imprisonment for life, or imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    "explanation": "This section addresses the serious breach of duty when public servants allow important prisoners to escape.",
    "notes": [
      "Applies specifically to public servants with custody responsibilities.",
      "Covers both State prisoners and prisoners of war.",
      "Includes both voluntary allowing and voluntary omission to prevent escape.",
      "Severe punishment: life imprisonment or up to 10 years, plus fine."
    ],
    "purpose": {
      "primary": "State Security",
      "description": "To ensure secure custody of prisoners who pose threats to state security."
    },
    "implications": [
      {
        "implication": "Custodial Responsibility",
        "explanation": "Emphasizes the grave responsibility of those entrusted with important prisoners."
      },
      {
        "implication": "National Security",
        "explanation": "Prevents escape of individuals who could threaten state security."
      }
    ],
    "significant_applications": [
      "Cases involving escape of high-security prisoners",
      "Wartime situations involving prisoner of war custody",
      "Internal security scenarios with state prisoners"
    ],
    "constitutional_context": {
      "public_service": "Upholds integrity and responsibility in public service."
    },
    "modern_debates": {
      "prison_reform": "Balancing security with humane treatment of prisoners."
    },
    "related_sections": [
      {
        "section": "129",
        "title": "Public servant negligently suffering prisoner to escape"
      },
      {
        "section": "225A",
        "title": "Omission to apprehend or sufferance of escape"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 129",
    "short_title": "Public servant negligently suffering such prisoner to escape",
    "section_number": 129,
    "keywords": ["public servant", "negligently allowing escape", "custody"],
    "description": "Punishes public servants who negligently allow state or war prisoners to escape.",
    "text": "Whoever, being a public servant and having the custody of any State prisoner or prisoner of war, negligently suffers such prisoner to escape from any place in which such prisoner is confined, shall be punished with simple imprisonment for a term which may extend to three years, and shall also be liable to fine.",
    "explanation": "This section addresses negligent (as opposed to voluntary) allowing of prisoner escape by public servants.",
    "notes": [
      "Applies to negligent conduct, not voluntary acts (covered by Section 128).",
      "Same categories of prisoners: State prisoners and prisoners of war.",
      "Lesser punishment: simple imprisonment up to 3 years plus fine.",
      "Reflects the difference between intentional and negligent conduct."
    ],
    "purpose": {
      "primary": "Custodial Diligence",
      "description": "To ensure that public servants maintain proper vigilance in prisoner custody."
    },
    "implications": [
      {
        "implication": "Standard of Care",
        "explanation": "Establishes expected standards of care for custodial officers."
      },
      {
        "implication": "Graduated Punishment",
        "explanation": "Provides proportionate punishment based on intent vs. negligence."
      }
    ],
    "significant_applications": [
      "Cases involving security lapses in high-security facilities",
      "Negligent supervision leading to prisoner escapes",
      "Administrative failures in prisoner management"
    ],
    "constitutional_context": {
      "administrative_efficiency": "Promotes efficiency and diligence in public administration."
    },
    "modern_debates": {
      "negligence_standards": "Defining appropriate standards of care for custodial staff."
    },
    "related_sections": [
      {
        "section": "128",
        "title": "Public servant voluntarily allowing prisoner to escape"
      },
      {
        "section": "225B",
        "title": "Resistance or obstruction to lawful apprehension"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 130",
    "short_title": "Aiding escape of, rescuing or harbouring such prisoner",
    "section_number": 130,
     "keywords": ["aiding escape", "rescue of state prisoner", "harboring"],
    "description": "Punishes aiding escape, rescuing, or harboring state prisoners or prisoners of war.",
    "text": "Whoever knowingly aids or assists any State prisoner or prisoner of war in escaping from lawful custody, or rescues or attempts to rescue any such prisoner, or harbours or conceals any such prisoner who has escaped from lawful custody, or offers or attempts to offer any resistance to the recapture of such prisoner, shall be punished with imprisonment for life, or with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    "explanation": "This section criminalizes various forms of assistance to escaped state prisoners or prisoners of war.",
    "notes": [
      "Covers aiding escape, rescuing, harboring, and resisting recapture.",
      "Requires knowledge of the prisoner's status.",
      "Severe punishment: life imprisonment or up to 10 years, plus fine.",
      "Comprehensive coverage of all forms of assistance to escapees."
    ],
    "purpose": {
      "primary": "Security Enforcement",
      "description": "To prevent external assistance to escaped prisoners who pose security threats."
    },
    "implications": [
      {
        "implication": "Comprehensive Deterrent",
        "explanation": "Deters all forms of assistance to dangerous escaped prisoners."
      },
      {
        "implication": "Network Liability",
        "explanation": "Addresses the support networks that might aid escaped prisoners."
      }
    ],
    "significant_applications": [
      "Cases involving organized attempts to free high-security prisoners",
      "Harboring of escaped terrorists or insurgents",
      "Resistance to law enforcement during prisoner recapture operations"
    ],
    "constitutional_context": {
      "law_and_order": "Supports maintenance of law and order and security of the state."
    },
    "modern_debates": {
      "proportionality": "Debates about proportionality of punishment for different levels of assistance."
    },
    "related_sections": [
      {
        "section": "128",
        "title": "Public servant voluntarily allowing prisoner to escape"
      },
      {
        "section": "129",
        "title": "Public servant negligently suffering prisoner to escape"
      },
      {
        "section": "216",
        "title": "Harbouring offender"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 131",
    "short_title": "Abetting mutiny, or attempting to seduce a soldier, sailor or airman from his duty",
    "section_number": 131,
    "keywords": ["abetting mutiny", "military insubordination", "disaffection"],
    "description": "Punishes abetting mutiny or attempting to seduce armed forces personnel from their duty.",
    "text": "Whoever abets the committing of mutiny by an officer, soldier, sailor or airman, in the Army, Navy or Air Force of the Government of India or attempts to seduce any such officer, soldier, sailor or airman from his allegiance or his duty, shall be punished with imprisonment for life, or with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    "explanation": "This section protects the discipline and loyalty of armed forces by criminalizing attempts to incite mutiny or seduce personnel from duty.",
    "notes": [
      "Applies to all three services: Army, Navy, and Air Force.",
      "Covers both abetting mutiny and attempting to seduce from duty/allegiance.",
      "Severe punishment: life imprisonment or up to 10 years, plus fine.",
      "Essential for maintaining military discipline and national security."
    ],
    "purpose": {
      "primary": "Military Discipline",
      "description": "To maintain discipline, loyalty, and effectiveness of the armed forces."
    },
    "implications": [
      {
        "implication": "Military Integrity",
        "explanation": "Protects the chain of command and military discipline from external interference."
      },
      {
        "implication": "National Defense",
        "explanation": "Ensures armed forces remain loyal and effective for national defense."
      }
    ],
    "significant_applications": [
      "Cases involving external attempts to corrupt military personnel",
      "Espionage cases targeting armed forces",
      "Insurgent attempts to turn military personnel"
    ],
    "constitutional_context": {
      "defense_of_india": "Supports constitutional provisions for defense of the realm."
    },
    "modern_debates": {
      "military_justice": "Relationship between civilian criminal law and military justice systems."
    },
    "related_sections": [
      {
        "section": "132",
        "title": "Abetment of mutiny, if mutiny is committed"
      },
      {
        "section": "121",
        "title": "Waging war against the Government of India"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 132",
    "short_title": "Abetment of mutiny, if mutiny is committed",
    "section_number": 132,
     "keywords": ["abatement of mutiny", "when mutiny committed", "punishment"],
    "description": "Enhanced punishment when abetment of mutiny results in actual mutiny.",
    "text": "Whoever abets the committing of mutiny by an officer, soldier, sailor or airman, in the Army, Navy or Air Force of the Government of India, shall, if mutiny be committed in consequence of that abetment, be punished with death or imprisonment for life, or imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    "explanation": "This section provides enhanced punishment when the abetment of mutiny actually results in mutiny being committed.",
    "notes": [
      "Enhanced version of Section 131 when mutiny actually occurs.",
      "Includes death penalty as possible punishment.",
      "Causation required: mutiny must be committed as consequence of abetment.",
      "Reflects the serious consequences of successful mutiny."
    ],
    "purpose": {
      "primary": "Maximum Deterrent",
      "description": "To provide the strongest possible deterrent against successful incitement of military mutiny."
    },
    "implications": [
      {
        "implication": "Result-based Punishment",
        "explanation": "Punishment escalates based on the actual consequences of the criminal act."
      },
      {
        "implication": "Capital Punishment",
        "explanation": "Includes death penalty for the most serious threats to military discipline."
      }
    ],
    "significant_applications": [
      "Historical cases during independence movement",
      "Rare modern applications in cases of serious military subversion"
    ],
    "constitutional_context": {
      "military_security": "Recognizes the fundamental importance of military loyalty to state security."
    },
    "modern_debates": {
      "capital_punishment": "Debates about use of death penalty for military-related offences."
    },
    "related_sections": [
      {
        "section": "131",
        "title": "Abetting mutiny or attempting to seduce from duty"
      },
      {
        "section": "133",
        "title": "Abetment of assault by soldier, sailor or airman on his superior officer"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 133",
    "short_title": "Abetment of assault by soldier, sailor or airman on his superior officer, when in execution of his office",
    "section_number": 133,
      "keywords": ["abettor of mutiny", "negligent prevention"],
    "description": "Punishes abetment of assault by military personnel on their superior officers.",
    "text": "Whoever abets an assault by an officer, soldier, sailor or airman, in the Army, Navy or Air Force of the Government of India, on any superior officer being in the execution of his office, shall be punished with imprisonment of either description for a term which may extend to three years, and shall also be liable to fine.",
    "explanation": "This section addresses the abetment of assaults on superior officers by military personnel while the superior is performing official duties.",
    "notes": [
      "Applies to assault on superior officers during execution of office.",
      "Maximum punishment is 3 years imprisonment plus fine.",
      "Lesser punishment than mutiny but still significant for military discipline.",
      "Requires that superior officer be in execution of office at time of assault."
    ],
    "purpose": {
      "primary": "Command Structure Protection",
      "description": "To protect the military command structure and hierarchy from violent disruption."
    },
    "implications": [
      {
        "implication": "Hierarchy Maintenance",
        "explanation": "Protects the essential military hierarchy from violent challenges."
      },
      {
        "implication": "Officer Safety",
        "explanation": "Ensures officers can perform duties without fear of violence from subordinates."
      }
    ],
    "significant_applications": [
      "Cases involving incitement of military personnel against officers",
      "Situations where external parties encourage insubordination",
      "Attempts to disrupt military command during operations"
    ],
    "constitutional_context": {
      "military_organization": "Supports the organized structure essential for effective military operations."
    },
    "modern_debates": {
      "military_rights": "Balancing military discipline with individual rights of military personnel."
    },
    "related_sections": [
      {
        "section": "131",
        "title": "Abetting mutiny or attempting to seduce from duty"
      },
      {
        "section": "353",
        "title": "Assault or criminal force to deter public servant from duty"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 134",
    "short_title": "Abetment of such assault, if the assault committed",
    "section_number": 134,
    "keywords": ["abettor", "offense committed", "punishment same as principal"],
    "description": "Enhanced punishment when abetment of assault on superior officer results in actual assault.",
    "text": "Whoever abets an assault by an officer, soldier, sailor or airman, in the Army, Navy or Air Force of the Government of India, on any superior officer being in the execution of his office, shall, if such assault be committed, be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    "explanation": "This section provides enhanced punishment when the abetment of assault on a superior officer actually results in the assault being committed.",
    "notes": [
      "Enhanced version of Section 133 when assault actually occurs.",
      "Maximum punishment increased to 7 years imprisonment plus fine.",
      "Requires actual commission of assault as consequence of abetment.",
      "Follows the pattern of result-based enhanced punishment."
    ],
    "purpose": {
      "primary": "Consequential Deterrent",
      "description": "To provide stronger punishment when abetment results in actual harm to military discipline."
    },
    "implications": [
      {
        "implication": "Successful Incitement",
        "explanation": "Recognizes the greater harm when incitement actually succeeds."
      },
      {
        "implication": "Command Protection",
        "explanation": "Provides stronger protection for military commanders who are actually attacked."
      }
    ],
    "significant_applications": [
      "Cases where external agitation leads to actual violence against officers",
      "Situations involving successful disruption of military operations through violence"
    ],
    "constitutional_context": {
      "effective_governance": "Supports effective military governance and command structure."
    },
    "modern_debates": {
      "proportionality": "Ensuring proportionate punishment for different levels of military offences."
    },
    "related_sections": [
      {
        "section": "133",
        "title": "Abetment of assault on superior officer"
      },
      {
        "section": "132",
        "title": "Abetment of mutiny, if mutiny is committed"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 135",
    "short_title": "Abetment of desertion of soldier, sailor or airman",
    "section_number": 135,
    "keywords": ["abettor of desertion", "military desertion"],
    "description": "Punishes abetment of desertion by armed forces personnel.",
    "text": "Whoever abets the desertion of any officer, soldier, sailor or airman, in the Army, Navy or Air Force of the Government of India, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    "explanation": "This section criminalizes the abetment of desertion by military personnel from their service.",
    "notes": [
      "Applies to all military personnel: officers, soldiers, sailors, and airmen.",
      "Maximum punishment is 2 years imprisonment or fine or both.",
      "Lesser punishment compared to mutiny but still significant for military effectiveness.",
      "Targets external influence encouraging desertion."
    ],
    "purpose": {
      "primary": "Military Retention",
      "description": "To prevent external influences from encouraging military personnel to desert their service."
    },
    "implications": [
      {
        "implication": "Service Continuity",
        "explanation": "Protects military service continuity by preventing external inducement to desert."
      },
      {
        "implication": "Operational Readiness",
        "explanation": "Maintains military operational readiness by deterring desertion."
      }
    ],
    "significant_applications": [
      "Cases involving enemy agents encouraging desertion",
      "Situations where external parties offer inducements to military personnel to abandon service",
      "Wartime scenarios involving attempts to weaken military forces"
    ],
    "constitutional_context": {
      "national_service": "Supports the concept of dedicated national service and military commitment."
    },
    "modern_debates": {
      "voluntary_vs_mandatory": "Modern context of voluntary military service vs. historical conscription issues."
    },
    "related_sections": [
      {
        "section": "131",
        "title": "Abetting mutiny or attempting to seduce from duty"
      },
      {
        "section": "69",
        "title": "Voluntarily causing grievous hurt to deter public servant from duty"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 136",
    "short_title": "Abetment of desertion, if desertion committed",
    "section_number": 136,
     "keywords": ["harboring deserter", "military offense"],
    "description": "Enhanced punishment when abetment of desertion results in actual desertion.",
    "text": "Whoever abets the desertion of any officer, soldier, sailor or airman, in the Army, Navy or Air Force of the Government of India, shall, if the desertion be committed in consequence of that abetment, be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    "explanation": "This section provides enhanced punishment when the abetment of desertion actually results in military personnel deserting their service.",
    "notes": [
      "Enhanced version of Section 135 when desertion actually occurs.",
      "Maximum punishment increased to 3 years imprisonment or fine or both.",
      "Requires actual desertion as consequence of the abetment.",
      "Follows the established pattern of result-based enhanced punishment."
    ],
    "purpose": {
      "primary": "Military Strength Protection",
      "description": "To provide stronger deterrent when abetment successfully reduces military strength through desertion."
    },
    "implications": [
      {
        "implication": "Successful Corruption",
        "explanation": "Recognizes greater harm when external influence successfully causes desertion."
      },
      {
        "implication": "Force Depletion",
        "explanation": "Addresses the actual loss of military personnel due to external inducement."
      }
    ],
    "significant_applications": [
      "Cases where enemy agents successfully induce military personnel to desert",
      "Situations involving financial or other inducements leading to actual desertion",
      "Wartime scenarios where desertion weakens military operations"
    ],
    "constitutional_context": {
      "defense_capability": "Protects the nation's defense capability by preventing successful inducement of desertion."
    },
    "modern_debates": {
      "rehabilitation_vs_punishment": "Debates about treating deserters and their abettors in modern military context."
    },
    "related_sections": [
      {
        "section": "135",
        "title": "Abetment of desertion of military personnel"
      },
      {
        "section": "132",
        "title": "Abetment of mutiny, if mutiny is committed"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 137",
    "short_title": "Deserter concealed on board merchant vessel through negligence of master",
    "section_number": 137,
    "keywords": ["desertion concealment", "military", "punishable knowledge"],
    "description": "Punishes masters of merchant vessels who negligently allow deserters to be concealed on board.",
    "text": "The master or person in charge of a merchant vessel, on board of which any deserter from the Army, Navy or Air Force of the Government of India is concealed, shall, though ignorant of such concealment, be liable to a penalty not exceeding five hundred rupees, if he might have known of such concealment but for some neglect of his duty as such master or person in charge, or but for some want of discipline on board of the vessel.",
    "explanation": "This section addresses the negligent concealment of military deserters on merchant vessels, even when the master is unaware.",
    "notes": [
      "Applies to masters or persons in charge of merchant vessels.",
      "Penalty imposed even if master is ignorant of concealment.",
      "Requires that concealment could have been discovered but for negligence or lack of discipline.",
      "Penalty up to Rs. 500 (reflecting historical monetary values)."
    ],
    "purpose": {
      "primary": "Maritime Vigilance",
      "description": "To ensure merchant vessel operators maintain proper vigilance to prevent their vessels being used by deserters."
    },
    "implications": [
      {
        "implication": "Due Diligence Standard",
        "explanation": "Establishes a standard of care for vessel operators regarding passengers and crew."
      },
      {
        "implication": "Prevention of Escape Routes",
        "explanation": "Closes potential escape routes for deserters through merchant shipping."
      }
    ],
    "significant_applications": [
      "Historical cases during colonial period involving desertion via sea routes",
      "Modern applications in context of border security and military discipline"
    ],
    "constitutional_context": {
      "maritime_regulation": "Supports regulation of maritime activities for national security purposes."
    },
    "modern_debates": {
      "commercial_vs_security": "Balancing commercial shipping interests with security requirements."
    },
    "related_sections": [
      {
        "section": "135",
        "title": "Abetment of desertion"
      },
      {
        "section": "136",
        "title": "Abetment of desertion, if committed"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 138",
    "short_title": "Deserter concealed on board merchant vessel through negligence of master",
    "section_number": 138,
    "keywords": ["deserter", "false representation", "enlistment", "military fraud"],
    "description": "Provides for search and seizure powers regarding deserters on merchant vessels.",
    "text": "The master or person in charge of a merchant vessel shall, before the vessel quits any port in India, sign an agreement stating that no deserter from the Army, Navy or Air Force of the Government of India is concealed on board; and if any such deserter is afterwards found on board, the master or person in charge shall be liable to a penalty not exceeding three thousand rupees.",
    "explanation": "This section requires vessel masters to certify absence of deserters before departure and provides penalties for false certification.",
    "notes": [
      "Requires signed agreement before vessel departure from Indian ports.",
      "Master must state no deserters are concealed on board.",
      "Higher penalty of up to Rs. 3,000 if deserter found after certification.",
      "Creates proactive verification system for vessel departures."
    ],
    "purpose": {
      "primary": "Port Control Mechanism",
      "description": "To establish systematic verification and control of vessel departures to prevent deserter escape."
    },
    "implications": [
      {
        "implication": "Certification Liability",
        "explanation": "Makes vessel masters legally liable for accuracy of their certifications."
      },
      {
        "implication": "Port Security",
        "explanation": "Strengthens port security measures against military desertion."
      }
    ],
    "significant_applications": [
      "Port authority enforcement during vessel clearance procedures",
      "Cases involving discovery of deserters after vessel departure",
      "Maritime security operations related to military personnel"
    ],
    "constitutional_context": {
      "regulatory_power": "Exercises state regulatory power over maritime commerce for security purposes."
    },
    "modern_debates": {
      "bureaucratic_burden": "Balancing security requirements with efficient maritime commerce."
    },
    "related_sections": [
      {
        "section": "137",
        "title": "Deserter concealed through negligence"
      },
      {
        "section": "139",
        "title": "Provisions relating to bail and trial"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 139",
    "short_title": "Persons subject to certain Acts",
    "section_number": 139,
     "keywords": ["forfeiture", "arms license", "convicted deserter"],
    "description": "Clarifies application of IPC to persons subject to military law.",
    "text": "No person subject to the Army Act, the Navy Act, or the Air Force Act, shall be subject to punishment under this Code for any of the offences defined in sections 131, 132, 133, 134, 135 and 136.",
    "explanation": "This section provides that military personnel subject to service acts are not punishable under IPC for the military-related offences defined in sections 131-136.",
    "notes": [
      "Applies to persons subject to Army Act, Navy Act, or Air Force Act.",
      "Excludes IPC punishment for offences under sections 131-136.",
      "Prevents double jeopardy between military and civilian law.",
      "Establishes jurisdictional clarity between military and civilian courts."
    ],
    "purpose": {
      "primary": "Jurisdictional Clarity",
      "description": "To prevent conflict between military justice system and civilian criminal law."
    },
    "implications": [
      {
        "implication": "Military Jurisdiction",
        "explanation": "Preserves exclusive military jurisdiction over service personnel for service-related offences."
      },
      {
        "implication": "Legal Certainty",
        "explanation": "Provides clarity about which legal system applies to military personnel."
      }
    ],
    "significant_applications": [
      "Cases involving jurisdictional disputes between military and civilian courts",
      "Situations where military personnel are charged under both systems",
      "Legal precedents establishing boundaries of military vs. civilian law"
    ],
    "constitutional_context": {
      "separation_of_jurisdiction": "Maintains distinct military and civilian justice systems as envisioned in constitutional framework."
    },
    "modern_debates": {
      "military_vs_civilian_justice": "Ongoing debates about scope and fairness of military justice vs. civilian courts."
    },
    "related_sections": [
      {
        "section": "131",
        "title": "Abetting mutiny or seducing from duty"
      },
      {
        "section": "132",
        "title": "Abetment of mutiny, if committed"
      },
      {
        "section": "133",
        "title": "Abetment of assault on superior officer"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 140",
    "short_title": "Wearing garb or carrying token used by soldier, sailor or airman",
    "section_number": 140,
    "keywords": ["wearing military garb", "false representation", "unauthorized"],
    "description": "Punishes unauthorized wearing of military uniform or carrying military tokens.",
    "text": "Whoever, not being a soldier, sailor or airman in the Military, Naval or Air service of the Government of India, wears any garb or carries any token resembling any garb or token used by such a soldier, sailor or airman with the intention of inducing the belief that he is such a soldier, sailor or airman, shall be punished with imprisonment of either description for a term which may extend to three months, or with fine which may extend to five hundred rupees, or with both.",
    "explanation": "This section criminalizes impersonation of military personnel through unauthorized wearing of military uniform or insignia.",
    "notes": [
      "Applies to non-military personnel only.",
      "Covers garb (uniform) and tokens (insignia, badges, etc.).",
      "Requires intention to induce belief of military status.",
      "Punishment: up to 3 months imprisonment or Rs. 500 fine or both."
    ],
    "purpose": {
      "primary": "Military Identity Protection",
      "description": "To protect the integrity and respect of military uniform and prevent fraudulent impersonation."
    },
    "implications": [
      {
        "implication": "Uniform Sanctity",
        "explanation": "Maintains the special status and respect accorded to military uniforms."
      },
      {
        "implication": "Fraud Prevention",
        "explanation": "Prevents fraudulent use of military identity for personal gain or deception."
      }
    ],
    "significant_applications": [
      "Cases involving civilians wearing military uniform for fraudulent purposes",
      "Situations where fake military personnel seek undue benefits or respect",
      "Theater and film industry exemptions (when not intended to deceive)",
      "Cases involving sale of military uniforms to unauthorized persons"
    ],
    "constitutional_context": {
      "military_honor": "Protects the honor and dignity associated with military service."
    },
    "modern_debates": {
      "enforcement_scope": "Debates about enforcement in context of fancy dress, theater, and legitimate collecting.",
      "penalty_adequacy": "Whether current penalties are adequate deterrent for modern fraudulent activities."
    },
    "related_sections": [
      {
        "section": "171",
        "title": "Wearing garb or carrying token used by public servant"
      },
      {
        "section": "419",
        "title": "Punishment for cheating by personation"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 141",
    "short_title": "Unlawful assembly",
    "section_number": 141,
    "keywords": ["unlawful assembly", "five or more", "common object"],
    "description": "Defines unlawful assembly as a group of five or more persons with common object to commit specified illegal acts.",
    "text": "An assembly of five or more persons is designated an 'unlawful assembly', if the common object of the persons composing that assembly is— First.—To overawe by criminal force, or show of criminal force, the Central Government or any State Government, or the Legislature of any State, or any public servant in the exercise of the lawful power of such public servant; or Secondly.—To resist the execution of any law, or of any legal process; or Thirdly.—To commit any mischief or criminal trespass, or other offence; or Fourthly.—By means of criminal force, or show of criminal force, to any person, to take or obtain possession of any property, or to deprive any person of the enjoyment of a right of way, or of the use of water or other incorporeal right of which he is in possession or enjoyment, or to enforce any right or supposed right; or Fifthly.—By means of criminal force, or show of criminal force, to compel any person to do what he is not legally bound to do, or to omit to do what he is legally entitled to do.",
    "explanation": "This section provides the foundational definition of unlawful assembly, establishing the threshold of five persons and listing five specific illegal common objects.",
    "notes": [
      "Minimum of five persons required for unlawful assembly.",
      "Common object is essential - all members must share the same illegal purpose.",
      "Five specific categories of illegal common objects listed.",
      "Forms the basis for other assembly-related offences in subsequent sections.",
      "Does not require actual commission of intended acts - intent is sufficient."
    ],
    "purpose": {
      "primary": "Public Order Maintenance",
      "description": "To prevent and control group activities that threaten public order, government authority, and individual rights."
    },
    "implications": [
      {
        "implication": "Preventive Law",
        "explanation": "Allows intervention before actual violence or illegal acts occur."
      },
      {
        "implication": "Group Liability",
        "explanation": "Establishes collective responsibility based on shared illegal intent."
      },
      {
        "implication": "State Protection",
        "explanation": "Protects governmental institutions and public servants from intimidation."
      }
    ],
    "significant_applications": [
      "Political demonstrations that turn violent or threatening",
      "Labor strikes involving illegal activities",
      "Communal gatherings with potential for violence",
      "Land disputes involving forceful occupation attempts",
      "Protests against law enforcement or legal processes"
    ],
    "constitutional_context": {
      "fundamental_rights": "Balances right to peaceful assembly (Article 19) with reasonable restrictions for public order.",
      "law_and_order": "Supports state's duty to maintain law and order under Article 355."
    },
    "modern_debates": {
      "protest_rights": "Tension between legitimate protest rights and unlawful assembly provisions.",
      "police_powers": "Debates about potential misuse of unlawful assembly charges against legitimate gatherings."
    },
    "related_sections": [
      {
        "section": "142",
        "title": "Being member of unlawful assembly"
      },
      {
        "section": "143",
        "title": "Punishment for unlawful assembly"
      },
      {
        "section": "144",
        "title": "Joining unlawful assembly armed with deadly weapon"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 142",
    "short_title": "Being member of unlawful assembly",
    "section_number": 142,
    "keywords": ["member of unlawful assembly", "joining with intent"],
    "description": "Defines membership in unlawful assembly and associated criminal liability.",
    "text": "Whoever, being aware of facts which render any assembly an unlawful assembly, intentionally joins that assembly, or continues in it, is said to be a member of an unlawful assembly.",
    "explanation": "This section establishes the mental element required for membership in an unlawful assembly - awareness of facts making it unlawful and intentional participation.",
    "notes": [
      "Requires awareness of facts that make assembly unlawful.",
      "Intentional joining or continuing in assembly is necessary.",
      "Covers both initial joining and continued participation.",
      "Mental element (mens rea) is crucial - mere presence is insufficient.",
      "Foundation for punishment under subsequent sections."
    ],
    "purpose": {
      "primary": "Individual Accountability",
      "description": "To establish individual criminal responsibility within group activities based on knowledge and intent."
    },
    "implications": [
      {
        "implication": "Knowledge Requirement",
        "explanation": "Protects innocent participants who are unaware of illegal purpose."
      },
      {
        "implication": "Voluntary Participation",
        "explanation": "Requires intentional decision to join or remain in unlawful assembly."
      },
      {
        "implication": "Opportunity to Withdraw",
        "explanation": "Allows individuals to avoid liability by leaving when assembly becomes unlawful."
      }
    ],
    "significant_applications": [
      "Distinguishing between innocent bystanders and active participants",
      "Cases involving gradual escalation of peaceful assembly into unlawful assembly",
      "Situations where individuals claim ignorance of assembly's illegal purpose",
      "Legal defenses based on lack of knowledge or involuntary presence"
    ],
    "constitutional_context": {
      "due_process": "Ensures individual culpability is established before punishment.",
      "fundamental_rights": "Protects right to peaceful assembly for those with lawful intent."
    },
    "modern_debates": {
      "burden_of_proof": "Debates about proving individual knowledge and intent in group situations.",
      "social_media_participation": "Modern questions about online participation in unlawful assemblies."
    },
    "related_sections": [
      {
        "section": "141",
        "title": "Unlawful assembly definition"
      },
      {
        "section": "143",
        "title": "Punishment for unlawful assembly"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 143",
    "short_title": "Punishment for unlawful assembly",
    "section_number": 143,
    "keywords": ["punishment", "unlawful assembly"],
    "description": "Prescribes punishment for being a member of an unlawful assembly.",
    "text": "Whoever is a member of an unlawful assembly, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine, or with both.",
    "explanation": "This section provides the basic punishment for membership in an unlawful assembly, serving as the foundation penalty before any actual violence occurs.",
    "notes": [
      "Basic punishment for unlawful assembly membership.",
      "Maximum 6 months imprisonment or fine or both.",
      "Applies even if no actual violence or illegal act is committed.",
      "Preventive in nature - punishes the potential for harm.",
      "Foundation penalty that can be enhanced for aggravated circumstances."
    ],
    "purpose": {
      "primary": "Deterrent Effect",
      "description": "To deter formation of groups with illegal intentions before they can cause actual harm."
    },
    "implications": [
      {
        "implication": "Preventive Punishment",
        "explanation": "Punishes dangerous potential rather than requiring actual harm."
      },
      {
        "implication": "Graduated Penalties",
        "explanation": "Provides base penalty that escalates with more serious aggravating circumstances."
      },
      {
        "implication": "Public Order Priority",
        "explanation": "Prioritizes public order over individual freedom of assembly when assembly has illegal purpose."
      }
    ],
    "significant_applications": [
      "Peaceful dispersal of potentially dangerous gatherings",
      "Early intervention in communal tension situations",
      "Prevention of escalation in labor disputes and political demonstrations",
      "Cases where assembly disperses before committing intended illegal acts"
    ],
    "constitutional_context": {
      "reasonable_restrictions": "Implements reasonable restrictions on freedom of assembly under Article 19(3).",
      "public_order": "Supports state's constitutional duty to maintain public order."
    },
    "modern_debates": {
      "proportionality": "Debates about whether punishment is proportionate to mere membership without actual wrongdoing.",
      "preventive_detention": "Relationship with preventive detention laws and powers."
    },
    "related_sections": [
      {
        "section": "141",
        "title": "Unlawful assembly definition"
      },
      {
        "section": "144",
        "title": "Joining unlawful assembly armed with deadly weapon"
      },
      {
        "section": "145",
        "title": "Joining or continuing in unlawful assembly, knowing it has been commanded to disperse"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 144",
    "short_title": "Joining unlawful assembly armed with deadly weapon",
    "section_number": 144,
    "keywords": ["joining armed assembly", "deadly weapon"],
    "description": "Enhanced punishment for joining unlawful assembly while carrying deadly weapons.",
    "text": "Whoever, being armed with any deadly weapon, or with anything which, used as a weapon of offence, is likely to cause death, is a member of an unlawful assembly, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    "explanation": "This section provides enhanced punishment for unlawful assembly membership when the individual is armed with deadly weapons, recognizing the increased danger posed.",
    "notes": [
      "Enhanced punishment for armed membership in unlawful assembly.",
      "Covers deadly weapons and objects likely to cause death when used as weapons.",
      "Maximum punishment increased to 2 years imprisonment or fine or both.",
      "Recognizes heightened danger posed by armed participants.",
      "Individual must be personally armed - not sufficient that others in assembly are armed."
    ],
    "purpose": {
      "primary": "Escalated Deterrent",
      "description": "To provide stronger deterrent against armed participation in unlawful assemblies due to increased potential for violence."
    },
    "implications": [
      {
        "implication": "Weapon-based Enhancement",
        "explanation": "Recognizes that weapons significantly increase the potential for serious harm."
      },
      {
        "implication": "Individual Responsibility",
        "explanation": "Holds individuals accountable for their personal decision to bring weapons."
      },
      {
        "implication": "Violence Prevention",
        "explanation": "Aims to prevent escalation from unlawful assembly to actual violence."
      }
    ],
    "significant_applications": [
      "Communal riots where participants carry weapons",
      "Political demonstrations involving armed groups",
      "Labor disputes where workers carry tools as weapons",
      "Cases involving traditional weapons, firearms, or improvised weapons",
      "Situations where everyday objects are carried as potential weapons"
    ],
    "constitutional_context": {
      "public_safety": "Prioritizes public safety when assembly involves weapons.",
      "proportionate_response": "Provides proportionate legal response to increased threat level."
    },
    "modern_debates": {
      "weapon_definition": "Debates about what constitutes 'deadly weapon' in modern context.",
      "self_defense_claims": "Balancing legitimate self-defense needs with public order concerns."
    },
    "related_sections": [
      {
        "section": "143",
        "title": "Punishment for unlawful assembly"
      },
      {
        "section": "145",
        "title": "Joining unlawful assembly after command to disperse"
      },
      {
        "section": "27",
        "title": "Use of arms by person committing or preparing to commit an offence"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 145",
    "short_title": "Joining or continuing in unlawful assembly, knowing it has been commanded to disperse",
    "section_number": 145,
    "keywords": ["joining assembly", "order to disperse", "resistance"],
    "description": "Enhanced punishment for remaining in unlawful assembly after official command to disperse.",
    "text": "Whoever joins or continues in an unlawful assembly, knowing that such unlawful assembly has been commanded in the manner prescribed by law to disperse, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    "explanation": "This section provides enhanced punishment for defying lawful authority by remaining in or joining an unlawful assembly after it has been officially ordered to disperse.",
    "notes": [
      "Enhanced punishment for defying dispersal orders.",
      "Applies to both joining after command and continuing despite command.",
      "Requires knowledge that dispersal command has been given.",
      "Maximum punishment increased to 2 years imprisonment or fine or both.",
      "Command must be given 'in manner prescribed by law' - follows proper legal procedure."
    ],
    "purpose": {
      "primary": "Authority Enforcement",
      "description": "To ensure compliance with lawful orders from authorities and prevent defiance of legal commands to disperse."
    },
    "implications": [
      {
        "implication": "Authority Respect",
        "explanation": "Enforces respect for lawful authority and legal process."
      },
      {
        "implication": "Escalation Prevention",
        "explanation": "Provides authorities with effective tool to prevent escalation of unlawful assemblies."
      },
      {
        "implication": "Willful Defiance",
        "explanation": "Punishes deliberate defiance of lawful authority more severely."
      }
    ],
    "significant_applications": [
      "Situations where police issue dispersal orders under Section 144 CrPC",
      "Cases involving violation of prohibitory orders",
      "Protests that continue after lawful dispersal commands",
      "Riot situations where participants ignore official orders to disperse",
      "Emergency situations where assemblies threaten public order"
    ],
    "constitutional_context": {
      "rule_of_law": "Supports rule of law by ensuring compliance with lawful authority.",
      "emergency_powers": "Complements emergency powers and preventive measures under various laws."
    },
    "modern_debates": {
      "protest_rights": "Balancing legitimate protest rights with authority to maintain order.",
      "proportionate_force": "Debates about appropriate response when dispersal orders are ignored."
    },
    "related_sections": [
      {
        "section": "143",
        "title": "Punishment for unlawful assembly"
      },
      {
        "section": "144",
        "title": "Joining unlawful assembly armed with deadly weapon"
      },
      {
        "section": "188",
        "title": "Disobedience to order duly promulgated by public servant"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 146",
    "short_title": "Rioting",
    "section_number": 146,
    "keywords": ["rioting", "force or violence", "unlawful assembly"],
    "description": "Defines rioting as the use of force or violence by an unlawful assembly or its members.",
    "text": "Whenever force or violence is used by an unlawful assembly, or by any member thereof, in prosecution of the common object of such assembly, every member of such assembly is guilty of the offence of rioting.",
    "explanation": "This section escalates unlawful assembly to rioting when force or violence is actually used in pursuit of the assembly's common illegal object.",
    "notes": [
      "Rioting occurs when unlawful assembly uses force or violence.",
      "Force/violence must be used in prosecution of common object.",
      "All members guilty of rioting, not just those who used force.",
      "Represents escalation from potential harm (unlawful assembly) to actual harm (rioting).",
      "Collective liability - entire assembly becomes responsible for violence by any member."
    ],
    "purpose": {
      "primary": "Violence Control",
      "description": "To address the transition from potentially dangerous assembly to actual violence and hold all participants accountable."
    },
    "implications": [
      {
        "implication": "Collective Responsibility",
        "explanation": "All assembly members bear responsibility for violence committed by any member in furtherance of common object."
      },
      {
        "implication": "Escalation Recognition",
        "explanation": "Recognizes the serious escalation when assembly moves from intent to actual violence."
      },
      {
        "implication": "Deterrent Effect",
        "explanation": "Deters participation in assemblies with violent potential by imposing collective liability."
      }
    ],
    "significant_applications": [
      "Communal riots where violence erupts during gatherings",
      "Political demonstrations that turn violent",
      "Labor strikes involving violence against property or persons",
      "Land disputes where groups use force to occupy or evict",
      "Student protests that escalate to violence against authority or property"
    ],
    "constitutional_context": {
      "public_order": "Addresses constitutional imperative to maintain public order and prevent violence.",
      "collective_responsibility": "Balances individual rights with collective accountability for group violence."
    },
    "modern_debates": {
      "individual_vs_collective": "Debates about fairness of holding peaceful participants liable for others' violence.",
      "police_response": "Questions about appropriate police response to prevent escalation from assembly to riot."
    },
    "related_sections": [
      {
        "section": "141",
        "title": "Unlawful assembly"
      },
      {
        "section": "147",
        "title": "Punishment for rioting"
      },
      {
        "section": "148",
        "title": "Rioting, armed with deadly weapon"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 147",
    "short_title": "Punishment for rioting",
    "section_number": 147,
    "keywords": ["punishment", "rioting"],
    "description": "Prescribes punishment for the offense of rioting.",
    "text": "Whoever is guilty of rioting, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    "explanation": "This section provides the basic punishment for rioting, significantly enhanced from unlawful assembly due to actual use of violence.",
    "notes": [
      "Maximum punishment is 2 years imprisonment or fine or both.",
      "Significantly higher than unlawful assembly (6 months under Section 143).",
      "Reflects the serious escalation from potential to actual violence.",
      "Base punishment that can be further enhanced for aggravated circumstances.",
      "Applies to all riot participants regardless of individual level of violence."
    ],
    "purpose": {
      "primary": "Violence Deterrent",
      "description": "To provide substantial deterrent against participating in violent assemblies and to punish actual breach of peace."
    },
    "implications": [
      {
        "implication": "Escalated Punishment",
        "explanation": "Substantially higher punishment reflects transition from potential to actual harm."
      },
      {
        "implication": "Peace Maintenance",
        "explanation": "Serves as primary tool for maintaining public peace and preventing mob violence."
      },
      {
        "implication": "Equal Liability",
        "explanation": "All riot participants face same base punishment regardless of individual contribution to violence."
      }
    ],
    "significant_applications": [
      "Communal violence cases involving multiple participants",
      "Political riots during elections or protests",
      "Economic riots related to unemployment, price rises, or policy protests",
      "Campus violence involving student groups",
      "Sectarian violence involving religious or caste groups"
    ],
    "constitutional_context": {
      "fundamental_duties": "Supports fundamental duty to maintain harmony and renounce violence (Article 51A).",
      "state_responsibility": "Enables state to fulfill constitutional responsibility for maintaining law and order."
    },
    "modern_debates": {
      "sentencing_guidelines": "Debates about consistency in sentencing for riot cases across different contexts.",
      "rehabilitation_vs_punishment": "Questions about whether punishment effectively addresses root causes of collective violence."
    },
    "related_sections": [
      {
        "section": "146",
        "title": "Rioting definition"
      },
      {
        "section": "148",
        "title": "Rioting, armed with deadly weapon"
      },
      {
        "section": "149",
        "title": "Every member of unlawful assembly guilty of offence committed in prosecution of common object"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 148",
    "short_title": "Rioting, armed with deadly weapon",
    "section_number": 148,
    "keywords": ["rioting", "armed with weapon", "aggravated form"],
    "description": "Enhanced punishment for rioting while armed with deadly weapons.",
    "text": "Whoever is guilty of rioting, being armed with a deadly weapon or with anything which, used as a weapon of offence, is likely to cause death, shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    "explanation": "This section provides enhanced punishment for rioting when the participant is personally armed with deadly weapons, recognizing the increased danger posed.",
    "notes": [
      "Enhanced punishment for armed participation in rioting.",
      "Maximum punishment increased to 3 years imprisonment or fine or both.",
      "Covers deadly weapons and objects likely to cause death when used as weapons.",
      "Individual must be personally armed - not sufficient that others in riot are armed.",
      "Reflects increased culpability due to enhanced capacity for causing serious harm."
    ],
    "purpose": {
      "primary": "Armed Violence Deterrent",
      "description": "To provide stronger deterrent against bringing weapons to riots and to address the escalated danger of armed participation."
    },
    "implications": [
      {
        "implication": "Weapon Enhancement",
        "explanation": "Weapons significantly increase potential for serious injury or death in riot situations."
      },
      {
        "implication": "Personal Accountability",
        "explanation": "Individual choice to bring weapons results in personal enhanced liability."
      },
      {
        "implication": "Escalation Prevention",
        "explanation": "Aims to prevent riots from escalating to deadly violence through armed participation."
      }
    ],
    "significant_applications": [
      "Communal riots involving swords, knives, or firearms",
      "Political violence where participants carry weapons",
      "Rural conflicts using traditional weapons like lathis, axes, or farming tools",
      "Urban riots involving improvised weapons or household items used as weapons",
      "Caste violence involving armed groups"
    ],
    "constitutional_context": {
      "right_to_life": "Protects constitutional right to life by deterring armed violence in group situations.",
      "public_safety": "Prioritizes public safety when riots involve weapons."
    },
    "modern_debates": {
      "weapon_definitions": "Modern debates about what constitutes deadly weapons, including vehicles, chemicals, or cyber weapons.",
      "premeditation_evidence": "Whether carrying weapons evidences premeditation for violence."
    },
    "related_sections": [
      {
        "section": "147",
        "title": "Punishment for rioting"
      },
      {
        "section": "144",
        "title": "Joining unlawful assembly armed with deadly weapon"
      },
      {
        "section": "27",
        "title": "Use of arms by person committing or preparing to commit an offence"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 149",
    "short_title": "Every member of unlawful assembly guilty of offence committed in prosecution of common object",
    "section_number": 149,
     "keywords": ["offense by assembly", "common object", "shared liability"],
    "description": "Establishes vicarious liability for all assembly members when any member commits an offense in furtherance of common object.",
    "text": "If an offence is committed by any member of an unlawful assembly in prosecution of the common object of that assembly, or such as the members of that assembly knew to be likely to be committed in prosecution of that object, every person who, at the time of the committing of that offence, is a member of the same assembly, is guilty of that offence.",
    "explanation": "This crucial section establishes the principle of constructive liability, making all assembly members liable for offenses committed by any member in pursuit of the common object.",
    "notes": [
      "Creates vicarious liability for all assembly members.",
      "Offense must be committed in prosecution of common object OR be known to be likely.",
      "All members present at time of offense commission are liable.",
      "Does not require individual participation in the specific offense.",
      "Most important section for establishing collective criminal responsibility."
    ],
    "purpose": {
      "primary": "Constructive Liability",
      "description": "To hold all participants in unlawful assemblies accountable for foreseeable consequences of their collective action."
    },
    "implications": [
      {
        "implication": "Collective Accountability",
        "explanation": "Makes group participation in unlawful activities extremely risky as each member liable for all consequences."
      },
      {
        "implication": "Foreseeability Standard",
        "explanation": "Liability extends to offenses that members knew were likely, not just intended ones."
      },
      {
        "implication": "Deterrent Effect",
        "explanation": "Powerful deterrent against joining assemblies with illegal purposes due to unlimited liability."
      }
    ],
    "significant_applications": [
      "Murder cases where one riot participant kills but all are charged with murder",
      "Property destruction where all assembly members liable for damage caused by any member",
      "Assault cases in group violence situations",
      "Cases involving escalation from minor to serious offenses during riots",
      "Terrorist activities involving group participation"
    ],
    "constitutional_context": {
      "due_process": "Balances collective accountability with individual due process rights.",
      "criminal_justice": "Fundamental principle in criminal justice for dealing with group crimes."
    },
    "modern_debates": {
      "fairness_doctrine": "Ongoing debates about fairness of holding individuals liable for others' actions.",
      "burden_of_proof": "Questions about proving individual knowledge of likely offenses.",
      "proportionality": "Whether punishment is proportionate for passive participants in violent groups."
    },
    "related_sections": [
      {
        "section": "141",
        "title": "Unlawful assembly"
      },
      {
        "section": "146",
        "title": "Rioting"
      },
      {
        "section": "34",
        "title": "Acts done by several persons in furtherance of common intention"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 150",
    "short_title": "Hiring, or conniving at hiring, of persons to join unlawful assembly",
    "section_number": 150,
     "keywords": ["abetting riot", "unlawful assembly", "instigation"],
    "description": "Punishes hiring or facilitating hiring of persons to participate in unlawful assemblies.",
    "text": "Whoever hires or engages, or employs, or promotes, or connives at the hiring, engagement or employment of any person to join or become a member of any unlawful assembly, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine, or with both; and whoever, being so hired, engaged or employed, joins or becomes a member of such unlawful assembly, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine, or with both.",
    "explanation": "This section addresses the organized recruitment of participants for unlawful assemblies, targeting both those who hire and those who accept hiring.",
    "notes": [
      "Punishes both hirers and hired persons equally (6 months imprisonment or fine).",
      "Covers hiring, engaging, employing, promoting, or conniving at such activities.",
      "Addresses organized/commercial aspect of unlawful assembly formation.",
      "Targets the planning and preparation phase before assembly occurs.",
      "Recognizes that some unlawful assemblies may be artificially created through inducements."
    ],
    "purpose": {
      "primary": "Prevention of Organized Unlawful Assemblies",
      "description": "To prevent the artificial creation of unlawful assemblies through financial or other inducements and to address organized instigation."
    },
    "implications": [
      {
        "implication": "Commercial Criminality",
        "explanation": "Addresses situations where unlawful assemblies are created for commercial or political gain."
      },
      {
        "implication": "Conspiracy Prevention",
        "explanation": "Prevents organized conspiracy to create public disorder through hired participants."
      },
      {
        "implication": "Equal Culpability",
        "explanation": "Treats organizers and participants as equally culpable in the hiring arrangement."
      }
    ],
    "significant_applications": [
      "Political parties hiring crowds for violent demonstrations",
      "Business interests hiring groups to disrupt competitors or labor organizations",
      "Organized attempts to create communal violence through paid participants",
      "Cases involving professional agitators or crowd manipulators",
      "Election-related violence involving hired participants"
    ],
    "constitutional_context": {
      "genuine_assembly": "Protects the authenticity of genuine public assemblies and democratic expression.",
      "electoral_integrity": "Supports electoral integrity by preventing artificial crowd creation."
    },
    "modern_debates": {
      "social_media_influence": "Modern applications to social media campaigns that pay for participation in physical assemblies.",
      "legitimate_compensation": "Distinguishing between legitimate compensation (transport, food) and illegal hiring for participation."
    },
    "related_sections": [
      {
        "section": "141",
        "title": "Unlawful assembly"
      },
      {
        "section": "120B",
        "title": "Criminal conspiracy"
      },
      {
        "section": "109",
        "title": "Punishment of abetment if the act abetted is committed"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 151",
    "short_title": "Knowingly joining or continuing in assembly of five or more persons after it has been commanded to disperse",
    "section_number": 151,
     "keywords": ["joining unlawful assembly", "intention to commit offense", "knowledge of order"],
    "description": "Punishes individuals who knowingly join or continue in an unlawful assembly after being commanded to disperse.",
    "text": "Whoever knowingly joins or continues in any assembly of five or more persons likely to cause a disturbance of the public peace, after such assembly has been lawfully commanded to disperse, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine, or with both.",
    "explanation": "This section targets those who defy lawful orders to disperse from potentially dangerous gatherings.",
    "notes": [
      "Requires knowledge of the command to disperse",
      "Assembly must be of five or more persons",
      "Must be likely to cause disturbance of public peace"
    ],
    "purpose": {
      "primary": "Public Order Maintenance",
      "description": "To ensure compliance with lawful dispersal orders and maintain public peace."
    },
    "implications": [
      {
        "implication": "Individual Responsibility",
        "explanation": "Each person in the assembly is individually liable for continuing after dispersal command."
      }
    ],
    "significant_applications": [
      "Riot control situations",
      "Public demonstrations"
    ],
    "constitutional_context": {
      "public_safety": "Balances right to assembly with public order requirements."
    },
    "modern_debates": {
      "assembly_rights": "Tension between constitutional right to peaceful assembly and public order maintenance."
    },
    "related_sections": [
      {
        "section": "141",
        "title": "Unlawful assembly"
      },
      {
        "section": "149",
        "title": "Every member of unlawful assembly guilty of offence committed in prosecution of common object"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 152",
    "short_title": "Assaulting or obstructing public servant when suppressing riot, etc.",
    "section_number": 152,
     "keywords": ["assault on public servant", "obstructing duty", "public order", "government function"],
    "description": "Punishes assault or obstruction of public servants engaged in suppressing riots or unlawful assemblies.",
    "text": "Whoever assaults or threatens to assault, or obstructs or attempts to obstruct, any public servant in the discharge of his duty as such public servant, in endeavouring to disperse an unlawful assembly, or to suppress a riot or affray, or uses, or threatens, or attempts to use criminal force to such public servant, shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    "explanation": "This section provides enhanced protection to public servants maintaining law and order during disturbances.",
    "notes": [
      "Covers assault, threat, obstruction, and criminal force",
      "Public servant must be acting in official capacity",
      "Specific to riot suppression or assembly dispersal duties"
    ],
    "purpose": {
      "primary": "Law Enforcement Protection",
      "description": "To protect public servants engaged in maintaining public order and suppressing disturbances."
    },
    "implications": [
      {
        "implication": "Enhanced Penalties",
        "explanation": "Stricter punishment for interfering with law enforcement during critical situations."
      }
    ],
    "significant_applications": [
      "Riot control operations",
      "Police action during protests",
      "Emergency response situations"
    ],
    "constitutional_context": {
      "law_enforcement": "Ensures effective law enforcement during public order emergencies."
    },
    "modern_debates": {
      "police_powers": "Balance between police authority and citizen rights during crowd control."
    },
    "related_sections": [
      {
        "section": "332",
        "title": "Voluntarily causing hurt to deter public servant from duty"
      },
      {
        "section": "353",
        "title": "Assault or criminal force to deter public servant from discharge of duty"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 153",
    "short_title": "Wantonly giving provocation with intent to cause riot",
    "section_number": 153,
     "keywords": ["provocation", "riot", "unlawful assembly", "intent to cause offense"],
    "description": "Punishes deliberate provocation intended to cause riots, with enhanced penalties if riot actually occurs.",
    "text": "Whoever malignantly, or wantonly, by doing anything which is illegal, gives provocation to any person intending or knowing it to be likely that such provocation will cause the offence of rioting to be committed, shall, if the offence of rioting be committed in consequence of such provocation, be punished with imprisonment of either description for a term which may extend to one year, or with fine, or with both; and if the offence of rioting be not committed, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine, or with both.",
    "explanation": "This section targets deliberate instigation of riots through illegal provocative acts.",
    "notes": [
      "Requires malicious or wanton conduct",
      "Provocation must be through illegal acts",
      "Different penalties based on whether riot actually occurs"
    ],
    "purpose": {
      "primary": "Riot Prevention",
      "description": "To deter deliberate instigation of riots and maintain public peace."
    },
    "implications": [
      {
        "implication": "Preventive Justice",
        "explanation": "Punishes attempted instigation even if no riot occurs."
      }
    ],
    "significant_applications": [
      "Communal tension situations",
      "Political rallies and speeches",
      "Social media provocations"
    ],
    "constitutional_context": {
      "free_speech": "Balances freedom of expression with public order requirements."
    },
    "modern_debates": {
      "hate_speech": "Intersection with hate speech laws and freedom of expression."
    },
    "related_sections": [
      {
        "section": "146",
        "title": "Rioting"
      },
      {
        "section": "153A",
        "title": "Promoting enmity between different groups"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 154",
    "short_title": "Owner or occupier of land not giving information of riot, etc.",
    "section_number": 154,
    "keywords": ["police duty", "information of cognizable offense", "report filing"],
    "description": "Punishes land owners or occupiers who fail to report riots or unlawful assemblies on their property.",
    "text": "Whenever a riot is committed, or an unlawful assembly is held, on any land, the owner of such land, and any person having or claiming lawful authority over such land, shall give the earliest information of the fact to the principal officer at the nearest police-station, and shall, in default, be punishable with fine which may extend to five hundred rupees.",
    "explanation": "This section creates a duty for property owners to report disturbances occurring on their land.",
    "notes": [
      "Applies to owners and those with lawful authority over land",
      "Information must be given to nearest police station",
      "Punishment is limited to fine only"
    ],
    "purpose": {
      "primary": "Information Gathering",
      "description": "To ensure prompt reporting of disturbances to law enforcement authorities."
    },
    "implications": [
      {
        "implication": "Civil Responsibility",
        "explanation": "Property owners have civic duty to report crimes on their premises."
      }
    ],
    "significant_applications": [
      "Industrial disputes",
      "Agricultural land conflicts",
      "Private property disturbances"
    ],
    "constitutional_context": {
      "civic_duty": "Establishes citizen responsibility in law enforcement cooperation."
    },
    "modern_debates": {
      "reporting_obligations": "Extent of citizen duty to report crimes versus privacy concerns."
    },
    "related_sections": [
      {
        "section": "176",
        "title": "Omission to give notice or information to public servant by person legally bound to give it"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 155",
    "short_title": "Person for whose benefit or on whose behalf a riot takes place",
    "section_number": 155,
    "keywords": ["non-cognizable offenses", "investigation", "magistrate permission"],
    "description": "Punishes individuals who benefit from or instigate riots for their advantage.",
    "text": "Whenever a riot is committed for the benefit or on behalf of any person who is the owner of any property, moveable or immoveable, or who is in the occupation of any office, such person shall be punished with fine, if he or any person acting under his authority or control could have prevented such riot and has not used all lawful means in his power to prevent it or to suppress the same.",
    "explanation": "This section holds beneficiaries of riots accountable if they could have prevented the disturbance.",
    "notes": [
      "Riot must be for benefit of the accused person",
      "Person must have had ability to prevent the riot",
      "Must not have used all lawful means available to prevent it"
    ],
    "purpose": {
      "primary": "Accountability",
      "description": "To prevent individuals from benefiting from riots while avoiding responsibility."
    },
    "implications": [
      {
        "implication": "Duty to Prevent",
        "explanation": "Those who benefit from riots have obligation to prevent them when possible."
      }
    ],
    "significant_applications": [
      "Property disputes",
      "Political violence",
      "Commercial conflicts"
    ],
    "constitutional_context": {
      "responsibility": "Establishes accountability for those who gain from public disorder."
    },
    "modern_debates": {
      "indirect_liability": "Extent of liability for indirect beneficiaries of criminal acts."
    },
    "related_sections": [
      {
        "section": "34",
        "title": "Acts done by several persons in furtherance of common intention"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 156",
    "short_title": "Liability of agent of owner or occupier for whose benefit riot is committed",
    "section_number": 156,
    "keywords": ["police officer", "cognizable case", "investigation without magistrate"],
    "description": "Extends liability to agents and representatives of persons who benefit from riots.",
    "text": "Whenever a riot is committed for the benefit or on behalf of any person who is the owner of any property, moveable or immoveable, or who is in the occupation of any office, his agent or manager shall be punished with fine, if such agent or manager, having reason to apprehend that such riot was likely to be committed, could have prevented it and has not used all lawful means in his power to prevent the same.",
    "explanation": "This section makes agents and managers liable for riots benefiting their principals if they failed to prevent them.",
    "notes": [
      "Applies to agents and managers of beneficiaries",
      "Requires reasonable apprehension of likely riot",
      "Must have failed to use all lawful prevention means"
    ],
    "purpose": {
      "primary": "Extended Accountability",
      "description": "To ensure agents and managers also bear responsibility for preventing riots."
    },
    "implications": [
      {
        "implication": "Vicarious Liability",
        "explanation": "Representatives can be held liable for their principals' benefit from riots."
      }
    ],
    "significant_applications": [
      "Corporate disputes",
      "Estate management",
      "Political campaigns"
    ],
    "constitutional_context": {
      "agency_law": "Incorporates principles of agency responsibility in criminal law."
    },
    "modern_debates": {
      "corporate_responsibility": "Application to modern corporate structures and management hierarchies."
    },
    "related_sections": [
      {
        "section": "155",
        "title": "Person for whose benefit or on whose behalf a riot takes place"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 157",
    "short_title": "Harbouring persons hired for an unlawful assembly",
    "section_number": 157,
    "keywords": ["police procedure", "report to magistrate", "investigation steps"],
    "description": "Punishes those who harbor individuals hired to join unlawful assemblies.",
    "text": "Whoever knowingly harbours, receives or assembles, in any house or premises in his occupation or charge, or under his control, any persons with the intention of facilitating or with the knowledge that it is likely to facilitate the formation of an unlawful assembly or rioting, or the commission of any offence against the public peace, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine, or with both.",
    "explanation": "This section targets those who provide shelter or gathering places for unlawful assemblies.",
    "notes": [
      "Requires knowledge of the unlawful purpose",
      "Covers harboring, receiving, or assembling persons",
      "Must be in premises under accused's control"
    ],
    "purpose": {
      "primary": "Disrupting Organization",
      "description": "To prevent the organization and preparation of unlawful assemblies."
    },
    "implications": [
      {
        "implication": "Facilitator Liability",
        "explanation": "Those who provide logistical support for unlawful activities face punishment."
      }
    ],
    "significant_applications": [
      "Pre-riot organization",
      "Gang assembly",
      "Terrorist planning"
    ],
    "constitutional_context": {
      "preventive_law": "Enables intervention before unlawful assembly occurs."
    },
    "modern_debates": {
      "association_rights": "Balance between freedom of association and public safety."
    },
    "related_sections": [
      {
        "section": "141",
        "title": "Unlawful assembly"
      },
      {
        "section": "216",
        "title": "Harbouring offender"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 158",
    "short_title": "Being hired to take part in an unlawful assembly or riot",
    "section_number": 158,
    "keywords": ["forwarding report", "District Magistrate", "copy of FIR"],
    "description": "Punishes individuals who accept payment to participate in unlawful assemblies or riots.",
    "text": "Whoever is engaged, or hired, or offers or attempts to be hired, to do or assist in doing any of the acts specified in section 141, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine, or with both, or to go armed to any such assembly, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    "explanation": "This section criminalizes mercenary participation in unlawful assemblies, with enhanced penalties for armed participation.",
    "notes": [
      "Covers being hired, offering, or attempting to be hired",
      "Enhanced punishment for going armed to assembly",
      "Links to acts specified in Section 141 (unlawful assembly)"
    ],
    "purpose": {
      "primary": "Deterring Mercenary Violence",
      "description": "To prevent commercialization of unlawful assemblies and riots."
    },
    "implications": [
      {
        "implication": "Professional Rioters",
        "explanation": "Targets those who make rioting a commercial activity."
      }
    ],
    "significant_applications": [
      "Hired muscle for political rallies",
      "Professional agitators",
      "Mercenary participants in communal violence"
    ],
    "constitutional_context": {
      "commercialized_violence": "Addresses organized and paid participation in violence."
    },
    "modern_debates": {
      "organized_crime": "Connection to modern organized crime and violence for hire."
    },
    "related_sections": [
      {
        "section": "141",
        "title": "Unlawful assembly"
      },
      {
        "section": "157",
        "title": "Harbouring persons hired for an unlawful assembly"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 159",
    "short_title": "Affray",
    "section_number": 159,
     "keywords": ["magistrate power", "direct investigation", "preliminary inquiry"],
    "description": "Defines and punishes affray - fighting between two or more persons in a public place causing terror.",
    "text": "When two or more persons, by fighting in any public place, disturb the public peace, they are said to 'commit an affray'.",
    "explanation": "This section defines affray as public fighting that disturbs peace, distinct from riot which requires five or more persons.",
    "notes": [
      "Requires two or more persons fighting",
      "Must occur in a public place",
      "Must disturb public peace",
      "Definition section without punishment clause"
    ],
    "purpose": {
      "primary": "Legal Definition",
      "description": "To define the specific offense of affray for legal proceedings."
    },
    "implications": [
      {
        "implication": "Public Order",
        "explanation": "Distinguishes between private fights and public disturbances."
      }
    ],
    "significant_applications": [
      "Street fights",
      "Public brawls",
      "Market place disputes"
    ],
    "constitutional_context": {
      "public_peace": "Protects public tranquility and order in public spaces."
    },
    "modern_debates": {
      "public_space": "Definition of public places in modern urban contexts."
    },
    "related_sections": [
      {
        "section": "160",
        "title": "Punishment for committing affray"
      },
      {
        "section": "141",
        "title": "Unlawful assembly"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 160",
    "short_title": "Punishment for committing affray",
    "section_number": 160,
    "keywords": ["witnesses", "police summoning", "appearance in investigation"],
    "description": "Prescribes punishment for those who commit affray as defined in Section 159.",
    "text": "Whoever commits an affray, shall be punished with imprisonment of either description for a term which may extend to one month, or with fine which may extend to one hundred rupees, or with both.",
    "explanation": "This section provides the penalty for affray, being relatively minor compared to riot-related offenses.",
    "notes": [
      "Maximum imprisonment of one month",
      "Maximum fine of one hundred rupees",
      "Either or both punishments can be imposed",
      "Relatively light punishment reflecting lesser severity"
    ],
    "purpose": {
      "primary": "Deterrent Punishment",
      "description": "To deter public fighting while recognizing its lesser severity compared to riots."
    },
    "implications": [
      {
        "implication": "Proportionate Justice",
        "explanation": "Punishment reflects the relatively minor nature of the offense."
      }
    ],
    "significant_applications": [
      "Minor public disturbances",
      "Spontaneous fights",
      "Neighborhood disputes"
    ],
    "constitutional_context": {
      "proportionality": "Demonstrates proportionate punishment principle in criminal law."
    },
    "modern_debates": {
      "fine_amounts": "Adequacy of prescribed fine amounts in current economic context."
    },
    "related_sections": [
      {
        "section": "159",
        "title": "Affray"
      },
      {
        "section": "323",
        "title": "Punishment for voluntarily causing hurt"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 161",
    "short_title": "Public servant taking gratification other than legal remuneration in respect of an official act",
    "section_number": 161,
    "keywords": ["examination of witnesses", "statement to police", "investigation rights"],
    "description": "Punishes public servants who accept illegal gratification for official acts.",
    "text": "Whoever, being, or expecting to be, a public servant, accepts or obtains or agrees to accept or attempts to obtain from any person, for himself or for any other person, any gratification whatever, other than legal remuneration, as a motive or reward for doing or forbearing to do any official act or for showing or forbearing to show, in the exercise of his official functions, favour or disfavour to any person or for rendering or attempting to render any service or disservice to any person, with the Central Government or any State Government or Parliament or the Legislature of any State or with any local authority, corporation or Government company referred to in clause (c) of section 2 of the Prevention of Corruption Act, 1988, or with any public servant, whether named or otherwise, shall be punishable with imprisonment of either description for a term which shall be not less than six months but which may extend to five years and shall also be liable to fine.",
    "explanation": "This section criminalizes bribery by public servants, making it an offence to accept any form of gratification beyond legal remuneration.",
    "notes": [
      "Covers both acceptance and agreement to accept gratification.",
      "Includes gratification for both doing and refraining from doing official acts.",
      "Minimum punishment of six months imprisonment."
    ],
    "purpose": {
      "primary": "Anti-Corruption Measure",
      "description": "To prevent corruption in public administration and maintain integrity of public service."
    },
    "implications": [
      {
        "implication": "Zero Tolerance for Bribery",
        "explanation": "Public servants cannot accept any unauthorized benefits for official duties."
      }
    ],
    "significant_applications": [
      "Corruption cases involving government officials",
      "Bribery in administrative processes"
    ],
    "constitutional_context": {
      "public_service": "Ensures clean and efficient public administration as envisioned in the Constitution."
    },
    "modern_debates": {
      "definition_of_gratification": "Courts have interpreted gratification broadly to include various forms of benefits."
    },
    "related_sections": [
      {
        "section": "162",
        "title": "Taking gratification in order to influence public servant"
      },
      {
        "section": "163",
        "title": "Taking gratification for exercise of personal influence with public servant"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 162",
    "short_title": "Taking gratification in order to influence public servant",
    "section_number": 162,
    "keywords": ["use of statements", "trial restriction", "contradiction evidence"],
    "description": "Punishes individuals who accept gratification to influence public servants.",
    "text": "Whoever accepts or obtains, or agrees to accept, or attempts to obtain from any person, for himself or for any other person, any gratification as a motive or reward for inducing, by the exercise of personal influence, any public servant whether named or otherwise to do or to forbear to do any official act, or in the exercise of the official functions of such public servant to show favour or disfavour to any person, or to render or attempt to render any service or disservice to any person with the Central Government or any State Government or Parliament or the Legislature of any State or with any local authority, corporation or Government company referred to in clause (c) of section 2 of the Prevention of Corruption Act, 1988, or with any public servant, whether named or otherwise, shall be punishable with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    "explanation": "This section targets intermediaries who take bribes to influence public servants through personal connections.",
    "notes": [
      "Focuses on indirect corruption through influence peddling.",
      "Covers personal influence rather than official capacity.",
      "Maximum punishment of three years imprisonment."
    ],
    "purpose": {
      "primary": "Anti-Corruption Measure",
      "description": "To prevent corruption through intermediaries and influence peddling."
    },
    "implications": [
      {
        "implication": "Criminalizes Influence Trading",
        "explanation": "Makes it illegal to monetize personal influence over public servants."
      }
    ],
    "significant_applications": [
      "Cases involving middlemen in government dealings",
      "Influence peddling scandals"
    ],
    "constitutional_context": {
      "transparency": "Promotes transparent governance by eliminating corrupt intermediaries."
    },
    "modern_debates": {
      "scope_of_personal_influence": "Determining what constitutes personal influence in modern bureaucratic systems."
    },
    "related_sections": [
      {
        "section": "161",
        "title": "Public servant taking gratification other than legal remuneration"
      },
      {
        "section": "163",
        "title": "Taking gratification for exercise of personal influence with public servant"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 163",
    "short_title": "Taking gratification for exercise of personal influence with public servant",
    "section_number": 163,
    "keywords": ["inducement", "threat", "promise", "statement coercion"],
    "description": "Punishes individuals who take gratification claiming to have influence over public servants.",
    "text": "Whoever accepts or obtains, or agrees to accept or attempts to obtain, from any person for himself or for any other person, any gratification as a motive or reward for inducing, by corrupt or illegal means, any public servant, whether named or otherwise, to do or to forbear to do any official act, or in the exercise of the official functions of such public servant, to show favour or disfavour to any person, or to render or attempt to render any service or disservice to any person with the Central Government or any State Government or Parliament or the Legislature of any State or with any local authority, corporation or Government company referred to in clause (c) of section 2 of the Prevention of Corruption Act, 1988, or with any public servant, whether named or otherwise, shall be punishable with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    "explanation": "This section criminalizes taking bribes while claiming to influence public servants through corrupt means.",
    "notes": [
      "Specifically mentions corrupt or illegal means.",
      "Applies even if the person lacks actual influence.",
      "Maximum punishment of three years imprisonment."
    ],
    "purpose": {
      "primary": "Anti-Corruption Measure",
      "description": "To prevent fraudulent claims of influence and corrupt deal-making."
    },
    "implications": [
      {
        "implication": "Prevents False Claims of Influence",
        "explanation": "Criminalizes both real and claimed corrupt influence over officials."
      }
    ],
    "significant_applications": [
      "Cases involving fake fixers and touts",
      "Fraudulent influence peddling schemes"
    ],
    "constitutional_context": {
      "rule_of_law": "Protects the integrity of legal and administrative processes."
    },
    "modern_debates": {
      "proving_corrupt_means": "Challenges in establishing corrupt or illegal means in court."
    },
    "related_sections": [
      {
        "section": "162",
        "title": "Taking gratification in order to influence public servant"
      },
      {
        "section": "164",
        "title": "Punishment for abetment by public servant of offences defined in section 162 or 163"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 164",
    "short_title": "Punishment for abetment by public servant of offences defined in section 162 or 163",
    "section_number": 164,
    "keywords": ["confession", "magistrate recording", "voluntary statement"],
    "description": "Punishes public servants who abet offences under sections 162 or 163.",
    "text": "Whoever, being a public servant, in respect of whom any of the offences defined in section 162 or section 163 is committed, abets the commission of that offence, shall be punishable with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    "explanation": "This section holds public servants accountable for encouraging or facilitating influence peddling related to their office.",
    "notes": [
      "Targets public servants who are complicit in influence peddling.",
      "Requires proof of abetment by the public servant.",
      "Maximum punishment of three years imprisonment."
    ],
    "purpose": {
      "primary": "Anti-Corruption Measure",
      "description": "To prevent public servants from being complicit in corruption schemes."
    },
    "implications": [
      {
        "implication": "Accountability of Public Servants",
        "explanation": "Public servants cannot escape liability by working through intermediaries."
      }
    ],
    "significant_applications": [
      "Cases where officials encourage middlemen",
      "Corruption schemes involving official complicity"
    ],
    "constitutional_context": {
      "public_accountability": "Ensures public servants maintain ethical standards and accountability."
    },
    "modern_debates": {
      "standard_of_abetment": "Determining what level of encouragement constitutes abetment."
    },
    "related_sections": [
      {
        "section": "162",
        "title": "Taking gratification in order to influence public servant"
      },
      {
        "section": "163",
        "title": "Taking gratification for exercise of personal influence with public servant"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 165",
    "short_title": "Public servant obtaining valuable thing without consideration from person concerned in proceeding or business transacted by such public servant",
    "section_number": 165,
     "keywords": ["search by police", "reasonable grounds", "emergency investigation"],
    "description": "Punishes public servants who obtain valuable things from persons involved in their official business.",
    "text": "Whoever, being a public servant, accepts or obtains or agrees to accept or attempts to obtain, for himself, or for any other person, any valuable thing without consideration, or for a consideration which he knows to be inadequate, from any person whom he knows to have been, or to be, or to be likely to be concerned in any proceeding or business transacted or about to be transacted by such public servant, or having any connection with the official functions of himself or of any public servant to whom he is subordinate, or from any person whom he knows to be interested in or related to the person so concerned, shall be punishable with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    "explanation": "This section prevents public servants from accepting gifts or benefits from parties they deal with officially.",
    "notes": [
      "Covers both free gifts and inadequately compensated transactions.",
      "Includes persons related to or interested in the concerned party.",
      "Maximum punishment of three years imprisonment."
    ],
    "purpose": {
      "primary": "Conflict of Interest Prevention",
      "description": "To prevent conflicts of interest and maintain impartiality in public service."
    },
    "implications": [
      {
        "implication": "Strict Gift Policy",
        "explanation": "Public servants cannot accept valuable items from parties they deal with officially."
      }
    ],
    "significant_applications": [
      "Cases involving gifts to government officials",
      "Conflicts of interest in public procurement"
    ],
    "constitutional_context": {
      "impartiality": "Ensures impartial and fair treatment by public servants."
    },
    "modern_debates": {
      "definition_of_valuable_thing": "Courts have broadly interpreted what constitutes a valuable thing."
    },
    "related_sections": [
      {
        "section": "161",
        "title": "Public servant taking gratification other than legal remuneration"
      },
      {
        "section": "166",
        "title": "Public servant disobeying direction of law with intent to cause injury to any person"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 166",
    "short_title": "Public servant disobeying direction of law with intent to cause injury to any person",
    "section_number": 166,
    "keywords": ["search in another jurisdiction", "police cooperation"],
    "description": "Punishes public servants who intentionally disobey legal directions to harm others.",
    "text": "Whoever, being a public servant, knowingly disobeys any direction of the law as to the way in which he is to conduct himself as such public servant, intending to cause, or knowing it to be likely that he will by such disobedience, cause injury to any person, shall be punished with simple imprisonment for a term which may extend to one year, or with fine, or with both.",
    "explanation": "This section addresses deliberate misconduct by public servants that causes harm to individuals.",
    "notes": [
      "Requires knowledge of the legal direction being disobeyed.",
      "Intent to cause injury or knowledge of likely injury is essential.",
      "Maximum punishment of one year simple imprisonment."
    ],
    "purpose": {
      "primary": "Official Accountability",
      "description": "To ensure public servants follow legal procedures and prevent abuse of office."
    },
    "implications": [
      {
        "implication": "Duty to Follow Legal Procedures",
        "explanation": "Public servants must adhere to prescribed legal procedures in their official capacity."
      }
    ],
    "significant_applications": [
      "Cases of procedural violations by officials",
      "Abuse of official procedures causing harm"
    ],
    "constitutional_context": {
      "rule_of_law": "Reinforces that public servants are bound by law and cannot act arbitrarily."
    },
    "modern_debates": {
      "scope_of_legal_directions": "Determining what constitutes a direction of law in complex administrative systems."
    },
    "related_sections": [
      {
        "section": "167",
        "title": "Public servant framing an incorrect document with intent to cause injury"
      },
      {
        "section": "218",
        "title": "Public servant framing incorrect record or writing with intent to save person from punishment or property from forfeiture"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 167",
    "short_title": "Public servant framing an incorrect document with intent to cause injury",
    "section_number": 167,
    "keywords": ["public servant", "wrongful confinement", "false legal procedure"],
    "description": "Punishes public servants who create false documents intending to cause harm.",
    "text": "Whoever, being a public servant, and being, as such public servant, charged with the preparation of any record or other writing, frames that record or writing in a manner which he knows to be incorrect, with intent to cause, or knowing it to be likely that he will thereby cause, injury to the public or to any person, or to cause or knowing it to be likely that he will thereby cause, any person to avoid any punishment provided by law, or to cause or knowing it to be likely that he will thereby cause, any property to be exempted from any charge provided by law, or from liability to any person, shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    "explanation": "This section criminalizes the deliberate creation of incorrect official documents by public servants.",
    "notes": [
      "Applies to public servants responsible for preparing records.",
      "Covers various forms of injury including helping someone avoid punishment.",
      "Maximum punishment of three years imprisonment."
    ],
    "purpose": {
      "primary": "Document Integrity",
      "description": "To maintain the accuracy and reliability of official records and documents."
    },
    "implications": [
      {
        "implication": "Sanctity of Official Records",
        "explanation": "Public servants must ensure accuracy in all official documentation."
      }
    ],
    "significant_applications": [
      "Cases involving falsified government records",
      "Manipulation of official documents for personal gain"
    ],
    "constitutional_context": {
      "transparency": "Supports transparent governance through accurate record-keeping."
    },
    "modern_debates": {
      "digital_records": "Application of this section to electronic records and digital documentation."
    },
    "related_sections": [
      {
        "section": "166",
        "title": "Public servant disobeying direction of law with intent to cause injury to any person"
      },
      {
        "section": "193",
        "title": "Punishment for false evidence"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 168",
    "short_title": "Public servant unlawfully, engaging in trade",
    "section_number": 168,
    "keywords": ["public servant", "trade engagement", "conflict of interest"],
    "description": "Punishes public servants who engage in unauthorized trade or business activities.",
    "text": "Whoever, being a public servant, and being legally bound, as such public servant, not to engage in trade, engages in trade, shall be punished with simple imprisonment for a term which may extend to one year, or with fine, or with both.",
    "explanation": "This section prevents public servants from engaging in trade when legally prohibited from doing so.",
    "notes": [
      "Applies only when there is a legal prohibition on trade.",
      "Designed to prevent conflicts of interest.",
      "Maximum punishment of one year simple imprisonment."
    ],
    "purpose": {
      "primary": "Conflict of Interest Prevention",
      "description": "To prevent public servants from having conflicting financial interests."
    },
    "implications": [
      {
        "implication": "Separation of Public and Private Interests",
        "explanation": "Public servants must avoid business activities that could compromise their official duties."
      }
    ],
    "significant_applications": [
      "Cases involving government officials in private business",
      "Violations of service rules regarding trade"
    ],
    "constitutional_context": {
      "ethical_governance": "Promotes ethical conduct and prevents corruption in public service."
    },
    "modern_debates": {
      "scope_of_trade": "Defining what constitutes trade in the modern economy and gig work."
    },
    "related_sections": [
      {
        "section": "165",
        "title": "Public servant obtaining valuable thing without consideration"
      },
      {
        "section": "169",
        "title": "Public servant unlawfully buying or bidding for property"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 169",
    "short_title": "Public servant unlawfully buying or bidding for property",
    "section_number": 169,
    "keywords": ["public servant", "property purchase", "unlawful gain"],
    "description": "Punishes public servants who illegally purchase or bid for property in official sales.",
    "text": "Whoever, being a public servant, and being legally bound, as such public servant, not to purchase or bid for certain property, purchases or bids for that property, either in his own name or in the name of another, or jointly, or in shares with others, shall be punished with simple imprisonment for a term which may extend to two years, or with fine, or with both; and the property, if purchased, shall be confiscated.",
    "explanation": "This section prevents public servants from participating in property transactions where they are legally prohibited from doing so.",
    "notes": [
      "Includes purchases in own name or through others.",
      "Property purchased illegally is subject to confiscation.",
      "Maximum punishment of two years simple imprisonment."
    ],
    "purpose": {
      "primary": "Conflict of Interest Prevention",
      "description": "To prevent public servants from using their position for personal property gains."
    },
    "implications": [
      {
        "implication": "Prohibition on Conflict Transactions",
        "explanation": "Public servants cannot participate in property deals where they have official involvement."
      }
    ],
    "significant_applications": [
      "Cases involving auction violations by officials",
      "Property deals with conflict of interest"
    ],
    "constitutional_context": {
      "fair_dealing": "Ensures fair and transparent property transactions in government dealings."
    },
    "modern_debates": {
      "indirect_purchases": "Determining liability for purchases made through family members or associates."
    },
    "related_sections": [
      {
        "section": "168",
        "title": "Public servant unlawfully engaging in trade"
      },
      {
        "section": "170",
        "title": "Personating a public servant"
      }
    ]
  },
  {
    "title": "Indian Penal Code - Section 170",
    "short_title": "Personating a public servant",
    "section_number": 170,
    "keywords": ["personating public servant", "false authority", "impersonation offense"],
    "description": "Punishes individuals who impersonate public servants.",
    "text": "Whoever pretends to hold any particular office as a public servant, knowing that he does not hold such office or falsely personates any other person holding such office, and in such assumed character does or attempts to do any act under colour of such office, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    "explanation": "This section criminalizes impersonation of public servants and acting under false official authority.",
    "notes": [
      "Covers both false claims of office and impersonation of specific individuals.",
      "Requires some act to be done under the assumed official character.",
      "Maximum punishment of two years imprisonment."
    ],
    "purpose": {
      "primary": "Protection of Official Authority",
      "description": "To protect the integrity and authority of public offices from fraudulent impersonation."
    },
    "implications": [
      {
        "implication": "Sanctity of Public Office",
        "explanation": "Public offices cannot be falsely claimed or represented by unauthorized persons."
      }
    ],
    "significant_applications": [
      "Cases involving fake police officers",
      "Impersonation of government officials for fraud"
    ],
    "constitutional_context": {
      "public_trust": "Maintains public trust in legitimate government authority and officials."
    },
    "modern_debates": {
      "digital_impersonation": "Application to online impersonation and social media fraud involving official positions."
    },
    "related_sections": [
      {
        "section": "171",
        "title": "Wearing garb or carrying token used by public servant with fraudulent intent"
      },
      {
        "section": "419",
        "title": "Punishment for cheating by personation"
      }
    ]
  }

 
]);

  // Language configuration
  const languages = {
    en: { name: 'English' },
    hi: { name: 'हिंदी' },
    mr: { name: 'मराठी'},
    bn: { name: 'বাংলা' },
    te: { name: 'తెలుగు'},
    ta: { name: 'தமிழ்' },
    gu: { name: 'ગુજરાતી'},
    kn: { name: 'ಕನ್ನಡ'},
    ml: { name: 'മലയാളം'},
    or: { name: 'ଓଡ଼ିଆ' },
    pa: { name: 'ਪੰਜਾਬੀ' },
    ur: { name: 'اردو' }
  };

  // Translation dictionaries
  const translations = {
    en: {
      searchPlaceholder: "Search sections, keywords, or description...",
      resultsFound: "result(s) found for",
      noResults: "No IPC sections found for",
      tryDifferent: "Try searching with different keywords",
      viewDetails: "View Details",
      backToSearch: "Back to Search Results",
      description: "Description",
      legalText: "Legal Text",
      explanation: "Explanation",
      purpose: "Purpose",
      keyNotes: "Key Notes",
      legalImplications: "Legal Implications",
      significantApplications: "Significant Applications",
      constitutionalContext: "Constitutional Context",
      modernDebates: "Modern Debates",
      relatedSections: "Related Sections",
      keywords: "Keywords",
      general: "General",
      section: "Section",
      selectLanguage: "Select Language",
      language: "Language"
    },
    hi: {
      searchPlaceholder: "धाराओं, मुख्य शब्दों या विवरण खोजें...",
      resultsFound: "परिणाम मिले",
      noResults: "के लिए कोई IPC धारा नहीं मिली",
      tryDifferent: "अलग मुख्य शब्दों से खोजने का प्रयास करें",
      viewDetails: "विवरण देखें",
      backToSearch: "खोज परिणामों पर वापस जाएं",
      description: "विवरण",
      legalText: "कानूनी पाठ",
      explanation: "व्याख्या",
      purpose: "उद्देश्य",
      keyNotes: "मुख्य बिंदु",
      legalImplications: "कानूनी प्रभाव",
      significantApplications: "महत्वपूर्ण अनुप्रयोग",
      constitutionalContext: "संवैधानिक संदर्भ",
      modernDebates: "आधुनिक बहस",
      relatedSections: "संबंधित धाराएं",
      keywords: "मुख्य शब्द",
      general: "सामान्य",
      section: "धारा",
      selectLanguage: "भाषा चुनें",
      language: "भाषा"
    },
    bn: {
      searchPlaceholder: "ধারা, মূল শব্দ বা বিবরণ খুঁজুন...",
      resultsFound: "ফলাফল পাওয়া গেছে",
      noResults: "এর জন্য কোন IPC ধারা পাওয়া যায়নি",
      tryDifferent: "বিভিন্ন মূল শব্দ দিয়ে খোঁজার চেষ্টা করুন",
      viewDetails: "বিস্তারিত দেখুন",
      backToSearch: "অনুসন্ধান ফলাফলে ফিরে যান",
      description: "বিবরণ",
      legalText: "আইনি পাঠ",
      explanation: "ব্যাখ্যা",
      purpose: "উদ্দেশ্য",
      keyNotes: "মূল বিষয়",
      legalImplications: "আইনি প্রভাব",
      significantApplications: "গুরুত্বপূর্ণ প্রয়োগ",
      constitutionalContext: "সাংবিধানিক প্রসঙ্গ",
      modernDebates: "আধুনিক বিতর্ক",
      relatedSections: "সংশ্লিষ্ট ধারা",
      keywords: "মূল শব্দ",
      general: "সাধারণ",
      section: "ধারা",
      selectLanguage: "ভাষা নির্বাচন করুন",
      language: "ভাষা"
    },
    mr: {
    searchPlaceholder: "कलम, कीवर्ड किंवा वर्णन शोधा...",
    resultsFound: "परिणाम सापडले",
    noResults: "साठी कोणतेही IPC कलम सापडले नाही",
    tryDifferent: "कृपया वेगळ्या कीवर्डसह शोधून पहा",
    viewDetails: "तपशील पहा",
    backToSearch: "शोध परिणामांकडे परत जा",
    description: "वर्णन",
    legalText: "कायदेशीर मजकूर",
    explanation: "स्पष्टीकरण",
    purpose: "उद्देश",
    keyNotes: "मुख्य मुद्दे",
    legalImplications: "कायदेशीर परिणाम",
    significantApplications: "महत्वाचे उपयोग",
    constitutionalContext: "घटनात्मक संदर्भ",
    modernDebates: "आधुनिक वादविवाद",
    relatedSections: "संबंधित कलमे",
    keywords: "कीवर्ड",
    general: "सामान्य",
    section: "कलम",
    selectLanguage: "भाषा निवडा",
    language: "भाषा"
    },
    kn: {
    searchPlaceholder: "ವಿಭಾಗಗಳು, ಪ್ರಮುಖ ಪದಗಳು ಅಥವಾ ವಿವರಣೆಯನ್ನು ಹುಡುಕಿ...",
    resultsFound: "ಫಲಿತಾಂಶಗಳು ದೊರೆತಿವೆ",
    noResults: "ಗೆ ಯಾವುದೇ IPC ವಿಭಾಗಗಳು ಸಿಕ್ಕಿಲ್ಲ",
    tryDifferent: "ಬೇರೆ ಪ್ರಮುಖ ಪದಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ",
    viewDetails: "ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    backToSearch: "ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳಿಗೆ ಹಿಂದಿರುಗಿ",
    description: "ವಿವರಣೆ",
    legalText: "ಕಾನೂನು ಪಾಠ",
    explanation: "ವಿವರಣೆ",
    purpose: "ಉದ್ದೇಶ",
    keyNotes: "ಪ್ರಮುಖ ಟಿಪ್ಪಣಿಗಳು",
    legalImplications: "ಕಾನೂನು ಪರಿಣಾಮಗಳು",
    significantApplications: "ಪ್ರಮುಖ ಅನ್ವಯಗಳು",
    constitutionalContext: "ಸಾಂವಿಧಾನಿಕ ಸಂದರ್ಭ",
    modernDebates: "ಆಧುನಿಕ ಚರ್ಚೆಗಳು",
    relatedSections: "ಸಂಬಂಧಿತ ವಿಭಾಗಗಳು",
    keywords: "ಪ್ರಮುಖ ಪದಗಳು",
    general: "ಸಾಮಾನ್ಯ",
    section: "ವಿಭಾಗ",
    selectLanguage: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    language: "ಭಾಷೆ"
    },
    te: {
    searchPlaceholder: "విభాగాలు, కీలక పదాలు లేదా వివరణను వెతకండి...",
    resultsFound: "ఫలితాలు లభించాయి",
    noResults: "కి సంబంధించి ఎలాంటి IPC విభాగాలు కనబడలేదు",
    tryDifferent: "వేరే కీలక పదాలతో ప్రయత్నించండి",
    viewDetails: "వివరాలను చూడండి",
    backToSearch: "వెతకే ఫలితాలకు తిరిగి వెళ్ళండి",
    description: "వివరణ",
    legalText: "చట్టపరమైన వచనం",
    explanation: "వివరణ",
    purpose: "ఉద్దేశ్యం",
    keyNotes: "ప్రధాన గమనికలు",
    legalImplications: "చట్టపరమైన ప్రభావాలు",
    significantApplications: "ప్రాముఖ్యమైన అన్వయాలు",
    constitutionalContext: "సాంవిధానిక సందర్భం",
    modernDebates: "ఆధునిక చర్చలు",
    relatedSections: "సంబంధిత విభాగాలు",
    keywords: "కీలక పదాలు",
    general: "సాధారణం",
    section: "విభాగం",
    selectLanguage: "భాషను ఎంచుకోండి",
    language: "భాష"
    },
    te: {
    searchPlaceholder: "பிரிவுகள், முக்கிய சொற்கள் அல்லது விளக்கத்தைத் தேடுங்கள்...",
    resultsFound: "முடிவுகள் கிடைத்தன",
    noResults: "இதைச் சார்ந்த எந்த IPC பிரிவுகளும் கிடைக்கவில்லை",
    tryDifferent: "வேறு முக்கிய சொற்களுடன் முயற்சிக்கவும்",
    viewDetails: "விவரங்களைப் பார்க்கவும்",
    backToSearch: "தேடல் முடிவுகளுக்கு திரும்பவும்",
    description: "விளக்கம்",
    legalText: "சட்ட உரை",
    explanation: "விளக்கம்",
    purpose: "நோக்கம்",
    keyNotes: "முக்கிய குறிப்புகள்",
    legalImplications: "சட்ட விளைவுகள்",
    significantApplications: "முக்கிய பயன்பாடுகள்",
    constitutionalContext: "அமைவுச்சட்டச் சூழல்",
    modernDebates: "நவீன விவாதங்கள்",
    relatedSections: "தொடர்புடைய பிரிவுகள்",
    keywords: "முக்கிய சொற்கள்",
    general: "பொதுவாக",
    section: "பிரிவு",
    selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
    language: "மொழி"
    },
    gu: {
    searchPlaceholder: "વિભાગો, મુખ્ય શબ્દો અથવા વર્ણન શોધો...",
    resultsFound: "ફળাফল મળ્યા",
    noResults: "સંબંધિત કોઈપણ IPC વિભાગો મળ્યાં નથી",
    tryDifferent: "કૃપા કરીને અન્ય મુખ્ય શબ્દો અજમાવો",
    viewDetails: "વિગતો જુઓ",
    backToSearch: "શોધ પરિણામો પર પાછા જાઓ",
    description: "વર્ણન",
    legalText: "કાયદેસર લખાણ",
    explanation: "વ્યાખ્યા",
    purpose: "હેતુ",
    keyNotes: "મુખ્ય નોંધો",
    legalImplications: "કાયદાકીય અસરો",
    significantApplications: "મહત્વપૂર્ણ લાગુ પાડણીઓ",
    constitutionalContext: "બંધારણીય પરિપ્રેક્ષ્ય",
    modernDebates: "આધુનિક ચર્ચાઓ",
    relatedSections: "સંબંધિત વિભાગો",
    keywords: "મુખ્ય શબ્દો",
    general: "સામાન્ય",
    section: "વિભાગ",
    selectLanguage: "ભાષા પસંદ કરો",
    language: "ભાષા"
  },
    ml: {
      searchPlaceholder: "വിഭാഗങ്ങൾ, പ്രധാന വാക്കുകൾ അല്ലെങ്കിൽ വിവരണം തിരയുക...",
      resultsFound: "ഫലങ്ങൾ ലഭിച്ചു",
      noResults: "താങ്കൾ നൽകിയതുമായി ബന്ധപ്പെട്ട IPC വകുപ്പുകളൊന്നും കണ്ടെത്താനായില്ല",
      tryDifferent: "വേറെ പ്രധാന വാക്കുകൾ ഉപയോഗിച്ച് ശ്രമിക്കുക",
      viewDetails: "വിശദാംശങ്ങൾ കാണുക",
      backToSearch: "തിരയൽ ഫലങ്ങളിലേക്ക് മടങ്ങുക",
      description: "വിവരണം",
      legalText: "നിയമ പാഠം",
      explanation: "വ്യാഖ്യാനം",
      purpose: "ഉദ്ദേശ്യം",
      keyNotes: "പ്രധാന കുറിപ്പുകൾ",
      legalImplications: "നിയമപരമായ പ്രത്യാഘാതങ്ങൾ",
      significantApplications: "പ്രധാനപ്പെട്ട അപേക്ഷകൾ",
      constitutionalContext: "ഭരണഘടനാ സന്ദർഭം",
      modernDebates: "ആധുനിക ചർച്ചകൾ",
      relatedSections: "ബന്ധപ്പെട്ട വിഭാഗങ്ങൾ",
      keywords: "പ്രധാന വാക്കുകൾ",
      general: "സാധാരണ",
      section: "വിഭാഗം",
      selectLanguage: "ഭാഷ തിരഞ്ഞെടുക്കുക",
      language: "ഭാഷ"
    },
    or: {
      searchPlaceholder: "ଅନୁଛେଦ, ମୁଖ୍ୟ ଶବ୍ଦ କିମ୍ବା ବିବରଣୀ ଖୋଜନ୍ତୁ...",
      resultsFound: "ଫଳାଫଳ ମିଳିଛି",
      noResults: "ସମ୍ବନ୍ଧିତ କୌଣସି IPC ଅନୁଛେଦ ମିଳିଲା ନାହିଁ",
      tryDifferent: "ଅନ୍ୟ ମୁଖ୍ୟ ଶବ୍ଦ ସହିତ ଚେଷ୍ଟା କରନ୍ତୁ",
      viewDetails: "ବିବରଣୀ ଦେଖନ୍ତୁ",
      backToSearch: "ଖୋଜାଫଳକୁ ଫେରନ୍ତୁ",
      description: "ବିବରଣୀ",
      legalText: "ଆଇନଗତ ପାଠ୍ୟ",
      explanation: "ବ୍ୟାଖ୍ୟା",
      purpose: "ଉଦ୍ଦେଶ୍ୟ",
      keyNotes: "ମୁଖ୍ୟ ଟିପ୍ପଣୀ",
      legalImplications: "ଆଇନଗତ ପ୍ରଭାବ",
      significantApplications: "ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ପ୍ରୟୋଗ",
      constitutionalContext: "ସଂବିଧାନିକ ପ୍ରସଙ୍ଗ",
      modernDebates: "ଆଧୁନିକ ଆଲୋଚନା",
      relatedSections: "ସମ୍ବନ୍ଧିତ ଅନୁଛେଦ",
      keywords: "ମୁଖ୍ୟ ଶବ୍ଦ",
      general: "ସାଧାରଣ",
      section: "ଅନୁଛେଦ",
      selectLanguage: "ଭାଷା ବାଛନ୍ତୁ",
      language: "ଭାଷା"
    },
    pa: {
      searchPlaceholder: "ਵਿਭਾਗ, ਮੁੱਖ ਸ਼ਬਦ ਜਾਂ ਵੇਰਵਾ ਖੋਜੋ...",
      resultsFound: "ਨਤੀਜੇ ਮਿਲੇ",
      noResults: "ਇਸ ਨਾਲ ਸਬੰਧਿਤ ਕੋਈ ਵੀ IPC ਵਿਭਾਗ ਨਹੀਂ ਮਿਲਿਆ",
      tryDifferent: "ਹੋਰ ਮੁੱਖ ਸ਼ਬਦਾਂ ਨਾਲ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
      viewDetails: "ਵੇਰਵੇ ਵੇਖੋ",
      backToSearch: "ਖੋਜ ਨਤੀਜਿਆਂ 'ਤੇ ਵਾਪਸ ਜਾਓ",
      description: "ਵੇਰਵਾ",
      legalText: "ਕਾਨੂੰਨੀ ਲਿਖਤ",
      explanation: "ਵਿਆਖਿਆ",
      purpose: "ਉਦੇਸ਼",
      keyNotes: "ਮੁੱਖ ਨੋਟਸ",
      legalImplications: "ਕਾਨੂੰਨੀ ਪ੍ਰਭਾਵ",
      significantApplications: "ਮਹੱਤਵਪੂਰਨ ਲਾਗੂ ਕਿਰਿਆਵਾਂ",
      constitutionalContext: "ਸੰਵਿਧਾਨਕ ਸੰਦਰਭ",
      modernDebates: "ਆਧੁਨਿਕ ਚਰਚਾਵਾਂ",
      relatedSections: "ਸੰਬੰਧਤ ਵਿਭਾਗ",
      keywords: "ਮੁੱਖ ਸ਼ਬਦ",
      general: "ਆਮ",
      section: "ਵਿਭਾਗ",
      selectLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ",
      language: "ਭਾਸ਼ਾ"
    },
    ur: {
      searchPlaceholder: "دفعات، کلیدی الفاظ یا وضاحت تلاش کریں...",
      resultsFound: "نتائج ملے",
      noResults: "اس سے متعلق کوئی IPC دفعات نہیں ملیں",
      tryDifferent: "کسی اور کلیدی لفظ سے کوشش کریں",
      viewDetails: "تفصیلات دیکھیں",
      backToSearch: "تلاش کے نتائج پر واپس جائیں",
      description: "تفصیل",
      legalText: "قانونی متن",
      explanation: "تشریح",
      purpose: "مقصد",
      keyNotes: "اہم نکات",
      legalImplications: "قانونی اثرات",
      significantApplications: "اہم اطلاقات",
      constitutionalContext: "آئینی سیاق و سباق",
      modernDebates: "جدید مباحثے",
      relatedSections: "متعلقہ دفعات",
      keywords: "کلیدی الفاظ",
      general: "عام",
      section: "دفعہ",
      selectLanguage: "زبان منتخب کریں",
      language: "زبان"
    }
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSection, setSelectedSection] = useState(null);
  const [currentView, setCurrentView] = useState('search');
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [translatedContent, setTranslatedContent] = useState({});
  const [isTranslating, setIsTranslating] = useState({});
  const searchInputRef = useRef(null);
  const languageDropdownRef = useRef(null);

  // Get current translations
  const t = translations[currentLanguage] || translations.en;

  // Simple mock translation function (in real app, use Google Translate API or similar)
  const translateText = async (text, targetLang) => {
    if (targetLang === 'en' || !text) return text;
    
    // Mock translation - in real app, replace with actual translation service
    const mockTranslations = {
      hi: {
        "This section defines the title of the Code and its territorial jurisdiction.": "यह धारा संहिता के शीर्षक और इसके क्षेत्रीय न्यायाधिकार को परिभाषित करती है।",
        "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.": "इस अधिनियम को भारतीय दंड संहिता कहा जाएगा, और यह जम्मू और कश्मीर राज्य को छोड़कर पूरे भारत में लागू होगी।",
        "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).": "भारतीय दंड संहिता (IPC) जम्मू और कश्मीर को छोड़कर पूरे भारत में लागू होती है, जिसकी अपनी अलग दंड संहिता है जिसे रणबीर दंड संहिता (RPC) के नाम से जाना जाता है।",
        "The IPC was originally enacted in 1860 during British colonial rule in India.": "भारतीय दंड संहिता (IPC) मूल रूप से 1860 में भारत में ब्रिटिश उपनिवेशी शासन के दौरान अधिनियमित की गई थी।",
        "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.": "2019 में जम्मू और कश्मीर के पुनर्गठन और अनुच्छेद 370 के निरसन के बाद, IPC की जम्मू और कश्मीर में लागू होने की स्थिति बदल सकती है।",
        "This section establishes the geographical jurisdiction of the code's applicability.": "यह धारा संहिता के लागू होने की भौगोलिक सीमा को निर्धारित करती है।",
        //Section 2
        "This section establishes the jurisdiction of IPC over offences committed within the territory of India.": "यह धारा भारत की क्षेत्रीय सीमाओं के भीतर किए गए अपराधों पर भारतीय दंड संहिता (IPC) के न्यायक्षेत्र को स्थापित करती है।",
        "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.": "भारत में जिसके द्वारा इस संहिता के प्रावधानों के विरुद्ध कोई कृत्य या चूक की जाती है, वह व्यक्ति केवल इसी संहिता के अंतर्गत दंड के लिए उत्तरदायी होगा, अन्यथा नहीं।",
        "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.": "धारा 2 यह स्थापित करती है कि कोई भी व्यक्ति जो भारत की क्षेत्रीय सीमाओं के भीतर कोई अपराध करता है, वह भारतीय दंड संहिता के प्रावधानों के अंतर्गत दंडनीय होगा।",
        "This section establishes territorial jurisdiction for criminal offenses in India.": "यह धारा भारत में आपराधिक अपराधों के लिए क्षेत्रीय अधिकार क्षेत्र स्थापित करती है।",
        "It applies to all persons within India regardless of nationality or citizenship.": "यह भारत में रहने वाले सभी व्यक्तियों पर लागू होती है, चाहे उनकी राष्ट्रीयता या नागरिकता कुछ भी हो।",
        "The term 'person' includes both natural persons (individuals) and legal persons (corporations).": "'व्यक्ति' शब्द में प्राकृतिक व्यक्ति (व्यक्ति) और विधिक व्यक्ति (कॉरपोरेशन) दोनों शामिल होते हैं।",
        "The words 'and not otherwise' indicate that if an act is not made punishable under the IPC, no punishment can be awarded for it under this Code.": "'और अन्यथा नहीं' शब्दों का तात्पर्य है कि यदि किसी कृत्य को IPC के तहत दंडनीय नहीं बनाया गया है, तो इस संहिता के अंतर्गत उसके लिए कोई दंड नहीं दिया जा सकता।",
          //Section 3
        "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.": "यह धारा भारतीय न्यायालयों के अधिकार क्षेत्र को उन कुछ अपराधों तक बढ़ाती है जो भारत के बाहर किए गए हों और जिन्हें किसी भी कानून के तहत भारत में आज़माया जा सके।",
        "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.": "कोई भी व्यक्ति जिसे भारत के किसी भी कानून के तहत भारत के बाहर किए गए अपराध के लिए आज़माया जाना हो, उसे इस संहिता के प्रावधानों के अनुसार उसी प्रकार दंडित किया जाएगा जैसे कि वह अपराध भारत में किया गया हो।",
        "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.": "धारा 3 यह प्रावधान करती है कि यदि भारत का कोई कानून बाहर किए गए अपराध को भारत में आजमाने योग्य बनाता है, तो अपराधी को भारतीय दंड संहिता के तहत उसी प्रकार दंडित किया जाएगा जैसे कि वह अपराध भारत में किया गया हो।",
        "This section extends the reach of Indian criminal law beyond territorial borders in specific circumstances.": "यह धारा विशिष्ट परिस्थितियों में भारतीय आपराधिक कानून की सीमा को क्षेत्रीय सीमाओं से परे बढ़ाती है।",
        "It applies only when another Indian law specifically provides for extraterritorial jurisdiction.": "यह केवल तभी लागू होती है जब कोई अन्य भारतीय कानून विशेष रूप से बाह्य क्षेत्रीय अधिकार क्षेत्र प्रदान करता है।",
        "This section does not itself create extraterritorial jurisdiction but relies on other laws to do so.": "यह धारा स्वयं बाह्य क्षेत्रीय अधिकार क्षेत्र नहीं बनाती, बल्कि ऐसा करने के लिए अन्य कानूनों पर निर्भर करती है।",
        //Section 4
        "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.": "यह धारा सीधे भारतीय न्यायालयों के अधिकार क्षेत्र को उन कुछ विशिष्ट अपराधों तक बढ़ाती है जो भारत के बाहर भारतीय नागरिकों द्वारा या भारतीय जहाजों या विमानों पर किए गए हों।",
        "The provisions of this Code apply also to any offence committed by— (1) any citizen of India in any place without and beyond India; (2) any person on any ship or aircraft registered in India wherever it may be; (3) any person in any place without and beyond India committing offence targeting a computer resource located in India. Explanation.—In this section— (a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code; (b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).": 
        "इस संहिता के प्रावधान निम्नलिखित अपराधों पर भी लागू होते हैं— (1) भारत के बाहर कहीं भी किसी भी स्थान पर भारतीय नागरिक द्वारा किया गया अपराध; (2) भारत में पंजीकृत किसी भी जहाज या विमान पर मौजूद कोई भी व्यक्ति द्वारा किया गया अपराध, चाहे वह जहाज या विमान कहीं भी हो; (3) भारत में स्थित कंप्यूटर संसाधन को निशाना बनाकर भारत के बाहर किसी भी स्थान पर किया गया अपराध। व्याख्या—इस धारा में— (क) 'अपराध' शब्द में प्रत्येक ऐसा कार्य शामिल है जो भारत के बाहर किया गया हो और यदि वह भारत में किया गया होता तो इस संहिता के अंतर्गत दंडनीय होता; (ख) 'कंप्यूटर संसाधन' का अर्थ सूचना प्रौद्योगिकी अधिनियम, 2000 (21/2000) की धारा 2 की उप-धारा (1) की उप-धारा (क) में दिया गया है।",
        "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.": 
        "धारा 4 सीधे तीन विशिष्ट परिस्थितियों में भारत के बाहर किए गए अपराधों पर क्षेत्रीय अधिकार स्थापित करती है: (1) विश्व में कहीं भी भारतीय नागरिकों द्वारा किए गए अपराध, (2) भारत में पंजीकृत जहाजों या विमानों पर कहीं भी किए गए अपराध, और (3) भारत में स्थित कंप्यूटर संसाधनों को निशाना बनाकर किए गए अपराध।",
        "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.": "धारा 3 के विपरीत, यह धारा बिना किसी अन्य कानून का उल्लेख किए सीधे बाह्य क्षेत्रीय अधिकार क्षेत्र बनाती है।",
        "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.": "व्याख्या में 'अपराध' की परिभाषा का अर्थ है कि यदि यह कृत्य भारत में किया गया होता, तो यह IPC के तहत दंडनीय होता।",
        "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrime concerns.": "कंप्यूटर संसाधनों को शामिल करने वाला संशोधन साइबर अपराध की चिंताओं को संबोधित करने के लिए सूचना प्रौद्योगिकी अधिनियम, 2000 के माध्यम से जोड़ा गया था।",
        //Section 5
        "This section preserves the operation of certain special laws that are not affected by the provisions of the IPC.": "यह धारा कुछ विशेष कानूनों के संचालन को सुरक्षित रखती है जो भारतीय दंड संहिता (IPC) के प्रावधानों से प्रभावित नहीं होते।",
        "Nothing in this Act shall affect the provisions of any Act for punishing mutiny and desertion of officers, soldiers, sailors or airmen in the service of the Government of India or the provisions of any special or local law.": "इस अधिनियम में ऐसा कुछ भी नहीं है जो भारत सरकार की सेवा में कार्यरत अधिकारियों, सैनिकों, नाविकों या वायुसैनिकों के विद्रोह और पलायन को दंडित करने वाले किसी अधिनियम के प्रावधानों या किसी विशेष या स्थानीय कानून के प्रावधानों को प्रभावित करता हो।",
        "Section 5 establishes that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.": "धारा 5 यह स्थापित करती है कि भारतीय दंड संहिता सैन्य अनुशासन से संबंधित विशेष कानूनों या अन्य विशेष या स्थानीय कानूनों को अप्रभावित रखती है। यह सामान्य दंड संहिता के बाहर विशेष विधानों की प्रभावशीलता को सुरक्षित रखती है।",
        "This section recognizes the need for specialized laws for certain contexts, particularly military discipline.": "यह धारा विशेष परिस्थितियों, विशेष रूप से सैन्य अनुशासन के लिए विशेष कानूनों की आवश्यकता को मान्यता देती है।",
        "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.": "यह सिद्धांत स्थापित करती है कि सामान्य कानून (IPC) विशेष कानूनों के साथ बिना उन्हें निरस्त किए सह-अस्तित्व में रह सकता है।",
        "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.": "'विशेष कानून' शब्द उन कानूनों को संदर्भित करता है जो विशिष्ट विषयों, व्यक्तियों या परिस्थितियों पर लागू होते हैं।",
        "The term 'local law' refers to laws applicable only to particular geographical areas.": "'स्थानीय कानून' शब्द उन कानूनों को संदर्भित करता है जो केवल विशिष्ट भौगोलिक क्षेत्रों पर लागू होते हैं।",
        // Section 6
        "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.": "यह धारा यह स्थापित करती है कि आईपीसी में दी गई परिभाषाएं स्वयं संहिता में निहित अपवादों के अधीन हैं।",
        "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.": "इस संहिता में प्रत्येक अपराध की परिभाषा, प्रत्येक दंडात्मक उपबंध और उनके उदाहरणों को 'सामान्य अपवाद' नामक अध्याय में निहित अपवादों के अधीन समझा जाएगा, भले ही वे अपवाद उन परिभाषाओं, दंडात्मक उपबंधों या उदाहरणों में दोहराए न गए हों।",
        "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.": "धारा 6 यह स्पष्ट करती है कि आईपीसी में दी गई सभी अपराधों की परिभाषाएं, दंडात्मक प्रावधान और उदाहरण अध्याय IV (सामान्य अपवाद) में उल्लिखित सामान्य अपवादों के अधीन हैं, भले ही उन अपवादों का प्रत्येक प्रावधान में अलग से उल्लेख न किया गया हो।",
        "This is a rule of interpretation that applies to the entire IPC.": "यह एक व्याख्या का नियम है जो पूरी आईपीसी पर लागू होता है।",
        "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.": "यह सुनिश्चित करता है कि अध्याय IV (सामान्य अपवाद) सभी अपराधों के लिए एक व्यापक ढांचा बनाता है।",
        "Without this section, each offense would need to explicitly reference all applicable exception": "इस धारा के बिना, प्रत्येक अपराध को सभी लागू अपवादों का स्पष्ट रूप से उल्लेख करना पड़ता।",
        // Section 7
        "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.": "यह धारा यह स्थापित करती है कि संहिता में एक बार परिभाषित किए गए शब्दों या अभिव्यक्तियों का उपयोग पूरे संहिता में समान अर्थ में किया जाएगा, जब तक कि किसी विपरीत मंशा का संकेत न हो।",
        "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.": "इस संहिता में किसी भी भाग में समझाई गई प्रत्येक अभिव्यक्ति का उपयोग संहिता के हर भाग में उसी व्याख्या के अनुसार किया जाता है।",
        "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.": "धारा 7 यह सुनिश्चित करती है कि आईपीसी में प्रयुक्त शब्दों या अभिव्यक्तियों का अर्थ पूरे संहिता में समान रहे। एक बार किसी शब्द या अभिव्यक्ति की व्याख्या हो जाने पर, जब तक विशेष रूप से अन्यथा न कहा गया हो, उसका वही अर्थ पूरे संहिता में लागू होता है।",
        "This is a rule of consistent interpretation that applies to the entire IPC.": "यह एक समान व्याख्या का नियम है जो पूरी आईपीसी पर लागू होता है।",
        "It prevents different interpretations of the same term in different sections of the Code.": "यह संहिता के विभिन्न खंडों में एक ही शब्द की अलग-अलग व्याख्याओं को रोकता है।",
        "It adds certainty and predictability to the application of criminal law.": "यह आपराधिक कानून के प्रयोग में निश्चितता और पूर्वानुमेयता को जोड़ता है।"
      },
      bn: {
        "This section defines the title of the Code and its territorial jurisdiction.": "এই ধারাটি সংহিতার শিরোনাম এবং এর আঞ্চলিক এখতিয়ার নির্ধারণ করে।",
        "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.": "এই আইনটিকে ভারতীয় দণ্ড সংহিতা বলা হবে এবং জম্মু ও কাশ্মীর রাজ্য ছাড়া সমগ্র ভারতে প্রযোজ্য হবে।",
        "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).": "ভারতীয় দণ্ড সংহিতা (IPC) জম্মু ও কাশ্মীর ব্যতীত সমগ্র ভারতে প্রযোজ্য, যার নিজস্ব পৃথক দণ্ড সংহিতা রয়েছে যা রণবীর দণ্ড সংহিতা (RPC) নামে পরিচিত।",
        "The IPC was originally enacted in 1860 during British colonial rule in India.": "IPC মূলত ১৮৬০ সালে ভারতীয় উপনিবেশিক শাসনের সময় প্রণীত হয়েছিল।",
        "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.": "২০১৯ সালে জম্মু ও কাশ্মীরের পুনর্গঠন এবং ধারা ৩৭০ এর অবলুপ্তির পর, জম্মু ও কাশ্মীরের উপর IPC-এর প্রয়োগ পরিবর্তিত হতে পারে।",
        "This section establishes the geographical jurisdiction of the code's applicability.": "এই ধারা সংহিতার প্রয়োগের ভৌগোলিক এখতিয়ার নির্ধারণ করে।",
        //Section 2
        "This section establishes the jurisdiction of IPC over offences committed within the territory of India.": "এই ধারা ভারতের সীমানার মধ্যে সংঘটিত অপরাধগুলির উপর IPC-এর অধিকার প্রতিষ্ঠা করে।",
        "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.": "ভারতের মধ্যে যে কোনো ব্যক্তি এই বিধির পরিপন্থী কাজ বা অবহেলা করলে, তিনি কেবলমাত্র এই বিধির অধীনেই দণ্ডনীয় হবেন।",
        "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.": "ধারা ২ অনুযায়ী, ভারতের সীমানার মধ্যে যে কেউ কোনো অপরাধ করলে, তিনি ভারতীয় দণ্ডবিধির অধীনে শাস্তিযোগ্য হবেন।",
        "This section establishes territorial jurisdiction for criminal offenses in India.": "এই ধারা ভারতীয় অপরাধের জন্য আঞ্চলিক এখতিয়ার প্রতিষ্ঠা করে।",
        "It applies to all persons within India regardless of nationality or citizenship.": "এটি ভারতের মধ্যে সকল ব্যক্তির উপর প্রযোজ্য, জাতীয়তা বা নাগরিকত্ব নির্বিশেষে।",
        "The term 'person' includes both natural persons (individuals) and legal persons (corporations).": "'ব্যক্তি' শব্দে প্রাকৃতিক ব্যক্তি (ব্যক্তি) এবং আইনগত ব্যক্তি (প্রতিষ্ঠান) উভয়ই অন্তর্ভুক্ত।",
        //Section 3
       "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.": "এই ধারা ভারতীয় আদালতের বিচারাধীন অঞ্চলে সম্প্রসারণ করে এমন কিছু অপরাধের ক্ষেত্রে যা ভারতে কোনো আইনের অধীনে বিচার করা যেতে পারে।",
       "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.": "ভারতের বাইরে সংঘটিত অপরাধের জন্য যেকোনো ভারতীয় আইনের অধীনে বিচারযোগ্য যে কোনো ব্যক্তি, এই কোডের বিধান অনুসারে সেই অপরাধের জন্য একই রকমভাবে শাস্তিযোগ্য হবে যেমনটি যদি অপরাধটি ভারতে সংঘটিত হত।",
       "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.": "ধারা ৩ বলছে যে যদি ভারতের কোনো আইন ভারতে সংঘটিত অপরাধের মতোই বিদেশে সংঘটিত অপরাধকে ভারতে বিচারযোগ্য করে তোলে, তবে দণ্ডপ্রাপ্ত ব্যক্তিকে ভারতীয় দণ্ডবিধি অনুযায়ী একইভাবে শাস্তি দেওয়া হবে।",
        "This section extends the reach of Indian criminal law beyond territorial borders in specific circumstances.": "এই ধারা নির্দিষ্ট পরিস্থিতিতে ভারতীয় অপরাধ আইনকে আঞ্চলিক সীমানার বাইরে প্রসারিত করে।", 
        "It applies only when another Indian law specifically provides for extraterritorial jurisdiction.": "এটি শুধুমাত্র তখন প্রযোজ্য যখন অন্য কোনো ভারতীয় আইন বিশেষভাবে বাহ্যিক এখতিয়ার প্রদান করে।",
        "This section does not itself create extraterritorial jurisdiction but relies on other laws to do so.": "এই ধারা নিজে বাহ্যিক এখতিয়ার তৈরি করে না, বরং অন্য আইনগুলির উপর নির্ভর করে।",
       //Section 4
        "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.": "এই ধারা ভারতীয় নাগরিকদের দ্বারা বা ভারতীয় জাহাজ বা বিমানগুলিতে সংঘটিত কিছু নির্দিষ্ট অপরাধের ক্ষেত্রে ভারতীয় আদালতের বিচারাধীন অঞ্চলকে সরাসরি সম্প্রসারণ করে।",
        "The provisions of this Code apply also to any offence committed by— (1) any citizen of India in any place without and beyond India; (2) any person on any ship or aircraft registered in India wherever it may be; (3) any person in any place without and beyond India committing offence targeting a computer resource located in India. Explanation.—In this section— (a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code; (b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).": "এই কোডের বিধানগুলি নিম্নলিখিত অপরাধগুলির ক্ষেত্রেও প্রযোজ্য: (1) ভারতের বাইরে এবং ভারতের বাইরে যে কোনো স্থানে ভারতীয় নাগরিক দ্বারা সংঘটিত অপরাধ; (2) ভারতের নিবন্ধিত যে কোনো জাহাজ বা বিমানে যে কোনো ব্যক্তি; (3) ভারতের বাইরে এবং ভারতের বাইরে যে কোনো স্থানে কম্পিউটার সম্পদকে লক্ষ্য করে অপরাধ সংঘটিত করা। ব্যাখ্যা: এই ধারায়— (ক) 'অপরাধ' শব্দটি ভারতের বাইরে সংঘটিত প্রতিটি কাজ অন্তর্ভুক্ত করে যা, যদি ভারতে সংঘটিত হত, এই কোডের অধীনে দণ্ডনীয় হত; (খ) 'কম্পিউটার সম্পদ' শব্দটি তথ্য প্রযুক্তি আইন, ২০০০ এর ধারা ২ এর উপ-ধারা (১) এর উপ-ধারা (ক) তে নির্ধারিত অর্থ বহন করে।",
        "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.":"ধারা ৪ সরাসরি তিনটি নির্দিষ্ট পরিস্থিতিতে ভারতের বাইরে সংঘটিত অপরাধের উপর অতিরিক্ত বিচারাধীন অঞ্চল প্রতিষ্ঠা করে: (১) বিশ্বের যেকোনো স্থানে ভারতীয় নাগরিকদের দ্বারা সংঘটিত অপরাধ, (২) বিশ্বের যেকোনো স্থানে ভারতীয় নিবন্ধিত জাহাজ বা বিমানে সংঘটিত অপরাধ, এবং (৩) ভারতের মধ্যে অবস্থিত কম্পিউটার সম্পদকে লক্ষ্য করে সংঘটিত অপরাধ।",
        "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.": "ধারা ৩ এর তুলনায়, এই ধারা সরাসরি বাহ্যিক বিচারাধীন অঞ্চল তৈরি করে যা অন্য আইনগুলির উল্লেখের প্রয়োজন হয় না।",
        "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.": "ব্যাখ্যায় 'অপরাধ' এর সংজ্ঞা মানে হল যে কাজটি যদি ভারতে সংঘটিত হত তবে এটি IPC-এর অধীনে দণ্ডনীয় হতে হবে।",
        "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrime concerns.": "কম্পিউটার সম্পদ অন্তর্ভুক্ত করার সংশোধনটি তথ্য প্রযুক্তি আইন, ২০০০ এর মাধ্যমে যোগ করা হয়েছিল যাতে সাইবার অপরাধের উদ্বেগগুলি সমাধান করা যায়।",
         //Section 5
        "This section preserves the operation of certain special laws that are not affected by the provisions of the IPC.": "এই ধারা কিছু বিশেষ আইনগুলির কার্যকারিতা সংরক্ষণ করে যা IPC-এর বিধান দ্বারা প্রভাবিত হয় না।",
        "Nothing in this Act shall affect the provisions of any Act for punishing mutiny and desertion of officers, soldiers, sailors or airmen in the service of the Government of India or the provisions of any special or local law.": "এই আইনটির মধ্যে এমন কিছু নেই যা ভারত সরকারের সেবায় নিযুক্ত কর্মকর্তাদের, সৈন্যদের, নাবিকদের বা বিমান বাহিনীর সদস্যদের বিদ্রোহ এবং পালানোর জন্য শাস্তি দেওয়ার জন্য কোনো আইনের বিধানকে প্রভাবিত করে বা কোনো বিশেষ বা স্থানীয় আইনের বিধানকে প্রভাবিত করে।",
        "Section 5 establishes that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.": "ধারা ৫ প্রতিষ্ঠা করে যে IPC সামরিক শৃঙ্খলা বা অন্যান্য বিশেষ বা স্থানীয় আইনগুলির সাথে সম্পর্কিত বিশেষ আইনগুলিকে অগ্রাহ্য করে না বা প্রভাবিত করে না। এটি সাধারণ অপরাধ কোডের বাইরে বিশেষ আইনগুলির কর্তৃত্ব সংরক্ষণ করে।",
        "This section recognizes the need for specialized laws for certain contexts, particularly military discipline.": "এই ধারা বিশেষ পরিস্থিতির জন্য বিশেষ আইনগুলির প্রয়োজনীয়তা স্বীকার করে, বিশেষ করে সামরিক শৃঙ্খলা।",
        "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.": "এটি প্রতিষ্ঠা করে যে সাধারণ আইন (IPC) বিশেষ আইনগুলির সাথে সহাবস্থান করতে পারে তাদের অগ্রাহ্য না করেই।",
        "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.": "'বিশেষ আইন' শব্দটি সেই আইনগুলিকে বোঝায় যা নির্দিষ্ট বিষয়, ব্যক্তি বা পরিস্থিতিতে প্রযোজ্য।",
        "The term 'local law' refers to laws applicable only to particular geographical areas.": "'স্থানীয় আইন' শব্দটি সেই আইনগুলিকে বোঝায় যা শুধুমাত্র নির্দিষ্ট ভৌগোলিক এলাকায় প্রযোজ্য।",
        //Section 6
        "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.": "এই ধারা স্থাপন করে যে আইপিসিতে দেওয়া সংজ্ঞাগুলি স্বয়ং বিধির মধ্যে থাকা ব্যতিক্রমগুলোর অধীন।",
        "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.": "এই সংহিতায় প্রতিটি অপরাধের সংজ্ঞা, প্রতিটি দণ্ডবিধান এবং প্রতিটি উদাহরণ 'সাধারণ ব্যতিক্রম' অধ্যায়ে অন্তর্ভুক্ত ব্যতিক্রমগুলোর অধীন বিবেচিত হবে, যদিও সেই ব্যতিক্রমগুলো ওই সংজ্ঞা, দণ্ডবিধান বা উদাহরণে পুনরাবৃত্ত না হয়।",
          "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.": "ধারা ৬ ব্যাখ্যা করে যে আইপিসির সব অপরাধ সংজ্ঞা, দণ্ডবিধান ও উদাহরণ অধ্যায় IV (সাধারণ ব্যতিক্রম)-এ বর্ণিত ব্যতিক্রমগুলোর অধীন, এমনকি যখন এই ব্যতিক্রমগুলো পৃথকভাবে উল্লেখ না থাকলেও।",
          "This is a rule of interpretation that applies to the entire IPC.": "এটি একটি ব্যাখ্যার নিয়ম যা পুরো আইপিসির ক্ষেত্রে প্রযোজ্য।",
          "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.": "এটি নিশ্চিত করে যে অধ্যায় IV (সাধারণ ব্যতিক্রম) সব অপরাধের জন্য একটি বিস্তৃত কাঠামো হিসেবে কাজ করে।",
          "Without this section, each offense would need to explicitly reference all applicable exception": "এই ধারা না থাকলে, প্রতিটি অপরাধের ক্ষেত্রে প্রযোজ্য সব ব্যতিক্রম আলাদাভাবে উল্লেখ করতে হতো।",
          //Section 7
          "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.": "এই ধারা স্থাপন করে যে সংহিতায় একবার সংজ্ঞায়িত কোন শব্দ বা অভিব্যক্তি সর্বত্র একই অর্থে ব্যবহৃত হবে, যদি না ভিন্ন কোনো উদ্দেশ্যের ইঙ্গিত থাকে।",
          "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.": "এই সংহিতার যেকোনো অংশে ব্যাখ্যা করা প্রতিটি অভিব্যক্তি সমগ্র সংহিতায় সেই ব্যাখ্যার সাথে সামঞ্জস্য রেখে ব্যবহৃত হয়।",
          "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.": "ধারা ৭ নিশ্চিত করে যে আইপিসির প্রতিটি পরিভাষার অর্থ সর্বত্র একরকম থাকবে। সংহিতার যেকোনো অংশে কোনো শব্দ বা অভিব্যক্তির ব্যাখ্যা বা সংজ্ঞা দেওয়া হলে, যতক্ষণ না অন্যভাবে উল্লেখ করা হয়, তা সর্বত্র একই অর্থে ব্যবহৃত হবে।",
          "This is a rule of consistent interpretation that applies to the entire IPC.": "এটি একটি অভিন্ন ব্যাখ্যার নিয়ম যা পুরো আইপিসির উপর প্রযোজ্য।",
          "It prevents different interpretations of the same term in different sections of the Code.": "এটি সংহিতার বিভিন্ন অংশে একই শব্দের বিভিন্ন ব্যাখ্যা হওয়া প্রতিরোধ করে।",
          "It adds certainty and predictability to the application of criminal law.": "এটি ফৌজদারি আইনের প্রয়োগে নিশ্চিততা ও পূর্বানুমানযোগ্যতা যোগ করে।"

      },
      mr: {
        "This section defines the title of the Code and its territorial jurisdiction.": "ही धारा संहितेचे शीर्षक आणि तिचे भौगोलिक अधिकार क्षेत्र निश्चित करते.",
        "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.": "या अधिनियमाला भारतीय दंड संहिता असे म्हणतात, आणि हे जम्मू आणि काश्मीर राज्य वगळता संपूर्ण भारतात लागू होईल.",
        "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).": "भारतीय दंड संहिता (IPC) जम्मू आणि काश्मीर वगळता संपूर्ण भारतात लागू होते, ज्याची स्वतःची स्वतंत्र दंड संहिता आहे जी रणबीर दंड संहिता (RPC) म्हणून ओळखली जाते.",
        "The IPC was originally enacted in 1860 during British colonial rule in India.": "IPC मूळतः १८६० मध्ये भारतातील ब्रिटिश उपनिवेशीय राजवटीच्या काळात लागू करण्यात आली होती.",
        "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.": "२०१९ मध्ये जम्मू आणि काश्मीरचे पुनर्गठन आणि कलम ३७० च्या रद्दीनंतर, जम्मू आणि काश्मीरवर IPC चा वापर बदलला असू शकतो.",
        "This section establishes the geographical jurisdiction of the code's applicability.": "ही धारा संहितेच्या लागू होण्याच्या भौगोलिक अधिकार क्षेत्राची स्थापना करते.",
      //Section 2
        "This section establishes the jurisdiction of IPC over offences committed within the territory of India.": "ही धारा भारताच्या सीमांमध्ये घडलेल्या गुन्ह्यांवर IPC चा अधिकार प्रस्थापित करते.",
        "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.": "भारताच्या सीमांमध्ये या संहितेच्या तरतुदींविरुद्ध कोणतेही कृत्य किंवा दुर्लक्ष करणाऱ्या प्रत्येक व्यक्तीस केवळ या संहितेनुसारच शिक्षा होईल.",
        "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.": "कलम २ नुसार, भारताच्या सीमांमध्ये कोणताही गुन्हा करणारी व्यक्ती भारतीय दंड संहितेनुसार शिक्षा पावेल.",
        "This section establishes territorial jurisdiction for criminal offenses in India.": "ही धारा भारतातील गुन्ह्यांसाठी भौगोलिक अधिकार क्षेत्र प्रस्थापित करते.",
        "It applies to all persons within India regardless of nationality or citizenship.": "हे भारतातील सर्व व्यक्तींवर लागू होते, त्यांच्या राष्ट्रीयत्व किंवा नागरिकत्वाची पर्वा न करता.",
        "The term 'person' includes both natural persons (individuals) and legal persons (corporations).": "'व्यक्ती' या शब्दात नैसर्गिक व्यक्ती (व्यक्तिगत) आणि कायदेशीर व्यक्ती (संस्थात्मक) दोन्ही समाविष्ट आहेत.",
        //Section 3
        "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.": "ही धारा भारतीय न्यायालयांच्या अधिकारक्षेत्राचा विस्तार करते ज्यामुळे भारताबाहेरील काही गुन्ह्यांवर भारतात कोणत्याही कायद्याखाली खटला चालू केला जाऊ शकतो.",
        "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.": "कोणत्याही भारतीय कायद्याने भारताबाहेर केलेल्या गुन्ह्यासाठी खटला चालविण्यास पात्र असलेल्या व्यक्तीस या संहितेच्या तरतुदीनुसार त्याच प्रकारे दंडित केले जाईल जसे की तो गुन्हा भारतात केला गेला असता.",
        "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.": "धारा ३ नुसार जर भारतातील कोणताही कायदा भारताबाहेरील गुन्ह्याला भारतात खटला चालवण्यायोग्य ठरवितो, तर गुन्हेगाराला भारतीय दंड संहितेनुसार त्या गुन्ह्याला भारतात केलेल्या गुन्ह्यासारखेच दंडित केले जाईल.",
        "This section extends the reach of Indian criminal law beyond territorial borders in specific circumstances.": "ही धारा विशिष्ट परिस्थितीत भारतीय गुन्हे कायद्याचा विस्तार भौगोलिक सीमांपलीकडे करते.",
        "It applies only when another Indian law specifically provides for extraterritorial jurisdiction.": "हे फक्त तेव्हा लागू होते जेव्हा दुसरा भारतीय कायदा विशेषतः बाह्य अधिकार क्षेत्र प्रदान करतो.",
        "This section does not itself create extraterritorial jurisdiction but relies on other laws to do so.": "ही धारा स्वतः बाह्य अधिकार क्षेत्र निर्माण करत नाही, परंतु ते करण्यासाठी इतर कायद्यांवर अवलंबून असते.",
        //Section 4
        "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.": "ही धारा भारतीय न्यायालयांच्या अधिकारक्षेत्राचा विस्तार करते ज्यामुळे भारताबाहेरील काही विशिष्ट गुन्ह्यांवर भारतीय नागरिकांनी किंवा भारतीय जहाजांवर किंवा विमानांवर केलेले गुन्हे भारतात खटला चालविण्यासाठी येऊ शकतात.",
        "The provisions of this Code apply also to any offence committed by— (1) any citizen of India in any place without and beyond India; (2) any person on any ship or aircraft registered in India wherever it may be; (3) any person in any place without and beyond India committing offence targeting a computer resource located in India. Explanation.—In this section— (a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code; (b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).": "या संहितेच्या तरतुदी खालीलप्रमाणे कोणत्याही गुन्ह्यावरही लागू होतात— (1) भारताच्या बाहेर कोणत्याही ठिकाणी भारतीय नागरिकाने केलेला गुन्हा; (2) भारतात नोंदणीकृत कोणत्याही जहाजावर किंवा विमानावर असलेल्या व्यक्तीने केलेला गुन्हा, जरी तो जहाज किंवा विमान कुठेही असो; (3) भारताच्या बाहेर कोणत्याही ठिकाणी असलेल्या व्यक्तीने भारतातील संगणक संसाधनावर लक्ष्य ठेवून केलेला गुन्हा. स्पष्टीकरण.—या धारेत— (क) 'गुन्हा' हा शब्द भारताबाहेर केलेल्या प्रत्येक कृत्याला समाविष्ट करतो, जे भारतात केल्यास या संहितेनुसार दंडनीय असेल; (ख) 'संगणक संसाधन' याचा अर्थ माहिती तंत्रज्ञान अधिनियम, २००० (२१/२०००) च्या कलम २ च्या उप-कलम (१) च्या उप-कलम (क) मध्ये दिलेला आहे.",
        "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.":"धारा ४ थेट भारताबाहेर केलेल्या गुन्ह्यांवर तीन विशिष्ट परिस्थितींमध्ये क्षेत्रीय अधिकार प्रस्थापित करते: (१) जगभरात कुठेही भारतीय नागरिकांनी केलेले गुन्हे, (२) जगभरात कुठेही भारतीय नोंदणीकृत जहाजांवर किंवा विमानांवर केलेले गुन्हे, आणि (३) भारतातील संगणक संसाधनांवर लक्ष्य ठेवून केलेले गुन्हे.",
        "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.": "धारा ३ च्या तुलनेत, ही धारा इतर कायद्यांचा संदर्भ न घेता थेट बाह्य अधिकार क्षेत्र निर्माण करते.",
        "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.": "स्पष्टीकरणातील 'गुन्हा' ची व्याख्या म्हणजे कृत्य भारतात केल्यास ते IPC अंतर्गत दंडनीय असावे लागेल.",
        "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrime concerns.": "संगणक संसाधनांचा समावेश करणारा सुधारणा माहिती तंत्रज्ञान अधिनियम, २००० द्वारे सायबर गुन्हेगारीच्या चिंतेवर उपाय म्हणून जोडला गेला.",
        //Section 5
        "This section preserves the operation of certain special laws that are not affected by the provisions of the IPC.": "ही धारा काही विशेष कायद्यांच्या कार्यप्रणालीचे संरक्षण करते जे IPC च्या तरतुदींनी प्रभावित होत नाहीत.",
        "Nothing in this Act shall affect the provisions of any Act for punishing mutiny and desertion of officers, soldiers, sailors or airmen in the service of the Government of India or the provisions of any special or local law.": "या अधिनियमात असे काहीही नाही जे भारत सरकारच्या सेवेत असलेल्या अधिकाऱ्यांचे, सैनिकांचे, नौदलाचे किंवा वायुदलाचे बंड आणि पलायन यांना शिक्षा देणाऱ्या कोणत्याही कायद्याच्या तरतुदींवर परिणाम करेल किंवा कोणत्याही विशेष किंवा स्थानिक कायद्याच्या तरतुदींवर परिणाम करेल.",
        "Section 5 establishes that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.": "धारा ५ IPC ला सैन्य शिस्त किंवा इतर विशेष किंवा स्थानिक कायद्यांशी संबंधित विशेष कायद्यांना अतिक्रमण किंवा प्रभावित करत नाही हे प्रस्थापित करते. हे सामान्य गुन्हेगारी कोडच्या बाहेर विशेष कायद्यांच्या अधिकाराचे संरक्षण करते.",
        "This section recognizes the need for specialized laws for certain contexts, particularly military discipline.": "ही धारा विशिष्ट संदर्भांसाठी विशेष कायद्यांची आवश्यकता मान्य करते, विशेषतः सैन्य शिस्तीच्या बाबतीत.",
        "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.": "हे प्रस्थापित करते की सामान्य कायदा (IPC) विशेष कायद्यांसह सह-अस्तित्वात असू शकतो त्यांना अतिक्रमण न करता.",
        "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.": "'विशेष कायदा' हा शब्द विशिष्ट विषय, व्यक्ती किंवा परिस्थितींवर लागू होणाऱ्या कायद्यांना संदर्भित करतो.",
        "The term 'local law' refers to laws applicable only to particular geographical areas.": "'स्थानिक कायदा' हा शब्द केवळ विशिष्ट भौगोलिक क्षेत्रांवर लागू होणाऱ्या कायद्यांना संदर्भित करतो.",
        //Section 6
            "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.": "ही धारा हे स्थापित करते की भारतीय दंड संहितेमधील व्याख्या संहितेमध्येच नमूद केलेल्या अपवादांच्या अधीन असतात.",
            "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.": "या संहितेमध्ये प्रत्येक अपराधाची व्याख्या, प्रत्येक दंडात्मक तरतूद आणि त्या संदर्भातील उदाहरणे 'सामान्य अपवाद' या शीर्षक असलेल्या प्रकरणामधील अपवादांच्या अधीन समजली जातील, जरी हे अपवाद त्या व्याख्या, दंडात्मक तरतूद किंवा उदाहरणामध्ये स्पष्टपणे नमूद केलेले नसले तरीही.",
            "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.": "कलम ६ स्पष्ट करते की भारतीय दंड संहितेमधील सर्व अपराध व्याख्या, दंडात्मक तरतुदी आणि उदाहरणे या सर्वांवर अध्याय IV (सामान्य अपवाद) मध्ये नमूद केलेले सामान्य अपवाद लागू होतात, जरी त्या तरतुदींमध्ये हे अपवाद विशिष्टपणे नमूद केलेले नसले तरीही.",
            "This is a rule of interpretation that applies to the entire IPC.": "ही एक व्याख्येची नियम आहे जी संपूर्ण भारतीय दंड संहितेवर लागू होते.",
            "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.": "हे सुनिश्चित करते की अध्याय IV (सामान्य अपवाद) सर्व अपराधांसाठी एक व्यापक चौकट म्हणून कार्य करतो.",
            "Without this section, each offense would need to explicitly reference all applicable exception": "ही धारा नसती तर प्रत्येक अपराधासाठी सर्व लागू असलेल्या अपवादांचा स्पष्ट उल्लेख करावा लागला असता.",
            //Section 7
            "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.": "ही धारा हे निश्चित करते की एकदा संहितेमध्ये व्याख्यायित केलेली अभिव्यक्ती संपूर्ण संहितेमध्ये त्याच अर्थाने वापरली जाईल, जोपर्यंत कोणतीही विरुद्ध उद्दिष्ट स्पष्ट होत नाही.",
            "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.": "या संहितेच्या कोणत्याही भागात स्पष्ट केलेली प्रत्येक अभिव्यक्ती संहितेच्या प्रत्येक भागात त्याच अर्थाने वापरली जाते.",
            "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.": "कलम ७ हे सुनिश्चित करते की संपूर्ण भारतीय दंड संहितेमध्ये परिभाषांची एकसंधता राहील. एकदा एखादी संज्ञा किंवा अभिव्यक्ती संहितेच्या कोणत्याही भागात स्पष्ट किंवा व्याख्यायित केली गेली की, ती संपूर्ण संहितेत त्याच अर्थाने वापरली जाईल, जोपर्यंत अन्यथा स्पष्टपणे सांगितले गेलेले नसेल.",
            "This is a rule of consistent interpretation that applies to the entire IPC.": "हा एकसंध व्याख्येचा नियम आहे जो संपूर्ण भारतीय दंड संहितेवर लागू होतो.",
            "It prevents different interpretations of the same term in different sections of the Code.": "हे संहितेच्या विविध कलमांमध्ये एकाच संज्ञेच्या विविध व्याख्यांना रोखते.",
            "It adds certainty and predictability to the application of criminal law.": "हे फौजदारी कायद्याच्या अंमलबजावणीमध्ये निश्चितता आणि पूर्वअंदाजिता निर्माण करते."
  

      },
      kn: {
        "This section defines the title of the Code and its territorial jurisdiction.": "ಈ ವಿಭಾಗವು ಸಂಹಿತೆಯ ಶೀರ್ಷಿಕೆ ಮತ್ತು ಅದರ ಭೂಪ್ರದೇಶೀಯ ನ್ಯಾಯವಿಧಾನವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ.",
        "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.": "ಈ ಅಧಿನಿಯಮವನ್ನು ಭಾರತೀಯ ದಂಡ ಸಂಹಿತೆ ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ ಮತ್ತು ಇದು ಜಮ್ಮು ಮತ್ತು ಕಾಶ್ಮೀರ ರಾಜ್ಯವನ್ನು ಹೊರತುಪಡಿಸಿ ಭಾರತದ ಸಂಪೂರ್ಣ ಭಾಗದಲ್ಲಿ ವ್ಯಾಪಿಸುತ್ತದೆ.",
        "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).": "ಭಾರತೀಯ ದಂಡ ಸಂಹಿತೆ (IPC) ಜಮ್ಮು ಮತ್ತು ಕಾಶ್ಮೀರವನ್ನು ಹೊರತುಪಡಿಸಿ ಭಾರತದಾದ್ಯಂತ ಅನ್ವಯಿಸುತ್ತದೆ, ಇದಕ್ಕೆ ತನ್ನದೇ ಆದ ಪ್ರತ್ಯೇಕ ದಂಡ ಸಂಹಿತೆ ಇದೆ, ಇದನ್ನು ರಣಬೀರ್ ದಂಡ ಸಂಹಿತೆ (RPC) ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ.",
        "The IPC was originally enacted in 1860 during British colonial rule in India.": "IPC ಅನ್ನು ಮೂಲತಃ 1860 ರಲ್ಲಿ ಭಾರತದಲ್ಲಿ ಬ್ರಿಟಿಷ್ ಉಪನಿವೇಶಿಕ ಆಡಳಿತದ ಸಮಯದಲ್ಲಿ ಜಾರಿಗೆ ತರಲಾಯಿತು.",
        "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.": "2019 ರಲ್ಲಿ ಜಮ್ಮು ಮತ್ತು ಕಾಶ್ಮೀರದ ಪುನರ್ ಸಂಘಟನೆಯ ನಂತರ ಮತ್ತು ಕಲಂ 370 ರ ರದ್ದಾತ್ಮಕತೆಗೆ, IPC ಯ ಜಮ್ಮು ಮತ್ತು ಕಾಶ್ಮೀರಕ್ಕೆ ಅನ್ವಯವು ಬದಲಾಗಿದೆ.",
        "This section establishes the geographical jurisdiction of the code's applicability.": "ಈ ವಿಭಾಗವು ಸಂಹಿತೆಯ ಅನ್ವಯದ ಭೌಗೋಲಿಕ ನ್ಯಾಯವಿಧಾನವನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ.",
        //Section 2
        "This section establishes the jurisdiction of IPC over offences committed within the territory of India.": "ಈ ವಿಭಾಗವು ಭಾರತದಲ್ಲಿ ನಡೆದ ಅಪರಾಧಗಳ ಮೇಲೆ IPC ಯು ಹೊಂದಿರುವ ಅಧೀನವನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ.",
        "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.": "ಭಾರತದೊಳಗಿನ ವ್ಯಕ್ತಿಯು ಈ ಸಂಹಿತೆಗೆ ವಿರುದ್ಧವಾಗಿ ಯಾವುದೇ ಕೃತ್ಯ ಅಥವಾ ತಪ್ಪನ್ನು ಮಾಡಿದರೆ, ಅವನು ಕೇವಲ ಈ ಸಂಹಿತೆಯಡಿ ಶಿಕ್ಷೆಗೆ ಒಳಪಡುತ್ತಾನೆ.",
        "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.": "ಭಾರತದ ಭೌಗೋಳಿಕ ಸೀಮೆಗಳ ಒಳಗಿನ ಅಪರಾಧಗಳನ್ನು ಮಾಡುವ ಪ್ರತಿಯೊಬ್ಬರೂ ಭಾರತೀಯ ದಂಡ ಸಂಹಿತೆಯ ಪ್ರಕಾರ ಶಿಕ್ಷೆಗೆ ಒಳಪಡುವರು ಎಂದು ಸೆಕ್ಷನ್ 2 ಸ್ಥಾಪಿಸುತ್ತದೆ.",
        "This section establishes territorial jurisdiction for criminal offenses in India.": "ಭಾರತದಲ್ಲಿ ಅಪರಾಧಗಳಿಗಾಗಿ ಭೌಗೋಲಿಕ ನ್ಯಾಯವಿಧಾನವನ್ನು ಈ ವಿಭಾಗವು ಸ್ಥಾಪಿಸುತ್ತದೆ.",
        "It applies to all persons within India regardless of nationality or citizenship.": "ಭಾರತದಲ್ಲಿ ಎಲ್ಲಾ ವ್ಯಕ್ತಿಗಳಿಗೆ, ಅವರ ರಾಷ್ಟ್ರೀಯತೆ ಅಥವಾ ನಾಗರಿಕತೆ ಏನಾಗಲಿ, ಈ ವಿಭಾಗ ಅನ್ವಯಿಸುತ್ತದೆ.",
        "The term 'person' includes both natural persons (individuals) and legal persons (corporations).": "'ವ್ಯಕ್ತಿಯು' ಎಂಬ ಪದವು ನೈಸರ್ಗಿಕ ವ್ಯಕ್ತಿಗಳನ್ನು (ವೈಯಕ್ತಿಕ) ಮತ್ತು ಕಾನೂನು ವ್ಯಕ್ತಿಗಳನ್ನು (ಸಂಸ್ಥೆಗಳು) ಎರಡನ್ನೂ ಒಳಗೊಂಡಿದೆ.",
        //Section 3
        "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.": "ಈ ವಿಭಾಗವು ಭಾರತದ ಹೊರಗಡೆ ಸಂಭವಿಸಿದ ಕೆಲವು ಅಪರಾಧಗಳನ್ನು ಭಾರತದ ನ್ಯಾಯಾಲಯಗಳ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿಗೆ ವಿಸ್ತರಿಸುತ್ತದೆ, ಅವುಗಳನ್ನು ಯಾವುದೇ ಕಾನೂನಿನಡಿ ಭಾರತದಲ್ಲಿ ವಿಚಾರಣೆ ನಡೆಸಬಹುದು.",
        "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.": "ಭಾರತದ ಹೊರಗಡೆ ನಡೆದ ಅಪರಾಧಕ್ಕಾಗಿ ಯಾವುದೇ ಭಾರತೀಯ ಕಾನೂನಿನಡಿ ವಿಚಾರಣೆ ಹೊಂದಿರುವ ವ್ಯಕ್ತಿ, ಈ ಸಂಹಿತೆಯ ನಿಯಮಗಳ ಪ್ರಕಾರ, ಆ ಅಪರಾಧವು ಭಾರತದಲ್ಲಿ ನಡೆದಂತೆ ಶಿಕ್ಷಿಸಲಾಗುವುದು.",
        "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.": "ಧಾರಾ 3 ಪ್ರಕಾರ, ಭಾರತದಲ್ಲಿ ಯಾವುದೇ ಕಾನೂನು ಹೊರಗಿನ ಅಪರಾಧವನ್ನು ಭಾರತದಲ್ಲಿ ವಿಚಾರಣೆ ಮಾಡುವಂತೆ ಮಾಡಿದ್ದರೆ, ಅಪರಾಧಿ ಐಪಿಸಿಯಡಿ ಅದೇ ರೀತಿಯಲ್ಲಿ ಶಿಕ್ಷೆಗೆ ಒಳಗಾಗುತ್ತಾರೆ.",
        "This section establishes the principle of extraterritorial jurisdiction, allowing Indian courts to try certain offenses committed outside India.": "ಈ ವಿಭಾಗವು ಭಾರತೀಯ ನ್ಯಾಯಾಲಯಗಳಿಗೆ ಭಾರತದಿಂದ ಹೊರಗಿನ ಕೆಲವು ಅಪರಾಧಗಳನ್ನು ವಿಚಾರಣೆ ಮಾಡುವ ಅಧಿಕಾರವನ್ನು ನೀಡುತ್ತದೆ.",
        "It applies to offenses committed by Indian citizens or offenses that can be tried under Indian law even if they occur outside India.": "ಭಾರತೀಯ ನಾಗರಿಕರು ಮಾಡಿದ ಅಪರಾಧಗಳು ಅಥವಾ ಭಾರತದಿಂದ ಹೊರಗಿನ ಸ್ಥಳದಲ್ಲಿ ನಡೆದರೂ ಭಾರತೀಯ ಕಾನೂನಿನಡಿ ವಿಚಾರಣೆ ಮಾಡಬಹುದಾದ ಅಪರಾಧಗಳಿಗೆ ಇದು ಅನ್ವಯಿಸುತ್ತದೆ.",
        "The section does not specify the types of offenses but implies that they must be punishable under Indian law.": "ಈ ವಿಭಾಗವು ಅಪರಾಧಗಳ ಪ್ರಕಾರವನ್ನು ವಿವರಿಸುವುದಿಲ್ಲ ಆದರೆ ಅವು ಭಾರತೀಯ ಕಾನೂನಿನಡಿ ಶಿಕ್ಷಾರ್ಹವಾಗಿರಬೇಕು ಎಂದು ಸೂಚಿಸುತ್ತದೆ.",
        //Section 4
        "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.": "ಈ ವಿಭಾಗವು ಭಾರತೀಯ ನಾಗರಿಕರು ಅಥವಾ ಭಾರತೀಯ ನೌಕೆಗಳು ಅಥವಾ ವಿಮಾನಗಳಲ್ಲಿ ನಡೆದ ಕೆಲವು ನಿರ್ದಿಷ್ಟ ಅಪರಾಧಗಳ ಮೇಲೆ ಭಾರತೀಯ ನ್ಯಾಯಾಲಯಗಳ ಅಧೀನವನ್ನು ನೇರವಾಗಿ ವಿಸ್ತರಿಸುತ್ತದೆ.",
        "The provisions of this Code apply also to any offence committed by— (1) any citizen of India in any place without and beyond India; (2) any person on any ship or aircraft registered in India wherever it may be; (3) any person in any place without and beyond India committing offence targeting a computer resource located in India. Explanation.—In this section— (a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code; (b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).": "ಈ ಸಂಹಿತೆಯ ನಿಯಮಗಳು ಈ ಕೆಳಗಿನ ಅಪರಾಧಗಳಿಗೆ ಸಹ ಅನ್ವಯಿಸುತ್ತವೆ— (1) ಭಾರತದಿಂದ ಹೊರಗಿನ ಯಾವುದೇ ಸ್ಥಳದಲ್ಲಿ ಭಾರತೀಯ ನಾಗರಿಕನಿಂದ ನಡೆದ ಅಪರಾಧ; (2) ಭಾರತದಲ್ಲಿ ನೋಂದಾಯಿತ ಯಾವುದೇ ನೌಕೆ ಅಥವಾ ವಿಮಾನದಲ್ಲಿ ಇರುವ ವ್ಯಕ್ತಿಯಿಂದ ನಡೆದ ಅಪರಾಧ; (3) ಭಾರತದಿಂದ ಹೊರಗಿನ ಯಾವುದೇ ಸ್ಥಳದಲ್ಲಿ ಭಾರತದಲ್ಲಿರುವ ಕಂಪ್ಯೂಟರ್ ಸಂಪತ್ತುಗಳನ್ನು ಗುರಿಯಾಗಿಸುವ ಅಪರಾಧ. ವಿವರಣೆ: ಈ ವಿಭಾಗದಲ್ಲಿ— (a) 'ಅಪರಾಧ' ಎಂಬ ಪದವು ಭಾರತದಿಂದ ಹೊರಗಿನ ಎಲ್ಲಾ ಕೃತ್ಯಗಳನ್ನು ಒಳಗೊಂಡಿದೆ, ಅದು ಭಾರತದಲ್ಲಿ ನಡೆದರೆ ಈ ಸಂಹಿತೆಯ ಪ್ರಕಾರ ಶಿಕ್ಷಾರ್ಹವಾಗುತ್ತದೆ; (b) 'ಕಂಪ್ಯೂಟರ್ ಸಂಪತ್ತು' ಎಂಬ ಪದವು ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ ಅಧಿನಿಯಮ, 2000 ರ ಸೆಕ್ಷನ್ 2 ರ ಉಪ-ಸೆಕ್ಷನ್ 1 ರ ಕ್ಲಾಜ್ (k) ನಲ್ಲಿ ನೀಡಿರುವ ಅರ್ಥವನ್ನು ಹೊಂದಿರುತ್ತದೆ.",
        "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.": "ಧಾರಾ 4 ನೇರವಾಗಿ ಭಾರತದಿಂದ ಹೊರಗಿನ ಅಪರಾಧಗಳ ಮೇಲೆ ಮೂರು ನಿರ್ದಿಷ್ಟ ಪರಿಸ್ಥಿತಿಗಳಲ್ಲಿ ವ್ಯಾಪ್ತಿಯನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ: (1) ವಿಶ್ವಾದ್ಯಾಂತ ಭಾರತೀಯ ನಾಗರಿಕರಿಂದ ನಡೆದ ಅಪರಾಧಗಳು, (2) ವಿಶ್ವಾದ್ಯಾಂತ ಭಾರತೀಯ ನೋಂದಣಿಯ ನೌಕೆಗಳು ಅಥವಾ ವಿಮಾನಗಳಲ್ಲಿ ನಡೆದ ಅಪರಾಧಗಳು, ಮತ್ತು (3) ಭಾರತದಲ್ಲಿರುವ ಕಂಪ್ಯೂಟರ್ ಸಂಪತ್ತುಗಳನ್ನು ಗುರಿಯಾಗಿಸುವ ಅಪರಾಧಗಳು.",
        "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.": "ಧಾರಾ 3 ಗೆ ಹೋಲಿಸಿದರೆ, ಈ ವಿಭಾಗವು ಇತರ ಕಾನೂನುಗಳಿಗೆ ಉಲ್ಲೇಖವಿಲ್ಲದೆ ನೇರವಾಗಿ ವ್ಯಾಪ್ತಿಯನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ.",
        "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrimes and offenses targeting digital assets in India.": "ಭಾರತದಲ್ಲಿ ಡಿಜಿಟಲ್ ಆಸ್ತಿ ಗುರಿಯಾಗಿರುವ ಸೈಬರ್ ಅಪರಾಧಗಳು ಮತ್ತು ಅಪರಾಧಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ ಅಧಿನಿಯಮ, 2000 ಮೂಲಕ ಕಂಪ್ಯೂಟರ್ ಸಂಪತ್ತುಗಳನ್ನು ಒಳಗೊಂಡ ತಿದ್ದುಪಡಿ ಸೇರಿಸಲಾಗಿದೆ.",
        "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.": "ವಿವರಣೆಯಲ್ಲಿ 'ಅಪರಾಧ' ಎಂಬ ಪದದ ವ್ಯಾಖ್ಯಾನವು, ಭಾರತದಲ್ಲಿ ನಡೆದರೆ, ಆ ಕೃತ್ಯವು IPC ಯ ಪ್ರಕಾರ ಶಿಕ್ಷಾರ್ಹವಾಗಿರಬೇಕು ಎಂದು ಅರ್ಥೈಸುತ್ತದೆ.",

        //Section 5
        "This section preserves the operation of certain special laws that are not affected by the provisions of the IPC.": "ಈ ವಿಭಾಗವು IPC ಯ ನಿಯಮಗಳಿಂದ ಪ್ರಭಾವಿತವಾಗದ ಕೆಲವು ವಿಶೇಷ ಕಾನೂನುಗಳ ಕಾರ್ಯಚಟುವಟಿಕೆಯನ್ನು ಉಳಿಸುತ್ತದೆ.",
        "Nothing in this Act shall affect the provisions of any Act for punishing mutiny and desertion of officers, soldiers, sailors or airmen in the service of the Government of India or the provisions of any special or local law.": "ಈ ಅಧಿನಿಯಮದಲ್ಲಿ ಯಾವುದೇ ವಿಷಯವು ಭಾರತ ಸರ್ಕಾರದ ಸೇವೆಯಲ್ಲಿ ಇರುವ ಅಧಿಕಾರಿಗಳು, ಸೈನಿಕರು, ನೌಕಾಪಡೆಯವರು ಅಥವಾ ವಾಯುಪಡೆಯವರು ಬಂಡವಾಳ ಮತ್ತು ತ್ಯಾಗವನ್ನು ಶಿಕ್ಷಿಸುವ ಯಾವುದೇ ಕಾನೂನಿನ ನಿಯಮಗಳನ್ನು ಅಥವಾ ಯಾವುದೇ ವಿಶೇಷ ಅಥವಾ ಸ್ಥಳೀಯ ಕಾನೂನಿನ ನಿಯಮಗಳನ್ನು ಪ್ರಭಾವಿತ ಮಾಡುವುದಿಲ್ಲ.",
        "Section 5 establishes that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.": "ಧಾರಾ 5 IPC ಸಾಮಾನ್ಯ ಅಪರಾಧ ಸಂಹಿತೆಯ ಹೊರಗಿನ ವಿಶೇಷ ಕಾನೂನುಗಳ ಅಧಿಕಾರವನ್ನು ಉಳಿಸುತ್ತದೆ ಮತ್ತು ಸೇನಾ ಶಿಸ್ತಿನ ಅಥವಾ ಇತರ ವಿಶೇಷ ಅಥವಾ ಸ್ಥಳೀಯ ಕಾನೂನುಗಳ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುವುದಿಲ್ಲ.",
        "This section recognizes the need for specialized laws for certain contexts, particularly military discipline.": "ಈ ವಿಭಾಗವು ವಿಶೇಷ ಸಂದರ್ಭಗಳಿಗೆ, ವಿಶೇಷವಾಗಿ ಸೇನಾ ಶಿಸ್ತಿಗೆ, ವಿಶೇಷ ಕಾನೂನುಗಳ ಅಗತ್ಯವನ್ನು ಒಪ್ಪುತ್ತದೆ.",
        "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.": "ಸಾಮಾನ್ಯ ಕಾನೂನು (IPC) ವಿಶೇಷ ಕಾನೂನುಗಳೊಂದಿಗೆ ಮೀರಿಸದೆ ಸಹಜವಾಗಿ ಇರಬಹುದು ಎಂಬ ತತ್ವವನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ.",
        "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.": "ವಿಶೇಷ ಕಾನೂನು ಎಂಬ ಪದವು ನಿರ್ದಿಷ್ಟ ವಿಷಯಗಳು, ವ್ಯಕ್ತಿಗಳು ಅಥವಾ ಪರಿಸ್ಥಿತಿಗಳಿಗೆ ಅನ್ವಯಿಸುವ ಕಾನೂನನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
        "The term 'local law' refers to laws applicable only to particular geographical areas.": "ಸ್ಥಳೀಯ ಕಾನೂನು ಎಂಬ ಪದವು ನಿರ್ದಿಷ್ಟ ಭೌಗೋಲಿಕ ಪ್ರದೇಶಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುವ ಕಾನೂನನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
        //Section 6
    "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.": "ಈ ವಿಭಾಗವು ಐಪಿಸಿ ಯಲ್ಲಿ ನೀಡಲಾದ ವ್ಯಾಖ್ಯಾನಗಳು ಸ್ವತಃ ಸಂಹಿತೆಯಲ್ಲಿಯೇ ಒಳಗೊಂಡಿರುವ ವಿನಾಯಿತಿಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ ಎಂಬುದನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ.",
    "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.": "ಈ ಸಂಹಿತೆಯಲ್ಲಿ ಪ್ರತಿಯೊಂದು ಅಪರಾಧದ ವ್ಯಾಖ್ಯಾನ, ಪ್ರತಿಯೊಂದು ದಂಡಾತ್ಮಕ ವಿಧಿ ಮತ್ತು ಪ್ರತಿಯೊಂದು ಉದಾಹರಣೆ 'ಸಾಮಾನ್ಯ ವಿನಾಯಿತಿಗಳು' ಎಂಬ ಅಧ್ಯಾಯದಲ್ಲಿ ಒಳಗೊಂಡಿರುವ ವಿನಾಯಿತಿಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ ಎಂಬುದಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬೇಕು, ಈ ವಿನಾಯಿತಿಗಳು ಆ ವ್ಯಾಖ್ಯಾನ, ದಂಡಾತ್ಮಕ ವಿಧಿ ಅಥವಾ ಉದಾಹರಣೆಯಲ್ಲಿ ಪುನಃ ಉಲ್ಲೇಖಿಸಲ್ಪಟ್ಟಿಲ್ಲದಿದ್ದರೂ ಸಹ.",
    "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.": "ವಿಭಾಗ 6 ಐಪಿಸಿ ಯಲ್ಲಿ ನೀಡಲಾದ ಎಲ್ಲಾ ಅಪರಾಧಗಳ ವ್ಯಾಖ್ಯಾನಗಳು, ದಂಡಾತ್ಮಕ ವಿಧಿಗಳು ಮತ್ತು ಉದಾಹರಣೆಗಳು ಅಧ್ಯಾಯ IV (ಸಾಮಾನ್ಯ ವಿನಾಯಿತಿಗಳು) ಯಲ್ಲಿ ವಿವರಿಸಲಾದ ಸಾಮಾನ್ಯ ವಿನಾಯಿತಿಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ ಎಂಬುದನ್ನು ಸ್ಪಷ್ಟಪಡಿಸುತ್ತದೆ, ಈ ವಿನಾಯಿತಿಗಳು ವೈಯಕ್ತಿಕ ವಿಧಿಗಳಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಉಲ್ಲೇಖಿಸಲ್ಪಟ್ಟಿಲ್ಲದಿದ್ದರೂ ಸಹ.",
    "This is a rule of interpretation that applies to the entire IPC.": "ಇದು ಸಂಪೂರ್ಣ ಐಪಿಸಿ ಗೆ ಅನ್ವಯಿಸುವ ವ್ಯಾಖ್ಯಾನದ ನಿಯಮವಾಗಿದೆ.",
    "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.": "ಇದು ಅಧ್ಯಾಯ IV (ಸಾಮಾನ್ಯ ವಿನಾಯಿತಿಗಳು) ಎಲ್ಲಾ ಅಪರಾಧಗಳಿಗೆ ಒಟ್ಟು ಚೌಕಟ್ಟಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವುದನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.",
    "Without this section, each offense would need to explicitly reference all applicable exception": "ಈ ವಿಭಾಗವಿಲ್ಲದೆ, ಪ್ರತಿಯೊಂದು ಅಪರಾಧವು ಅನ್ವಯಿಸುವ ಎಲ್ಲಾ ವಿನಾಯಿತಿಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಉಲ್ಲೇಖಿಸಬೇಕಾಗುತ್ತದೆ.",
    //Section 7
    "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.": "ಈ ವಿಭಾಗವು ಸಂಹಿತೆಯಲ್ಲಿ ಒಮ್ಮೆ ವ್ಯಾಖ್ಯಾನಿಸಲಾದ ಪದಗಳು ಎಲ್ಲೆಡೆ ಒಂದೇ ಅರ್ಥದಲ್ಲಿ ಬಳಸಲ್ಪಡುತ್ತವೆ ಎಂಬುದನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ, ವಿರುದ್ಧ ಉದ್ದೇಶವಿಲ್ಲದಿದ್ದರೆ.",
    "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.": "ಈ ಸಂಹಿತೆಯ ಯಾವುದೇ ಭಾಗದಲ್ಲಿ ವಿವರಿಸಲಾದ ಪ್ರತಿಯೊಂದು ಪದವು, ಆ ವಿವರಣೆಯ ಅನುಸಾರವಾಗಿ ಸಂಹಿತೆಯ ಎಲ್ಲ ಭಾಗಗಳಲ್ಲಿ ಬಳಸಲ್ಪಡುತ್ತದೆ.",
    "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.": "ವಿಭಾಗ 7 ಐಪಿಸಿ ಯಲ್ಲಿ ಪದಗಳ ಅರ್ಥದಲ್ಲಿ ಸತತತೆಯನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ. ಒಮ್ಮೆ ಪದ ಅಥವಾ ಪದಬಳಕೆ ಸಂಹಿತೆಯ ಯಾವುದೇ ಭಾಗದಲ್ಲಿ ವಿವರಿಸಲಾದರೆ, ಅದು ಎಲ್ಲೆಡೆ ಅದೇ ಅರ್ಥದಲ್ಲಿ ಅನ್ವಯಿಸುತ್ತದೆ, ವಿಶೇಷವಾಗಿ ಬೇರೆ ರೀತಿಯಲ್ಲಿ ಹೇಳಲಾಗದಿದ್ದರೆ.",
    "This is a rule of consistent interpretation that applies to the entire IPC.": "ಇದು ಸಂಪೂರ್ಣ ಐಪಿಸಿ ಗೆ ಅನ್ವಯಿಸುವ ಸತತ ವ್ಯಾಖ್ಯಾನದ ನಿಯಮವಾಗಿದೆ.",
    "It prevents different interpretations of the same term in different sections of the Code.": "ಇದು ಸಂಹಿತೆಯ ವಿಭಿನ್ನ ವಿಭಾಗಗಳಲ್ಲಿ ಒಂದೇ ಪದಕ್ಕೆ ವಿಭಿನ್ನ ವ್ಯಾಖ್ಯಾನಗಳನ್ನು ತಡೆಯುತ್ತದೆ.",
    "It adds certainty and predictability to the application of criminal law.": "ಇದು ಅಪರಾಧ ಶಾಸ್ತ್ರದ ಅನ್ವಯದಲ್ಲಿ ಖಚಿತತೆ ಮತ್ತು ಪೂರ್ವಾನುಮಾನಿತೆಯನ್ನು ಸೇರಿಸುತ್ತದೆ."
 

      },
      gu: {
        "This section defines the title of the Code and its territorial jurisdiction.": "આ વિભાગ સંહિતાનું શીર્ષક અને તેના પ્રદેશ અધિકારક્ષેત્રને વ્યાખ્યાયિત કરે છે.",
        "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.": "આ અધિનિયમને ભારતીય દંડ સંહિતા કહેવામાં આવશે, અને તે જમ્મુ અને કાશ્મીર રાજ્ય સિવાય સમગ્ર ભારતમાં લાગુ પડશે.",
        "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).": "ભારતીય દંડ સંહિતા (IPC) જમ્મુ અને કાશ્મીર સિવાય સમગ્ર ભારતમાં લાગુ પડે છે, જેની પોતાની અલગ દંડ સંહિતા છે જેને રણબીર દંડ સંહિતા (RPC) તરીકે ઓળખવામાં આવે છે.",
        "The IPC was originally enacted in 1860 during British colonial rule in India.": "IPC મૂળ 1860 માં ભારતમાં બ્રિટિશ ઉપનિવેશકાળ દરમિયાન બનાવવામાં આવી હતી.",
        "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.": "2019 માં જમ્મુ અને કાશ્મીરનું પુનર્ગઠન અને કલમ 370 ની રદબાતલ પછી, IPC નો જમ્મુ અને કાશ્મીર પર લાગુ પડવાની સ્થિતિ બદલાઈ શકે છે.",
        "This section establishes the geographical jurisdiction of the code's applicability.": "આ કલમ સંહિતાની લાગુ પડતી ભૌગોલિક અધિકારક્ષેત્રને સ્થાપિત કરે છે.",
        //Section 2
        "This section establishes the jurisdiction of IPC over offences committed within the territory of India.": "આ કલમ ભારતની સીમાઓમાં થયેલા ગુનાઓ પર IPC નો અધિકારક્ષેત્ર સ્થાપિત કરે છે.",
        "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.": "ભારતમાં જે કોઈ વ્યક્તિ આ સંહિતાની જોગવાઈઓના વિરુદ્ધ કોઈ કૃત્ય કરે છે અથવા કૃત્ય કરવામાં નિષ્ફળ જાય છે, તો તે વ્યક્તિ માત્ર આ સંહિતાના અનુસંધાનમાં જ દંડ માટે જવાબદાર થશે.",
        "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.": "કલમ 2 એ નિર્ધારિત કરે છે કે ભારતની ભૌગોલિક સીમાઓની અંદર ગુનો કરનાર કોઈપણ વ્યક્તિ ભારતીય દંડ સંહિતાની જોગવાઈઓ હેઠળ દંડનિય રહેશે.",
        "This section establishes territorial jurisdiction for criminal offenses in India.": "આ કલમ ભારતમાં ગુનાઓ માટેના પ્રદેશ અધિકારક્ષેત્રને સ્થાપિત કરે છે.",
        "It applies to all persons within India regardless of nationality or citizenship.": "ಭಾರತದಲ್ಲಿ ಎಲ್ಲಾ ವ್ಯಕ್ತಿಗಳಿಗೆ, ಅವರ ರಾಷ್ಟ್ರೀಯತೆ ಅಥವಾ ನಾಗರಿಕತೆ ಏನಾಗಲಿ, ಈ ವಿಭಾಗ ಅನ್ವಯಿಸುತ್ತದೆ.",
        "The phrase 'within India' includes the entire geographical area of India, including its territorial waters and airspace.": "ભારતની અંદર' શબ્દસમૂહમાં ભારતનો સમગ્ર ભૌગોલિક વિસ્તાર, જેમાં તેની સીમાવાર પાણી અને આકાશ પણ શામેલ છે, સમાવિષ્ટ છે.", 
        //Section 3
         "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.": "આ કલમ ભારતીય કોર્ટોના અધિકાર ક્ષેત્રને એવા કેટલાક ગુનાઓ સુધી વિસ્તરે છે જે ભારતની બહાર કરવામાં આવ્યા હોય અને જેની અહીં કોઈપણ કાયદા હેઠળ તપાસ થઈ શકે.",
         "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.": "કોઈપણ વ્યક્તિ જેને ભારતીય કાયદા મુજબ ભારતની બહાર થયેલા ગુનાની તપાસ માટે જવાબદાર ઠેરવવામાં આવે છે, તેને આ સંહિતા હેઠળ તેવી જ રીતે દંડિત કરવામાં આવશે જેમ કે તે ગુનો ભારતની અંદર થયો હોય.",
         "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.": "કલમ ૩ જણાવે છે કે જો ભારતમાં કોઈ કાયદો ભારતની બહાર થયેલા ગુનાને અહીં તપાસ માટે લાયક બનાવે તો આરોપીને ભારતીય દંડ સંહિતા મુજબ તે જ રીતે દંડિત કરવામાં આવશે જેમ કે ગુનો ભારતની અંદર થયો હોય.",
          "This section establishes the principle of extraterritorial jurisdiction, allowing Indian courts to try certain offenses committed outside India.": "આ કલમ ભારતની બહાર કરવામાં આવેલા કેટલાક ગુનાઓની તપાસ માટે ભારતીય કોર્ટોને અધિકાર આપે છે.",
          "It applies to offenses committed by Indian citizens or offenses that can be tried under Indian law even if they occur outside India.": "આ કલમ ભારતીય નાગરિકો દ્વારા કરવામાં આવેલા ગુનાઓ અથવા ભારતની બહાર થયેલા ગુનાઓને પણ લાગુ પડે છે, જો તે ભારતીય કાયદા હેઠળ તપાસ લાયક હોય.",
          "The section does not specify the types of offenses but implies that they must be punishable under Indian law.": "આ કલમ ગુનાઓના પ્રકારોને સ્પષ્ટ રીતે નિર્દિષ્ટ નથી કરતી, પરંતુ તે સૂચવે છે કે તે ગુનાઓ ભારતીય કાયદા હેઠળ દંડનિય હોવા જોઈએ.",
        //Section 4
          "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.": "આ કલમ ભારતીય નાગરિકો દ્વારા અથવા ભારતીય જહાજો અથવા વિમાન પર કરવામાં આવેલા કેટલાક નિર્ધારિત ગુનાઓ માટે ભારતીય કોર્ટોના અધિકારક્ષેત્રને સીધા વિસ્તારે છે.",
          "The provisions of this Code apply also to any offence committed by— (1) any citizen of India in any place without and beyond India; (2) any person on any ship or aircraft registered in India wherever it may be; (3) any person in any place without and beyond India committing offence targeting a computer resource located in India. Explanation.—In this section— (a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code; (b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).": "આ સંહિતાની જોગવાઈઓ પણ નીચેના ગુનાઓ પર લાગુ પડે છે— (1) ભારતની બહાર અને બહારના કોઈપણ સ્થળે ભારતીય નાગરિક દ્વારા કરવામાં આવેલ ગુનો; (2) ભારતની અંદર નોંધાયેલ કોઈપણ જહાજ અથવા વિમાન પર કોઈપણ વ્યક્તિ દ્વારા કરવામાં આવેલ ગુનો; (3) ભારતની બહાર અને બહારના કોઈપણ સ્થળે ભારતની અંદર આવેલા કમ્પ્યુટર સંસાધનને લક્ષ્ય બનાવતી ગુનો કરનાર વ્યક્તિ. وضاحت: આ કલમમાં— (a) 'ગુનો' શબ્દનો અર્થ એ છે કે ભારતની બહાર કરવામાં આવેલ દરેક કૃત્ય, જે ભારતની અંદર કરવામાં આવે તો આ સંહિતા હેઠળ દંડનીય હશે; (b) 'કમ્પ્યુટર સંસાધન' શબ્દનો અર્થ માહિતી ટેક્નોલોજી અધિનિયમ, 2000 (21/2000) ના કલમ 2 ના ઉપ-કલમ 1 ના કલમ (k) માં આપેલ અર્થને અનુરૂપ હશે.",
          "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.": "કલમ 4 સીધા રીતે ભારતની બહાર થયેલા ગુનાઓ પર ત્રણ નિર્ધારિત પરિસ્થિતિઓમાં અધિકારક્ષેત્ર સ્થાપિત કરે છે: (1) વિશ્વમાં ક્યાંય પણ ભારતીય નાગરિકો દ્વારા કરવામાં આવેલા ગુનાઓ, (2) વિશ્વમાં ક્યાંય પણ ભારતીય નોંધણીવાળા જહાજો અથવા વિમાન પર કરવામાં આવેલા ગુનાઓ, અને (3) ભારતની અંદર આવેલા કમ્પ્યુટર સંસાધનને લક્ષ્ય બનાવતી ગુનાઓ.",
          "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.": "કલમ 3 ની તુલનામાં, આ કલમ અન્ય કાયદાઓનો ઉલ્લેખ કર્યા વિના સીધા રીતે અધિકારક્ષેત્ર સ્થાપિત કરે છે.",
          "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrimes and offenses targeting digital assets in India.": "કમ્પ્યુટર સંસાધનોને સમાવિષ્ટ કરનારી સુધારો માહિતી ટેક્નોલોજી અધિનિયમ, 2000 દ્વારા કરવામાં આવ્યો હતો, જે ભારતની ડિજિટલ સંપત્તિઓને લક્ષ્ય બનાવતી સાયબર ગુનાઓ અને ગુનાઓને સંભાળવા માટે છે.",
          "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.": "وضاحتમાં 'ગુનો' શબ્દનો અર્થ એ છે કે તે કૃત્ય ભારતની અંદર કરવામાં આવે તો IPC હેઠળ દંડનિય હોવું જોઈએ.",

        //Section 5
        "This section preserves the operation of certain special laws that are not affected by the provisions of the IPC.": "આ કલમ IPC ની જોગવાઈઓથી પ્રભાવિત ન થતી કેટલીક વિશેષ કાનૂનીઓની કામગીરીને જાળવે છે.",
        "Nothing in this Act shall affect the provisions of any Act for punishing mutiny and desertion of officers, soldiers, sailors or airmen in the service of the Government of India or the provisions of any special or local law.": "આ અધિનિયમમાં કોઈપણ બાબત ભારત સરકારની સેવા માં રહેલા અધિકારીઓ, સૈનિકો, નૌકાપતિઓ અથવા વાયુસેનાના કર્મચારીઓના બંડવાળ અને ત્યાગને દંડિત કરવા માટેના કાયદાની જોગવાઈઓ અથવા કોઈપણ વિશેષ અથવા સ્થાનિક કાયદાની જોગવાઈઓને અસર કરશે નહીં.",
        "Section 5 establishes that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.": "કલમ 5 એ નિર્ધારિત કરે છે કે IPC સૈન્ય શિસ્ત અથવા અન્ય વિશેષ અથવા સ્થાનિક કાયદાઓને સંભાળતી વિશેષ કાયદાઓને પ્રભાવિત નહીં કરે. તે સામાન્ય દંડ સંહિતાની બહાર વિશેષ કાયદાની સત્તાને જાળવે છે.",
        "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.": "તે નિર્ધારિત કરે છે કે સામાન્ય કાયદો (IPC) વિશેષ કાયદાઓ સાથે સહઅસ્તિત્વ ધરાવી શકે છે અને તેમને પ્રભાવિત ન કરી શકે.",
        "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.": "વિશેષ કાનૂન એ એવા કાયદાઓને સંકેત આપે છે જે નિર્ધારિત વિષયો, વ્યક્તિઓ અથવા પરિસ્થિતિઓ પર લાગુ પડે છે.",
        "The term 'local law' refers to laws applicable only to particular geographical areas.": "સ્થાનિક કાનૂન એ એવા કાયદાઓને સંકેત આપે છે જે ફક્ત નિર્ધારિત ભૂગોળીય વિસ્તારો પર લાગુ પડે છે.",
      //Section 6
    "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.": "આ વિભાગ સ્થાપિત કરે છે કે આઈપીસીમાં આપેલી વ્યાખ્યાઓ સંહિતામાં જ સમાવિષ્ટ છૂટછાટોને આધિન છે.",
    "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.": "આ સંહિતામાં દરેક ગુનાની વ્યાખ્યા, દરેક દંડાત્મક જોગવાઈ અને દરેક ઉદાહરણ 'સામાન્ય છૂટછાટો' નામના અધ્યાયમાં સમાવિષ્ટ છૂટછાટોને આધિન સમજવામાં આવશે, ભલે આ છૂટછાટો તે વ્યાખ્યા, દંડાત્મક જોગવાઈ અથવા ઉદાહરણમાં પુનરાવૃત્તિ ન કરવામાં આવી હોય.",
    "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.": "વિભાગ 6 સ્પષ્ટ કરે છે કે આઈપીસીમાં આપેલી તમામ ગુનાઓની વ્યાખ્યાઓ, દંડાત્મક જોગવાઈઓ અને ઉદાહરણો અધ્યાય IV (સામાન્ય છૂટછાટો) માં દર્શાવેલી સામાન્ય છૂટછાટોને આધિન છે, ભલે આ છૂટછાટો વ્યક્તિગત જોગવાઈઓમાં સ્પષ્ટ રીતે ઉલ્લેખિત ન હોય.",
    "This is a rule of interpretation that applies to the entire IPC.": "આ સમગ્ર આઈપીસી પર લાગુ પડતો વ્યાખ્યા નિયમ છે.",
    "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.": "આ સુનિશ્ચિત કરે છે કે અધ્યાય IV (સામાન્ય છૂટછાટો) તમામ ગુનાઓ માટે વ્યાપક માળખા તરીકે કાર્ય કરે છે.",
    "Without this section, each offense would need to explicitly reference all applicable exception": "આ વિભાગ વિના, દરેક ગુનાને લાગુ પડતી તમામ છૂટછાટોનો સ્પષ્ટ ઉલ્લેખ કરવો પડશે.",
    //Section 7
    "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.": "આ વિભાગ સ્થાપિત કરે છે કે સંહિતામાં એકવાર વ્યાખ્યાયિત કરેલા શબ્દોનો ઉપયોગ સમગ્ર સંહિતામાં સમાન અર્થમાં કરવામાં આવશે, જો વિરુદ્ધ ઇરાદો સ્પષ્ટ ન થાય.",
    "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.": "આ સંહિતાના કોઈપણ ભાગમાં સમજાવવામાં આવેલ દરેક અભિવ્યક્તિનો ઉપયોગ સંહિતાના દરેક ભાગમાં તે સમજણ મુજબ કરવામાં આવે છે.",
    "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.": "વિભાગ 7 સુનિશ્ચિત કરે છે કે આઈપીસી માં ઉપયોગમાં લેવાતા શબ્દોનો અર્થ સમગ્ર સંહિતામાં સમાન રહે. એકવાર કોઈ શબ્દ અથવા અભિવ્યક્તિ સંહિતાના કોઈપણ ભાગમાં સમજાવવામાં આવે, તો તે શબ્દ જ્યાં પણ આવે ત્યાં તે જ અર્થ લાગુ પડે છે, જો ખાસ કરીને અન્યથા ન જણાવવામાં આવે.",
    "This is a rule of consistent interpretation that applies to the entire IPC.": "આ સમગ્ર આઈપીસી પર લાગુ પડતો સંગ્રહિત વ્યાખ્યા નિયમ છે.",
    "It prevents different interpretations of the same term in different sections of the Code.": "આ સંહિતાના વિવિધ વિભાગોમાં એક જ શબ્દની વિવિધ વ્યાખ્યાઓને અટકાવે છે.",
    "It adds certainty and predictability to the application of criminal law.": "આ ગુનાહિત કાયદાના અમલમાં નિશ્ચિતતા અને અનુમાનક્ષમતા ઉમેરે છે."
        },
      te: {
        "This section defines the title of the Code and its territorial jurisdiction.": "ఈ విభాగం కోడ్ యొక్క శీర్షిక మరియు దాని ప్రాంతీయ అధికార పరిధిని నిర్వచిస్తుంది.",
        "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.": "ఈ చట్టాన్ని భారతీయ శిక్షాస్మృతి అని పిలుస్తారు, మరియు ఇది జమ్మూ మరియు కాశ్మీర్ రాష్ట్రాన్ని మినహాయించి భారతదేశం అంతటా వర్తిస్తుంది.",
        "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).": "భారతీయ శిక్షాస్మృతి (IPC) జమ్మూ మరియు కాశ్మీర్‌ను మినహాయించి భారతదేశం అంతటా వర్తిస్తుంది, జమ్మూ మరియు కాశ్మీర్‌కు తన స్వంత శిక్షాస్మృతి ఉంది, దీనిని రణబీర్ శిక్షాస్మృతి (RPC) అని పిలుస్తారు.",
        "The IPC was originally enacted in 1860 during British colonial rule in India.": "భారతదేశంలో బ్రిటిష్ వలస పాలన సమయంలో 1860లో భారతీయ దండవిధాన నియమావళి (IPC) మొదటిసారి అమలులోకి వచ్చింది.",
        "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.": "2019లో జమ్మూ కాశ్మీర్ పునర్వ్యవస్థీకరణ మరియు ఆర్టికల్ 370 రద్దు అనంతరం, IPC జమ్మూ కాశ్మీర్‌లో అమలులో ఉన్న తీరులో మార్పులు జరిగి ఉండవచ్చు.",
        "This section establishes the geographical jurisdiction of the code's applicability.": "ఈ విభాగం కోడ్ వర్తించే భౌగోళిక పరిధిని స్థిరపరుస్తుంది.",
         //Section 2
        "This section establishes the jurisdiction of IPC over offences committed within the territory of India.": "ఈ విభాగం భారత దేశ సరిహద్దులలో జరిగిన నేరాలపై IPC యొక్క అధికార పరిధిని స్థాపిస్తుంది.",
        "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.": "భారత దేశంలో ఈ కోడ్‌కు విరుద్ధంగా ఏదైనా చర్య లేదా తప్పిదం చేసిన ప్రతిఒక్కరూ ఈ కోడ్ ప్రకారం శిక్షకు గురవుతారు, ఇతరత్రా కాదు.",
        "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.": "విభాగం 2 ప్రకారం, భారత దేశ పరిమితులలో నేరం చేసిన ఎవరైనా భారతీయ దండ సర్వసాధారణ నిబంధనల ప్రకారం శిక్షించబడతారు.",
        "This section establishes territorial jurisdiction for criminal offenses in India.": "ఈ సెక్షన్ భారతదేశంలో నేరాలకు సంబంధించి భౌగోళిక అధికార పరిధిని స్థాపిస్తుంది.",
        "It applies to all persons within India regardless of nationality or citizenship.": "ఇది జాతీయత లేదా పౌరసత్వానికి సంబంధం లేకుండా భారతదేశంలో ఉన్న ప్రతి వ్యక్తికి వర్తిస్తుంది.",
        "The term 'person' includes both natural persons (individuals) and legal persons (corporations).": "'వ్యక్తి' అనే పదం సహజ వ్యక్తులకే కాకుండా చట్టబద్ధమైన సంస్థలు (కార్పొరేషన్లు)ని కూడా కలిగి ఉంటుంది.",
        "The words 'and not otherwise' indicate that if an act is not made punishable under the IPC, no punishment can be awarded for it under this Code.": "'మరేమీ కాదు' అనే పదాలు, ఒక కార్యం IPC ప్రకారం శిక్షార్హంగా లేనట్లయితే దానికి శిక్ష విధించలేమని సూచిస్తాయి.",
         //Section 3
        "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.": "ఈ విభాగం భారతీయ కోర్టుల అధికారాన్ని భారత దేశం బయట చేసిన కొన్ని నేరాల వరకు విస్తరిస్తుంది, వాటిని ఏ భారతీయ చట్టం కింద అయినా భారతదేశంలో విచారించవచ్చు.",
        "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.": "భారతదేశం బయట జరిగిన నేరానికి ఏ భారతీయ చట్టం ప్రకారం విచారణకు అర్హత కలిగిన వ్యక్తి, ఈ కోడ్ నిబంధనల ప్రకారం, ఆ నేరం భారతదేశంలో జరిగినట్లే శిక్షించబడతాడు.",
        "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.": "విభాగం 3 ప్రకారం, భారతదేశంలో వెలుపల జరిగిన నేరాన్ని భారతదేశంలో విచారించగల చట్టం ఉన్నట్లయితే, నేరస్తుడిని IPC ప్రకారం ఆ నేరం భారతదేశంలో జరిగినట్లే శిక్షిస్తారు.",
        "This section extends the reach of Indian criminal law beyond territorial borders in specific circumstances.": "ఈ సెక్షన్ నిర్దిష్ట సందర్భాలలో భారతీయ క్రిమినల్ చట్టాల పరిమితిని దేశ హద్దులకుపైగా విస్తరిస్తుంది.",
        "It applies only when another Indian law specifically provides for extraterritorial jurisdiction.": "ఇది కేవలం మరొక భారతీయ చట్టం స్పష్టంగా విదేశీ అధికార పరిధిని అందించినప్పుడు మాత్రమే వర్తిస్తుంది.",
        "This section does not itself create extraterritorial jurisdiction but relies on other laws to do so.": "ఈ సెక్షన్ స్వయంగా బాహ్య అధికార పరిధిని సృష్టించదు, కానీ ఇతర చట్టాల ఆధారంపై ఉంటుంది.",
         //Section 4
        "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.": "ఈ విభాగం భారతీయ న్యాయస్థానాల అధికారాన్ని భారతీయ పౌరులు లేదా భారతీయ నౌకలు లేదా విమానాలలో జరిగిన కొన్ని ప్రత్యేక నేరాలపై నేరుగా విస్తరిస్తుంది.",
        "The provisions of this Code apply also to any offence committed by— (1) any citizen of India in any place without and beyond India; (2) any person on any ship or aircraft registered in India wherever it may be; (3) any person in any place without and beyond India committing offence targeting a computer resource located in India. Explanation.—In this section— (a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code; (b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).": "ఈ కోడ్ యొక్క నిబంధనలు కూడా ఈ క్రింది నేరాలకు వర్తిస్తాయి— (1) భారతదేశం వెలుపల మరియు దాటిన ఏ ప్రదేశంలో అయినా భారతీయ పౌరుడు చేసిన నేరం; (2) భారతదేశంలో నమోదైన ఏ నౌక లేదా విమానంలో ఉన్న వ్యక్తి చేసిన నేరం; (3) భారతదేశం వెలుపల మరియు దాటిన ఏ ప్రదేశంలో అయినా భారతదేశంలో ఉన్న కంప్యూటర్ వనరులను లక్ష్యంగా చేసుకుని చేసిన నేరం. వివరణ: ఈ విభాగంలో— (a) 'నేరం' అనే పదం భారతదేశం వెలుపల జరిగిన ప్రతి చర్యను సూచిస్తుంది, ఇది భారతదేశంలో జరిగితే ఈ కోడ్ ప్రకారం శిక్షించబడుతుంది; (b) 'కంప్యూటర్ వనరు' అనే పదానికి సమాచార సాంకేతిక చట్టం, 2000 (21/2000) యొక్క సెక్షన్ 2 యొక్క ఉప-సెక్షన్ 1 లోని క్లాజ్ (k) లో ఇచ్చిన అర్థం ఉంటుంది.",
        "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.": "విభాగం 4 నేరుగా భారతదేశం వెలుపల జరిగిన నేరాలపై మూడు ప్రత్యేక పరిస్థితుల్లో అధికారం స్థాపిస్తుంది: (1) ప్రపంచంలో ఎక్కడైనా భారతీయ పౌరులు చేసిన నేరాలు, (2) ప్రపంచంలో ఎక్కడైనా భారతీయ నమోదు ఉన్న నౌకలు లేదా విమానాలలో జరిగిన నేరాలు, మరియు (3) భారతదేశంలో ఉన్న కంప్యూటర్ వనరులను లక్ష్యంగా చేసుకుని చేసిన నేరాలు.",
        "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.": "సెక్షన్ 3కి భిన్నంగా, ఈ సెక్షన్ ఇతర చట్టాల ప్రకారం కాకుండా స్వయంగా బాహ్య అధికార పరిధిని సృష్టిస్తుంది.",
        "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.": "వివరణలోని 'నేరం' అనే నిర్వచనం, ఆ చర్య భారత్‌లో జరిగితే IPC ప్రకారం శిక్షార్హంగా ఉండాలి అని సూచిస్తుంది.",
        "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrime concerns.": "సైబర్ నేరాలపై దృష్టి సారిస్తూ, కంప్యూటర్ వనరులు సంబంధించిన సవరణను 2000లో ఇన్ఫర్మేషన్ టెక్నాలజీ చట్టం ద్వారా చేర్చారు.",
         //Section 5
        "This section preserves the operation of certain special laws that are not affected by the provisions of the IPC.": "ఈ విభాగం IPC యొక్క నిబంధనలపై ప్రభావం చూపని కొన్ని ప్రత్యేక చట్టాల కార్యకలాపాన్ని నిలబెడుతుంది.",
        "Nothing in this Act shall affect the provisions of any Act for punishing mutiny and desertion of officers, soldiers, sailors or airmen in the service of the Government of India or the provisions of any special or local law.": "ఈ చట్టంలో ఉన్న ఏదైనా అంశం భారత ప్రభుత్వ సేవలో ఉన్న అధికారులు, సైనికులు, నౌకాదళాలు లేదా వైమానిక సిబ్బంది యొక్క తిరుగుబాటు మరియు త్యాగాన్ని శిక్షించడానికి చట్టం యొక్క నిబంధనలను లేదా ఏ ప్రత్యేక లేదా స్థానిక చట్టం యొక్క నిబంధనలను ప్రభావితం చేయదు.",
        "Section 5 establishes that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.": "విభాగం 5 నిర్ధారిస్తుంది कि IPC సైనిక శిక్షణ లేదా ఇతర ప్రత్యేక లేదా స్థానిక చట్టాలను నిర్వహించే ప్రత్యేక చట్టాలను ప్రభావితం చేయదు. ఇది సాధారణ నేర కోడ్ వెలుపల ప్రత్యేక చట్టాల అధికారాన్ని నిలబెడుతుంది.",
        "This section recognizes the need for specialized laws for certain contexts, particularly military discipline.": "ఈ సెక్షన్ కొన్ని సందర్భాలలో, ముఖ్యంగా సైనిక క్రమశిక్షణకు ప్రత్యేక చట్టాల అవసరాన్ని గుర్తిస్తుంది.",
        "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.": "ఇది సాధారణ చట్టం (IPC) ప్రత్యేక చట్టాలను తొలగించకుండా వాటితో పాటు పనిచేయవచ్చని సూచిస్తుంది.",
        "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.": "'ప్రత్యేక చట్టం' అనే పదం నిర్దిష్ట అంశాలు, వ్యక్తులు లేదా పరిస్థితులపై వర్తించే చట్టాలను సూచిస్తుంది.",
        "The term 'local law' refers to laws applicable only to particular geographical areas.": "'ప్రాంతీయ చట్టం' అనే పదం ప్రత్యేక భౌగోళిక ప్రాంతాల్లో మాత్రమే వర్తించే చట్టాలను సూచిస్తుంది.",
      // Section 6
    "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.": "ఈ విభాగం ఐపీసీలో ఉన్న నిర్వచనాలు కోడ్‌లోనే ఉన్న మినహాయింపులకు లోబడి ఉంటాయని స్థిరపరుస్తుంది.",
    "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.": "ఈ కోడ్‌లో ప్రతి నేర నిర్వచనం, ప్రతి శిక్షా నిబంధన మరియు వాటి ఉదాహరణలు 'సాధారణ మినహాయింపులు' అనే అధ్యాయంలో పేర్కొన్న మినహాయింపులకు లోబడి ఉంటాయని అర్థం చేసుకోవాలి, ఈ మినహాయింపులు వాటి నిర్వచనాలలో, శిక్షా నిబంధనల్లో లేదా ఉదాహరణల్లో తిరిగి పేర్కొనబడకపోయినా సరే.",
    "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.": "ఐపీసీలోని నేరాల నిర్వచనలు, శిక్షా నిబంధనలు మరియు ఉదాహరణలు అన్నీ కూడా అధ్యాయం IV (సాధారణ మినహాయింపులు) లో పేర్కొన్న మినహాయింపులకు లోబడి ఉంటాయని సెక్షన్ 6 స్పష్టంగా తెలియజేస్తుంది, ఈ మినహాయింపులు ప్రత్యక్షంగా పేర్కొనబడకపోయినప్పటికీ.",
    "This is a rule of interpretation that applies to the entire IPC.": "ఇది మొత్తం ఐపీసీకి వర్తించే వ్యాఖ్యాన నియమం.",
    "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.": "ఇది అన్ని నేరాల కోసం అధ్యాయం IV (సాధారణ మినహాయింపులు) ఓ సమగ్ర నిర్మాణంగా పని చేస్తుందనే విషయంలో నిశ్చయతను కలిగిస్తుంది.",
    "Without this section, each offense would need to explicitly reference all applicable exception": "ఈ విభాగం లేకపోతే, ప్రతి నేరం వర్తించే అన్ని మినహాయింపులను స్పష్టంగా సూచించాల్సి వచ్చేది.",
    //Section 7
    "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.": "కోడ్‌లో ఒకసారి నిర్వచించబడిన పదాలు, విరుద్ధ ఉద్దేశం కనిపించకపోతే, అంతటా అదే అర్థంలో ఉపయోగించబడతాయి అని ఈ సెక్షన్ స్థిరపరుస్తుంది.",
    "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.": "ఈ కోడ్‌లో ఏ భాగంలోనైనా వివరిస్తే, ఆ పదం అదే అర్థంతో కోడ్‌లోని అన్ని భాగాల్లో ఉపయోగించబడుతుంది.",
    "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.": "ఐపీసీ అంతటా పదాలకు అర్థం ఒకేలా ఉండేలా సెక్షన్ 7 భద్రపరుస్తుంది. ఒక పదం లేదా పదబంధం కోడ్‌లో ఎక్కడైనా నిర్వచించబడినప్పుడు, వేరుగా పేర్కొనబడకపోతే, అదే అర్థం అక్కడికక్కడ వర్తిస్తుంది.",
    "This is a rule of consistent interpretation that applies to the entire IPC.": "ఇది మొత్తం ఐపీసీకి వర్తించే స్థిరమైన వ్యాఖ్యాన నిబంధన.",
    "It prevents different interpretations of the same term in different sections of the Code.": "కోడ్‌లోని వేర్వేరు సెక్షన్లలో ఒకే పదానికి వేర్వేరు అర్థాలను నిరోధిస్తుంది.",
    "It adds certainty and predictability to the application of criminal law.": "దీనివల్ల క్రిమినల్ లా‌ను వర్తింపజేయడంలో ఖచ్చితత్వం మరియు అంచనావిధానాన్ని కలిగిస్తుంది."


      },
      ta: {
         //Section 1
        "This section defines the title of the Code and its territorial jurisdiction.": "இந்த பிரிவு குறியீட்டின் தலைப்பையும் அதன் பிராந்திய அதிகாரத்தையும் வரையறுக்கிறது.",
        "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.": "இந்தச் சட்டம் இந்தியக் குற்றச் சட்டமாக அழைக்கப்படும், மேலும் ஜம்மு மற்றும் காஷ்மீர் மாநிலத்தைத் தவிர இந்தியாவின் முழுவதும் இது விரிவடையும்.",
        "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).": "இந்தியக் குற்றச் சட்டம் (IPC) ஜம்மு மற்றும் காஷ்மீரைத் தவிர இந்தியாவின் முழுவதும் பொருந்தும், ஜம்மு மற்றும் காஷ்மீருக்கு தனித்தனி குற்றச் சட்டம் உள்ளது, இது ரண்பீர் குற்றச் சட்டம் (RPC) என அழைக்கப்படுகிறது.",
        "The IPC was originally enacted in 1860 during British colonial rule in India.": "இந்தியாவின் பிரிட்டிஷ் ஆட்சி காலத்தில், 1860ஆம் ஆண்டில் இந்திய தண்டனைச் சட்டம் (IPC) முதன்முதலில் நிறைவேற்றப்பட்டது.",
        "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.": "2019இல் ஜம்மு மற்றும் காஷ்மீரின் மறுசீரமைப்புக்கும், பிரிவுகள் 370 ரத்து செய்யப்பட்டதற்கும் பின், அங்கு IPC சட்டத்தின் பயன்பாடு மாறியிருக்கலாம்.",
        "This section establishes the geographical jurisdiction of the code's applicability.": "இந்த பிரிவு, சட்டத்தின் பரப்பளவை மற்றும் பயன்பாட்டு பரப்பை நிறுவுகிறது.",
       //Section 2
        "This section establishes the jurisdiction of IPC over offences committed within the territory of India.": "இந்த பிரிவு இந்தியாவில் செய்யப்பட்ட குற்றங்களின் மீது இந்தியக் குற்றச்சட்டத்தின் அதிகாரத்தைக் நிறுவுகிறது.",
        "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.": "இந்தியாவில் இந்தச் சட்டத்தின் விதிகளை மீறி ஏதேனும் செயல் அல்லது தவறை செய்தால் அந்த நபர் இந்தச் சட்டத்தின் கீழ் மட்டுமே தண்டனைக்கு உட்படுவார்.",
        "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.": "பிரிவு 2 இந்தியாவின் எல்லைகளுக்குள் குற்றம் புரியும் எந்த நபரும் இந்தியக் குற்றச்சட்டத்தின் விதிகளின் கீழ் தண்டிக்கப்படுவார்கள் என்பதை நிறுவுகிறது.",
        "This section establishes territorial jurisdiction for criminal offenses in India.": "இந்த பிரிவு இந்தியாவில் குற்றச்செயல்களுக்கு பிரதேச நிர்வாகத்தை நிறுவுகிறது.",
        "It applies to all persons within India regardless of nationality or citizenship.": "இந்தியாவில் உள்ள ஒவ்வொருவருக்கும், அவர்களின் தேசியம் அல்லது குடியுரிமையை பொருட்படுத்தாமல், இது பொருந்தும்.",
        "The term 'person' includes both natural persons (individuals) and legal persons (corporations).": "'நபர்' என்றால் இயற்கை நபர் (தனிநபர்) மற்றும் சட்டபூர்வ நபர் (நிறுவனங்கள்) ஆகிய இருவரையும் குறிக்கிறது.",
        "The words 'and not otherwise' indicate that if an act is not made punishable under the IPC, no punishment can be awarded for it under this Code.": "'மற்றபடி அல்ல' என்பதன் பொருள், ஏதேனும் செயல் IPCயில் தண்டிக்கத்தக்கதாக இல்லையெனில், அந்த செயற்காக இந்த சட்டத்தின் கீழ் தண்டனை வழங்க இயலாது என்பதாகும்.",
        //Section 3
        "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.": "இந்த பிரிவு இந்திய வெளிப்புறத்தில் நடக்கும் சில குற்றங்களுக்கு இந்திய நீதிமன்றங்களின் அதிகாரத்தை நீட்டிக்கிறது, அவை எந்தவொரு சட்டத்திற்கும் உட்பட்டு இந்தியாவில் விசாரணை நடத்தப்படலாம்.",
        "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.": "இந்தியாவில் வெளிப்புறத்தில் செய்யப்பட்ட குற்றத்திற்காக எந்த இந்தியச் சட்டத்தின்படி விசாரணைக்குப் படும் நபர், அந்தச் சட்டத்தின் விதிகளின் படி இந்தியாவில் அந்த குற்றம் நடந்தது போல் மட்டுமே தண்டனைக்கு உட்படுத்தப்படுவார்.",
        "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.": "இந்தியாவில் வெளிப்புறத்தில் நடந்த குற்றம் இந்தியாவில் விசாரணை நடத்தக்கூடியதாக எந்தவொரு சட்டமும் உள்ளிருந்தால், குற்றவாளி IPCக்கெடுபிடி கீழ் அதே விதமாக தண்டிக்கப்படுவார்.",
        "This section extends the reach of Indian criminal law beyond territorial borders in specific circumstances.": "இந்த பிரிவு, குறிப்பிட்ட சூழ்நிலைகளில், இந்திய குற்றச்சட்டத்தின் செயல்பாடுகளை நாட்டின் எல்லைகளை தாண்டி விரிவடையச் செய்கிறது.",
        "It applies only when another Indian law specifically provides for extraterritorial jurisdiction.": "மற்றொரு இந்தியச் சட்டம் வெளிநாட்டு செயல்பாட்டு எல்லையை குறிப்பிடும்போதுதான் இது பொருந்தும்.",
        "This section does not itself create extraterritorial jurisdiction but relies on other laws to do so.": "இந்த பிரிவு தனியாகவே வெளிநாட்டு அதிகாரத்தை ஏற்படுத்துவதில்லை; ஆனால் பிற சட்டங்களை சார்ந்தது.",
        //Section 4
        "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.": "இந்த பிரிவு இந்தியப் பௌர்வர்களால் அல்லது இந்தியக் கப்பல்கள் அல்லது விமானங்களில் வெளிப்புறத்தில் செய்யப்பட்ட சில குறிப்பிட்ட குற்றங்களுக்கு இந்திய நீதிமன்றங்களின் அதிகாரத்தை நேரடியாக நீட்டிக்கிறது.",
        "The provisions of this Code apply also to any offence committed by— (1) any citizen of India in any place without and beyond India; (2) any person on any ship or aircraft registered in India wherever it may be; (3) any person in any place without and beyond India committing offence targeting a computer resource located in India. Explanation.—In this section— (a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code; (b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).": "இந்தச் சட்டத்தின் விதிகள் இந்தியாவில் இல்லாத மற்றும் வெளிப்புறத்தில் உள்ள எந்த இடத்திலும் இந்தியப் பௌர்வர்களால் செய்யப்பட்ட குற்றங்களுக்கு, இந்தியாவில் பதிவு செய்யப்பட்ட எந்த கப்பலிலும் அல்லது விமானத்திலும் உள்ள நபர்களால் செய்யப்பட்ட குற்றங்களுக்கு, இந்தியாவை இலக்காகக் கொண்டு கணினி வளங்களை குறிவைக்கும் குற்றங்களுக்கு பொருந்தும். விளக்கம்: இந்த பிரிவில்— (a) 'குற்றம்' என்ற சொல் இந்தியாவைத் தவிர வெளிப்புறத்தில் நடந்த ஒவ்வொரு செயலும், அது இந்தியாவில் நடந்திருந்தால் இந்தச் சட்டத்தின் கீழ் தண்டிக்கப்படுவதாகும்; (b) 'கணினி வளம்' என்ற சொல் தகவல் தொழில்நுட்பச் சட்டம், 2000 (21/2000) இன் பிரிவு 2 இன் துணை பிரிவு 1 இல் உள்ள கிளாஸ் (k) இல் கொடுக்கப்பட்ட அர்த்தத்தை கொண்டுள்ளது.",
        "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.": "பிரிவு 4 வெளிப்புறத்தில் இந்தியப் பௌர்வர்களால், இந்தியக் கப்பல்கள் அல்லது விமானங்களில், அல்லது இந்தியாவில் உள்ள கணினி வளங்களை இலக்காகக் கொண்டு செய்யப்பட்ட குற்றங்களுக்கு வெளிப்புற அதிகாரத்தை நேரடியாக நிறுவுகிறது.",
        "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.": "பிரிவு 3ஐவிட மாறாக, இந்த பிரிவு பிற சட்டங்களை மேற்கோள் காட்டாமல் நேரடியாக வெளிநாட்டு அதிகாரத்தை ஏற்படுத்துகிறது.",
        "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.": "விளக்கத்தில் 'குற்றம்' என்பது, அந்தச் செயல் இந்தியாவில் நடைபெற்றிருந்தால் IPCயின் கீழ் தண்டிக்கத்தக்கதாக இருக்க வேண்டும் எனப் பொருள்.",
        "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrime concerns.": "மின்னணு குற்றங்களுக்கு எதிராக, 2000இல் தகவல் தொழில்நுட்பச் சட்டத்தின் மூலம் கணினி வளங்கள் குறித்த திருத்தம் சேர்க்கப்பட்டது.",
        //Section 5
        "This section preserves the operation of certain special laws that are not affected by the provisions of the IPC.": "இந்த பிரிவு IPC விதிகளால் பாதிக்கப்படாத சில சிறப்பு சட்டங்களின் செயல்பாட்டை பாதுகாக்கிறது.",
        "Nothing in this Act shall affect the provisions of any Act for punishing mutiny and desertion of officers, soldiers, sailors or airmen in the service of the Government of India or the provisions of any special or local law.": "இந்தச் சட்டத்தில் உள்ள எந்தவொரு விஷயமும் இந்திய அரசின் சேவையில் உள்ள அதிகாரிகள், சிப்பாய்கள், கடற்படையினர் அல்லது விமானப்படை வீரர்களின் తిరుగுபோக்கு மற்றும் தப்பி ஓடுதலை தண்டிக்க எந்த சட்டத்தின் விதிகளையும் பாதிக்காது.",
        "Section 5 establishes that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.": "பிரிவு 5 IPC பொதுவான குற்றச் சட்டத்தைத் தவிர்த்து, சிப்பாயர் ஒழுங்கு அல்லது பிற சிறப்பு அல்லது உள்ளக சட்டங்களை கையாளும் சிறப்பு சட்டங்களின் அதிகாரத்தை பாதுகாக்கிறது.",
        "This section recognizes the need for specialized laws for certain contexts, particularly military discipline.": "இந்த பிரிவு, குறிப்பாக இராணுவ ஒழுக்கம் போன்ற சில சூழ்நிலைகளில், தனிப்பட்ட சட்டங்கள் தேவை என்பதை உணர்கிறது.",
        "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.": "இது, பொது சட்டமான IPC, சிறப்பு சட்டங்களுடன் இணைந்து செயல்படலாம் என்ற கொள்கையை ஏற்படுத்துகிறது.",
        "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.": "'சிறப்பு சட்டம்' என்பது குறிப்பிட்ட விஷயங்கள், நபர்கள் அல்லது சூழ்நிலைகளுக்கே பொருந்தும் சட்டத்தை குறிக்கிறது.",
        "The term 'local law' refers to laws applicable only to particular geographical areas.": "'மாவட்டச் சட்டம்' என்பது குறிப்பிட்ட இடங்களிலேயே பொருந்தும் சட்டத்தை குறிக்கிறது.",
       //Section 6
    "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.": "இந்த பிரிவு, இந்தியக் குற்றச்சட்டத்தில் உள்ள வரையறைகள் அந்தச் சட்டத்தில் உள்ள விலகல்கள் உட்பட்டவை என நிறுவுகிறது.",
    "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.": "இந்தச் சட்டத்தில், குற்றத்தின் ஒவ்வொரு வரையறையும், தண்டனையை குறிப்பிடும் ஒவ்வொரு விதிமுறையும் மற்றும் அவற்றின் எடுத்துக்காட்டுகளும் 'பொது விலகல்கள்' எனப்படும் அத்தியாயத்தில் உள்ள விலகல்களுக்கு உட்பட்டதாகவே கருதப்படும், இவ்விலகல்கள் அந்த வரையறையில், விதிமுறையில் அல்லது எடுத்துக்காட்டில் மீண்டும் குறிப்பிடப்படாதிருந்தாலும்.",
    "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.": "இந்தியக் குற்றச்சட்டத்தில் குற்ற வரையறைகள், தண்டனை விதிகள் மற்றும் எடுத்துக்காட்டுகள் அனைத்தும் அத்தியாயம் IV (பொது விலகல்கள்) இல் கூறப்பட்ட விலகல்களுக்கு உட்பட்டவை என பிரிவு 6 தெளிவுபடுத்துகிறது, அந்த விலகல்கள் தனிப்பட்ட விதிகளில் குறிப்பிடப்படாதிருந்தாலும்.",
    "This is a rule of interpretation that applies to the entire IPC.": "இது முழு இந்தியக் குற்றச்சட்டத்திற்கும் பொருந்தும் விளக்க விதிமுறை ஆகும்.",
    "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.": "அத்தியாயம் IV (பொது விலகல்கள்) அனைத்து குற்றங்களுக்கும் மேலோட்டமான கட்டமைப்பாக செயல்படுவதை இது உறுதி செய்கிறது.",
    "Without this section, each offense would need to explicitly reference all applicable exception": "இந்தப் பிரிவு இல்லாவிட்டால், ஒவ்வொரு குற்றத்துக்கும் பொருந்தக்கூடிய அனைத்து விலகல்களையும் தெளிவாக குறிப்பிட வேண்டியிருக்கும்.",
    //Section 7
    "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.": "சட்டத்தில் ஒருமுறை வரையறுக்கப்பட்ட சொற்கள், வேறு நோக்கம் தெளிவாக தெரியாமல் இருந்தால், அச்சட்டத்தில் முழுவதும் ஒரே பொருளில் பயன்படுத்தப்படும் என இந்தப் பிரிவு நிறுவுகிறது.",
    "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.": "இந்தச் சட்டத்தின் எந்த பகுதிலும் விளக்கப்பட்டுள்ள ஒவ்வொரு சொலும், அதே விளக்கத்துடன் சட்டத்தின் அனைத்து பகுதிகளிலும் பயன்படுத்தப்படும்.",
    "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.": "பிரிவு 7, இந்தியக் குற்றச்சட்டத்தில் சொற்களின் பொருள் ஒருமையாக இருப்பதை உறுதி செய்கிறது. ஒரு சொல் அல்லது சொற்றொடர் சட்டத்தின் எந்தவொரு பகுதிலும் விளக்கப்பட்டவுடன், வேறு விதமாக குறிப்பாகக் கூறப்படவில்லை என்றால், அதே பொருள் சட்டத்தின் பிற பகுதிகளிலும் பொருந்தும்.",
    "This is a rule of consistent interpretation that applies to the entire IPC.": "இது முழு இந்தியக் குற்றச்சட்டத்திற்கும் பொருந்தும் ஒருமித்த விளக்கம் விதிமுறை ஆகும்.",
    "It prevents different interpretations of the same term in different sections of the Code.": "ஒரே சொல் சட்டத்தின் பல்வேறு பிரிவுகளில் வேறு வேறு விளக்கங்களை பெறுவதை இது தடுக்கிறது.",
    "It adds certainty and predictability to the application of criminal law.": "இது குற்றச்சட்டத்தின் பயன்பாட்டிற்கு உறுதி மற்றும் கணிக்கக்கூடிய தன்மையை வழங்குகிறது."

      },
      pa: {
        "This section defines the title of the Code and its territorial jurisdiction.": "ਇਹ ਧਾਰਾ ਕੋਡ ਦੇ ਸਿਰਲੇਖ ਅਤੇ ਇਸਦੇ ਖੇਤਰੀ ਅਧਿਕਾਰ ਨੂੰ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦੀ ਹੈ।",
        "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.": "ਇਸ ਐਕਟ ਨੂੰ ਭਾਰਤੀ ਦੰਡ ਸੰਹਿਤਾ ਕਿਹਾ ਜਾਵੇਗਾ, ਅਤੇ ਇਹ ਜੰਮੂ ਅਤੇ ਕਸ਼ਮੀਰ ਰਾਜ ਨੂੰ ਛੱਡ ਕੇ ਭਾਰਤ ਦੇ ਸਾਰੇ ਹਿੱਸਿਆਂ 'ਤੇ ਲਾਗੂ ਹੋਵੇਗਾ।",
        "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).": "ਭਾਰਤੀ ਦੰਡ ਸੰਹਿਤਾ (IPC) ਜੰਮੂ ਅਤੇ ਕਸ਼ਮੀਰ ਨੂੰ ਛੱਡ ਕੇ ਭਾਰਤ ਦੇ ਸਾਰੇ ਹਿੱਸਿਆਂ 'ਤੇ ਲਾਗੂ ਹੁੰਦੀ ਹੈ, ਜਿੱਥੇ ਆਪਣੀ ਵੱਖਰੀ ਦੰਡ ਸੰਹਿਤਾ ਹੈ, ਜਿਸਨੂੰ ਰਣਬੀਰ ਦੰਡ ਸੰਹਿਤਾ (RPC) ਕਿਹਾ ਜਾਂਦਾ ਹੈ।",
        "The IPC was originally enacted in 1860 during British colonial rule in India.": "ਭਾਰਤੀ ਦੰਡ ਸੰਹਿਤਾ (IPC) ਮੂਲ ਰੂਪ ਵਿੱਚ 1860 ਵਿੱਚ ਭਾਰਤ ਵਿੱਚ ਬ੍ਰਿਟਿਸ਼ ਕੌਲੋਨੀਅਲ ਰਾਜ ਦੌਰਾਨ ਲਾਗੂ ਕੀਤੀ ਗਈ ਸੀ।",
        "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.": "2019 ਵਿੱਚ ਜੰਮੂ ਅਤੇ ਕਸ਼ਮੀਰ ਦੇ ਪੁਨਰਗਠਨ ਅਤੇ ਆਰਟਿਕਲ 370 ਦੇ ਰੱਦ ਹੋਣ ਤੋਂ ਬਾਅਦ, IPC ਦੀ ਜੰਮੂ ਅਤੇ ਕਸ਼ਮੀਰ ਵਿੱਚ ਲਾਗੂ ਹੋਣ ਦੀ ਸਥਿਤੀ ਬਦਲ ਸਕਦੀ ਹੈ।",
        "This section establishes the geographical jurisdiction of the code's applicability.": "ਇਹ ਧਾਰਾ ਸੰਹਿਤਾ ਦੀ ਲਾਗੂ ਹੋਣ ਦੀ ਭੂਗੋਲਿਕ ਸੀਮਾ ਨੂੰ ਨਿਰਧਾਰਤ ਕਰਦੀ ਹੈ।",

        //Section 2
        "This section establishes the jurisdiction of IPC over offences committed within the territory of India.": "ਇਹ ਧਾਰਾ ਭਾਰਤ ਦੇ ਇਲਾਕੇ ਵਿੱਚ ਹੋਏ ਅਪਰਾਧਾਂ 'ਤੇ IPC ਦੇ ਅਧਿਕਾਰ ਨੂੰ ਸਥਾਪਤ ਕਰਦੀ ਹੈ।",
        "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.": "ਭਾਰਤ ਵਿੱਚ, ਜੋ ਵੀ ਵਿਅਕਤੀ ਇਸ ਸੰਹਿਤਾ ਦੀਆਂ ਵਿਧੀਆਂ ਦੇ ਉਲਟ ਕੋਈ ਕੰਮ ਜਾਂ ਲਾਪਰਵਾਹੀ ਕਰਦਾ ਹੈ, ਉਹ ਕੇਵਲ ਇਸ ਸੰਹਿਤਾ ਦੇ ਤਹਿਤ ਹੀ ਸਜ਼ਾ ਦੇ ਯੋਗ ਹੋਵੇਗਾ।",
        "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.": "ਧਾਰਾ 2 ਸਥਾਪਤ ਕਰਦੀ ਹੈ ਕਿ ਭਾਰਤ ਦੀ ਹੱਦਾਂ ਦੇ ਅੰਦਰ ਜੇਕਰ ਕੋਈ ਵਿਅਕਤੀ ਕੋਈ ਅਪਰਾਧ ਕਰਦਾ ਹੈ ਤਾਂ ਉਹ ਭਾਰਤੀ ਦੰਡ ਸੰਹਿਤਾ ਦੇ ਤਹਿਤ ਸਜ਼ਾਯੋਗ ਹੋਵੇਗਾ।",
        "This section establishes territorial jurisdiction for criminal offenses in India.": "ਇਹ ਧਾਰਾ ਭਾਰਤ ਵਿੱਚ ਅਪਰਾਧਿਕ ਅਪਰਾਧਾਂ ਲਈ ਖੇਤਰੀ ਅਧਿਕਾਰ ਖੇਤਰ ਸਥਾਪਿਤ ਕਰਦੀ ਹੈ।",
        "It applies to all persons within India regardless of nationality or citizenship.": "ਇਹ ਭਾਰਤ ਵਿੱਚ ਰਹਿ ਰਹੇ ਸਾਰੇ ਵਿਅਕਤੀਆਂ 'ਤੇ ਲਾਗੂ ਹੁੰਦੀ ਹੈ, ਭਾਵੇਂ ਉਨ੍ਹਾਂ ਦੀ ਰਾਸ਼ਟਰਤਾ ਜਾਂ ਨਾਗਰਿਕਤਾ ਜੋ ਵੀ ਹੋਵੇ।",
        "The term 'person' includes both natural persons (individuals) and legal persons (corporations).": "'ਵਿਅਕਤੀ' ਸ਼ਬਦ ਵਿੱਚ ਕੁਦਰਤੀ ਵਿਅਕਤੀ (ਵਿਅਕਤੀਗਤ) ਅਤੇ ਕਾਨੂੰਨੀ ਵਿਅਕਤੀ (ਕਾਰਪੋਰੇਸ਼ਨ) ਦੋਹਾਂ ਸ਼ਾਮਿਲ ਹਨ।",
        "The words 'and not otherwise' indicate that if an act is not made punishable under the IPC, no punishment can be awarded for it under this Code.": "'ਅਤੇ ਹੋਰ ਨਹੀਂ' ਸ਼ਬਦ ਦਰਸਾਉਂਦੇ ਹਨ ਕਿ ਜੇਕਰ ਕਿਸੇ ਕਿਰਿਆ ਨੂੰ IPC ਦੇ ਅਧੀਨ ਦੰਡਣਯੋਗ ਨਹੀਂ ਬਣਾਇਆ ਗਿਆ, ਤਾਂ ਇਸ ਸੰਹਿਤਾ ਦੇ ਅਧੀਨ ਉਸ ਲਈ ਕੋਈ ਸਜ਼ਾ ਨਹੀਂ ਦਿੱਤੀ ਜਾ ਸਕਦੀ।",

        //Section 3
        "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.": "ਇਹ ਧਾਰਾ ਭਾਰਤ ਦੇ ਬਾਹਰ ਕੀਤੇ ਕੁਝ ਅਪਰਾਧਾਂ ਤੇ ਭਾਰਤੀ ਅਦਾਲਤਾਂ ਦੇ ਅਧਿਕਾਰ ਨੂੰ ਵਧਾਉਂਦੀ ਹੈ, ਜਿਨ੍ਹਾਂ ਨੂੰ ਕਿਸੇ ਵੀ ਕਾਨੂੰਨ ਅਧੀਨ ਭਾਰਤ ਵਿੱਚ ਸੁਨਵਾਈ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।",
        "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.": "ਕੋਈ ਵੀ ਵਿਅਕਤੀ ਜੋ ਕਿਸੇ ਭਾਰਤੀ ਕਾਨੂੰਨ ਅਨੁਸਾਰ ਭਾਰਤ ਤੋਂ ਬਾਹਰ ਹੋਏ ਅਪਰਾਧ ਲਈ ਸੁਨਵਾਈ ਦੇ ਯੋਗ ਹੋਵੇ, ਉਸਨੂੰ ਇਸ ਸੰਹਿਤੇ ਦੇ ਤਹਿਤ ਉਸੇ ਤਰ੍ਹਾਂ ਸਜ਼ਾ ਦਿੱਤੀ ਜਾਵੇਗੀ ਜਿਵੇਂ ਕਿ ਉਹ ਅਪਰਾਧ ਭਾਰਤ ਵਿੱਚ ਕੀਤਾ ਗਿਆ ਹੋਵੇ।",
        "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.": "ਧਾਰਾ 3 ਵਿੱਚ ਕਿਹਾ ਗਿਆ ਹੈ ਕਿ ਜੇ ਭਾਰਤ ਦਾ ਕੋਈ ਕਾਨੂੰਨ ਬਾਹਰ ਹੋਏ ਅਪਰਾਧ ਨੂੰ ਭਾਰਤ ਵਿੱਚ ਸੁਨਵਾਈਯੋਗ ਬਣਾਉਂਦਾ ਹੈ, ਤਾਂ ਦੋਸ਼ੀ ਨੂੰ IPC ਅਧੀਨ ਉਸੇ ਤਰ੍ਹਾਂ ਸਜ਼ਾ ਦਿੱਤੀ ਜਾਵੇਗੀ ਜਿਵੇਂ ਕਿ ਅਪਰਾਧ ਭਾਰਤ ਵਿੱਚ ਕੀਤਾ ਗਿਆ ਹੋਵੇ।",
        "This section extends the reach of Indian criminal law beyond territorial borders in specific circumstances.": "ਇਹ ਧਾਰਾ ਵਿਸ਼ੇਸ਼ ਹਾਲਾਤਾਂ ਵਿੱਚ ਭਾਰਤੀ ਅਪਰਾਧਿਕ ਕਾਨੂੰਨ ਦੀ ਪਹੁੰਚ ਖੇਤਰੀ ਸੀਮਾਵਾਂ ਤੋਂ ਪਰੇ ਵਧਾਉਂਦੀ ਹੈ।",
        "It applies only when another Indian law specifically provides for extraterritorial jurisdiction.": "ਇਹ ਕੇਵਲ ਤਦ ਹੀ ਲਾਗੂ ਹੁੰਦੀ ਹੈ ਜਦੋਂ ਕੋਈ ਹੋਰ ਭਾਰਤੀ ਕਾਨੂੰਨ ਵਿਸ਼ੇਸ਼ ਤੌਰ 'ਤੇ ਬਾਹਰੀ ਖੇਤਰੀ ਅਧਿਕਾਰ ਖੇਤਰ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।",
        "This section does not itself create extraterritorial jurisdiction but relies on other laws to do so.": "ਇਹ ਧਾਰਾ ਖੁਦ ਬਾਹਰੀ ਖੇਤਰੀ ਅਧਿਕਾਰ ਖੇਤਰ ਨਹੀਂ ਬਣਾਉਂਦੀ, ਪਰ ਇਹ ਹੋਰ ਕਾਨੂੰਨਾਂ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ।",
        //Section 4
        "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.": "ਇਹ ਧਾਰਾ ਭਾਰਤ ਦੇ ਨਾਗਰਿਕਾਂ ਦੁਆਰਾ ਭਾਰਤ ਤੋਂ ਬਾਹਰ ਕੀਤੇ ਕੁਝ ਖਾਸ ਅਪਰਾਧਾਂ ਤੇ ਭਾਰਤੀ ਅਦਾਲਤਾਂ ਦੇ ਅਧਿਕਾਰ ਨੂੰ ਸਿੱਧਾ ਵਧਾਉਂਦੀ ਹੈ, ਜਿਵੇਂ ਕਿ ਭਾਰਤੀ ਜਹਾਜ਼ਾਂ ਜਾਂ ਹਵਾਈ ਜਹਾਜ਼ਾਂ 'ਤੇ ਕੀਤੇ ਅਪਰਾਧ।",
        "The provisions of this Code apply also to any offence committed by— (1) any citizen of India in any place without and beyond India; (2) any person on any ship or aircraft registered in India wherever it may be; (3) any person in any place without and beyond India committing offence targeting a computer resource located in India. Explanation.—In this section— (a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code; (b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).": "ਇਸ ਸੰਹਿਤੇ ਦੀਆਂ ਵਿਧੀਆਂ ਭਾਰਤ ਤੋਂ ਬਾਹਰ ਕੀਤੇ ਅਪਰਾਧਾਂ 'ਤੇ ਵੀ ਲਾਗੂ ਹੁੰਦੀਆਂ ਹਨ— (1) ਭਾਰਤ ਦੇ ਕਿਸੇ ਨਾਗਰਿਕ ਦੁਆਰਾ ਭਾਰਤ ਤੋਂ ਬਾਹਰ ਕਿਸੇ ਵੀ ਸਥਾਨ 'ਤੇ ਕੀਤਾ ਅਪਰਾਧ; (2) ਭਾਰਤ ਵਿੱਚ ਰਜਿਸਟਰ ਕੀਤੇ ਕਿਸੇ ਜਹਾਜ਼ ਜਾਂ ਹਵਾਈ ਜਹਾਜ਼ 'ਤੇ ਕੀਤਾ ਅਪਰਾਧ; (3) ਭਾਰਤ ਤੋਂ ਬਾਹਰ ਕਿਸੇ ਸਥਾਨ 'ਤੇ ਭਾਰਤ ਵਿੱਚ ਸਥਿਤ ਕੰਪਿਊਟਰ ਸਰੋਤ ਨੂੰ ਨਿਸ਼ਾਨਾ ਬਣਾਉਂਦੇ ਹੋਏ ਕੀਤਾ ਅਪਰਾਧ। ਵਿਆਖਿਆ: ਇਸ ਧਾਰੇ ਵਿੱਚ— (a) 'ਅਪਰਾਧ' ਸ਼ਬਦ ਵਿੱਚ ਭਾਰਤ ਤੋਂ ਬਾਹਰ ਕੀਤਾ ਹਰ ਕੰਮ ਸ਼ਾਮਲ ਹੈ ਜੋ ਕਿ ਭਾਰਤ ਵਿੱਚ ਕੀਤਾ ਗਿਆ ਹੋਵੇ ਤਾਂ ਇਸ ਸੰਹਿਤਾ ਦੇ ਤਹਿਤ ਦੰਡਯੋਗ ਹੋਵੇਗਾ; (b) 'ਕੰਪਿਊਟਰ ਸਰੋਤ' ਸ਼ਬਦ ਦਾ ਅਰਥ ਜਾਣਕਾਰੀ ਤਕਨਾਲੋਜੀ ਐਕਟ, 2000 (21/2000) ਦੀ ਧਾਰਾ 2 ਦੇ ਉਪ-ਧਾਰਾ 1 ਦੇ ਕਲੌਜ਼ (k) ਵਿੱਚ ਦਿੱਤਾ ਗਿਆ ਹੈ।",
        "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.": "ਧਾਰਾ 4 ਸਿੱਧਾ ਤੌਰ 'ਤੇ ਭਾਰਤ ਤੋਂ ਬਾਹਰ ਕੀਤੇ ਅਪਰਾਧਾਂ 'ਤੇ ਤਿੰਨ ਖਾਸ ਹਾਲਤਾਂ ਵਿੱਚ ਵਿਦੇਸ਼ੀ ਅਧਿਕਾਰ ਸਥਾਪਤ ਕਰਦਾ ਹੈ: (1) ਭਾਰਤੀ ਨਾਗਰਿਕਾਂ ਦੁਆਰਾ ਦੁਨੀਆ ਦੇ ਕਿਸੇ ਵੀ ਹਿੱਸੇ ਵਿੱਚ ਕੀਤੇ ਅਪਰਾਧ, (2) ਭਾਰਤੀ ਰਜਿਸਟਰ ਕੀਤੇ ਜਹਾਜ਼ਾਂ ਜਾਂ ਹਵਾਈ ਜਹਾਜ਼ਾਂ 'ਤੇ ਕੀਤੇ ਅਪਰਾਧ, ਅਤੇ (3) ਭਾਰਤ ਵਿੱਚ ਸਥਿਤ ਕੰਪਿਊਟਰ ਸਰੋਤਾਂ ਨੂੰ ਨਿਸ਼ਾਨਾ ਬਣਾਉਂਦੇ ਹੋਏ ਕੀਤੇ ਅਪਰਾਧ।",
        "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.": "ਧਾਰਾ 3 ਦੇ ਉਲਟ, ਇਹ ਧਾਰਾ ਹੋਰ ਕਾਨੂੰਨਾਂ ਦਾ ਹਵਾਲਾ ਲੈਣ ਦੀ ਲੋੜ ਬਿਨਾਂ ਸਿੱਧਾ ਬਾਹਰੀ ਖੇਤਰੀ ਅਧਿਕਾਰ ਖੇਤਰ ਬਣਾਉਂਦੀ ਹੈ।",
        "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.": "ਵਿਆਖਿਆ ਵਿੱਚ 'ਅਪਰਾਧ' ਦੀ ਪਰਿਭਾਸ਼ਾ ਦਾ ਅਰਥ ਹੈ ਕਿ ਜੇਕਰ ਇਹ ਕਿਰਿਆ ਭਾਰਤ ਵਿੱਚ ਕੀਤੀ ਜਾਂਦੀ, ਤਾਂ ਇਹ IPC ਦੇ ਅਧੀਨ ਦੰਡਣਯੋਗ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।",
        "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrime concerns.": "ਕੰਪਿਊਟਰ ਸਰੋਤਾਂ ਨੂੰ ਸ਼ਾਮਿਲ ਕਰਨ ਵਾਲਾ ਸੋਧ 2000 ਦੇ ਸੂਚਨਾ ਤਕਨਾਲੋਜੀ ਐਕਟ ਰਾਹੀਂ ਜੋੜਿਆ ਗਿਆ ਸੀ, ਤਾਂ ਜੋ ਸਾਈਬਰ ਅਪਰਾਧ ਦੀਆਂ ਚਿੰਤਾਵਾਂ ਨੂੰ ਸੰਬੋਧਨ ਕੀਤਾ ਜਾ ਸਕੇ।",
        //Section 5
        "This section preserves the operation of certain special laws that are not affected by the provisions of the IPC.": "ਇਹ ਧਾਰਾ ਕੁਝ ਖਾਸ ਕਾਨੂੰਨਾਂ ਦੀ ਕਾਰਵਾਈ ਨੂੰ ਬਚਾਉਂਦਾ ਹੈ ਜੋ IPC ਦੀਆਂ ਵਿਧੀਆਂ ਨਾਲ ਪ੍ਰਭਾਵਿਤ ਨਹੀਂ ਹੁੰਦੀਆਂ।",
        "Nothing in this Act shall affect the provisions of any Act for punishing mutiny and desertion of officers, soldiers, sailors or airmen in the service of the Government of India or the provisions of any special or local law.": "ਇਸ ਐਕਟ ਵਿੱਚ ਦਿੱਤੇ ਗਏ ਕਿਸੇ ਵੀ ਵਿਧਾਨ ਨੂੰ ਭਾਰਤ ਸਰਕਾਰ ਦੀ ਸੇਵਾ ਵਿੱਚ ਰਹਿਣ ਵਾਲੇ ਅਧਿਕਾਰੀਆਂ, ਸਿਪਾਹੀਆਂ, ਮੱਛੀਰਾਂ ਜਾਂ ਹਵਾਈ ਜਹਾਜ਼ ਦੇ ਬੰਦੂਕਧਾਰੀ ਦੇ ਬਗਾਵਤ ਅਤੇ ਬੇਰੁਖੀ ਨੂੰ ਸਜ਼ਾ ਦੇਣ ਵਾਲੇ ਕਿਸੇ ਵੀ ਐਕਟ ਦੀਆਂ ਵਿਧੀਆਂ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਨਹੀਂ ਕਰੇਗਾ।",
        "Section 5 establishes that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.": "ਧਾਰਾ 5 ਸਥਾਪਤ ਕਰਦਾ ਹੈ ਕਿ IPC ਫੌਜੀ ਅਨੁਸ਼ਾਸਨ ਜਾਂ ਹੋਰ ਖਾਸ ਜਾਂ ਸਥਾਨਕ ਕਾਨੂੰਨਾਂ ਨਾਲ ਸੰਬੰਧਿਤ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਨਹੀਂ ਕਰਦਾ। ਇਹ ਆਮ ਦੰਡ ਸੰਹਿਤਾ ਤੋਂ ਬਾਹਰ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ ਦੀ ਅਧਿਕਾਰਤਾ ਨੂੰ ਬਚਾਉਂਦਾ ਹੈ।",
        "This section recognizes the need for specialized laws for certain contexts, particularly military discipline.": "ਇਹ ਧਾਰਾ ਕੁਝ ਵਿਸ਼ੇਸ਼ ਸੰਦਰਭਾਂ ਲਈ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ ਦੀ ਲੋੜ ਨੂੰ ਮੰਨਤਾ ਦਿੰਦੀ ਹੈ, ਖਾਸ ਕਰਕੇ ਸੈਨਾ ਦੇ ਅਨੁਸ਼ਾਸਨ ਲਈ।",
        "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.": "ਇਹ ਸਿਧਾਂਤ ਸਥਾਪਿਤ ਕਰਦੀ ਹੈ ਕਿ ਆਮ ਕਾਨੂੰਨ (IPC) ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ ਦੇ ਨਾਲ ਬਿਨਾਂ ਉਨ੍ਹਾਂ ਨੂੰ ਰੱਦ ਕੀਤੇ ਸਾਥ-ਸਾਥ ਰਹਿ ਸਕਦਾ ਹੈ।",
        "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.": "'ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ' ਸ਼ਬਦ ਉਨ੍ਹਾਂ ਕਾਨੂੰਨਾਂ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ ਜੋ ਵਿਸ਼ੇਸ਼ ਵਿਸ਼ਿਆਂ, ਵਿਅਕਤੀਆਂ ਜਾਂ ਹਾਲਾਤਾਂ 'ਤੇ ਲਾਗੂ ਹੁੰਦੇ ਹਨ।",
        "The term 'local law' refers to laws applicable only to particular geographical areas.": "'ਸਥਾਨਕ ਕਾਨੂੰਨ' ਸ਼ਬਦ ਉਨ੍ਹਾਂ ਕਾਨੂੰਨਾਂ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ ਜੋ ਕੇਵਲ ਵਿਸ਼ੇਸ਼ ਭੂਗੋਲਿਕ ਖੇਤਰਾਂ 'ਤੇ ਲਾਗੂ ਹੁੰਦੇ ਹਨ।",
      //Section 6
    "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.": "ਇਹ ਧਾਰਾ ਇਹ ਸਥਾਪਤ ਕਰਦੀ ਹੈ ਕਿ IPC ਵਿੱਚ ਦਿੱਤੀਆਂ ਪਰਿਭਾਸ਼ਾਵਾਂ ਖੁਦ ਸੰਹਿਤਾ ਵਿੱਚ ਸ਼ਾਮਲ ਛੋਟਾਂ ਦੇ ਅਧੀਨ ਹਨ।",
    "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.": "ਇਸ ਸੰਹਿਤਾ ਵਿੱਚ ਹਰ ਅਪਰਾਧ ਦੀ ਪਰਿਭਾਸ਼ਾ, ਹਰ ਦੰਡਾਤਮਕ ਉਪਬੰਧ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀ ਹਰ ਉਦਾਹਰਨ ਨੂੰ 'ਆਮ ਛੋਟਾਂ' ਨਾਂਕੇ ਅਧਿਆਇ ਵਿੱਚ ਦਿੱਤੀਆਂ ਛੋਟਾਂ ਦੇ ਅਧੀਨ ਸਮਝਿਆ ਜਾਵੇਗਾ, ਭਾਵੇਂ ਇਹ ਛੋਟਾਂ ਉਨ੍ਹਾਂ ਪਰਿਭਾਸ਼ਾਵਾਂ, ਉਪਬੰਧਾਂ ਜਾਂ ਉਦਾਹਰਣਾਂ ਵਿੱਚ ਦੁਹਰਾਈਆਂ ਨਾ ਗਈਆਂ ਹੋਣ।",
    "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.": "ਧਾਰਾ 6 ਇਹ ਸਾਫ ਕਰਦੀ ਹੈ ਕਿ IPC ਵਿੱਚ ਦਿੱਤੀਆਂ ਸਾਰੀਆਂ ਪਰਿਭਾਸ਼ਾਵਾਂ, ਦੰਡਾਤਮਕ ਉਪਬੰਧ ਅਤੇ ਉਦਾਹਰਨਾਂ ਅਧਿਆਇ IV (ਆਮ ਛੋਟਾਂ) ਵਿੱਚ ਦਿੱਤੀਆਂ ਛੋਟਾਂ ਦੇ ਅਧੀਨ ਹਨ, ਭਾਵੇਂ ਇਹ ਛੋਟਾਂ ਵੱਖ-ਵੱਖ ਉਪਬੰਧਾਂ ਵਿੱਚ ਖਾਸ ਤੌਰ 'ਤੇ ਦਰਸਾਈਆਂ ਨਾ ਗਈਆਂ ਹੋਣ।",
    "This is a rule of interpretation that applies to the entire IPC.": "ਇਹ ਵਿਆਖਿਆ ਦਾ ਇੱਕ ਨਿਯਮ ਹੈ ਜੋ ਸਾਰੀ IPC ਉੱਤੇ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।",
    "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.": "ਇਹ ਯਕੀਨੀ ਬਣਾਉਂਦਾ ਹੈ ਕਿ ਅਧਿਆਇ IV (ਆਮ ਛੋਟਾਂ) ਸਾਰੇ ਅਪਰਾਧਾਂ ਲਈ ਇੱਕ ਵਿਅਾਪਕ ਢਾਂਚਾ ਵਜੋਂ ਕੰਮ ਕਰੇ।",
    "Without this section, each offense would need to explicitly reference all applicable exception": "ਇਸ ਧਾਰਾ ਦੇ ਬਿਨਾ, ਹਰ ਅਪਰਾਧ ਵਿੱਚ ਹਰ ਲਾਗੂ ਛੋਟ ਦਾ ਖੁਲ੍ਹ ਕੇ ਜ਼ਿਕਰ ਕਰਨਾ ਪੈਂਦਾ।",
     //Section 7
    "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.": "ਇਹ ਧਾਰਾ ਸਥਾਪਤ ਕਰਦੀ ਹੈ ਕਿ ਸੰਹਿਤਾ ਵਿੱਚ ਇੱਕ ਵਾਰੀ ਪਰਿਭਾਸ਼ਿਤ ਕੀਤੇ ਗਏ ਸ਼ਬਦਾਂ ਜਾਂ ਅਭਿਵਿਅਕਤੀਆਂ ਨੂੰ, ਜਦ ਤੱਕ ਕੋਈ ਉਲਟ ਮੰਤਵ ਨਾ ਹੋਵੇ, ਹਮੇਸ਼ਾ ਇੱਕੋ ਅਰਥ ਵਿੱਚ ਵਰਤਿਆ ਜਾਵੇਗਾ।",
    "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.": "ਇਸ ਸੰਹਿਤਾ ਦੇ ਕਿਸੇ ਵੀ ਹਿੱਸੇ ਵਿੱਚ ਜੋ ਵੀ ਅਭਿਵਿਅਕਤੀ ਸਮਝਾਈ ਗਈ ਹੈ, ਉਹ ਸੰਹਿਤਾ ਦੇ ਹਰ ਹਿੱਸੇ ਵਿੱਚ ਉਸੇ ਹੀ ਵਿਆਖਿਆ ਅਨੁਸਾਰ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।",
    "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.": "ਧਾਰਾ 7 ਇਹ ਯਕੀਨੀ ਬਣਾਉਂਦੀ ਹੈ ਕਿ IPC ਦੇ ਸਾਰੇ ਭਾਗਾਂ ਵਿੱਚ ਸ਼ਬਦਾਂ ਦੇ ਅਰਥ ਸਥਿਰ ਰਹਿਣ। ਇੱਕ ਵਾਰੀ ਕੋਈ ਸ਼ਬਦ ਜਾਂ ਅਭਿਵਿਅਕਤੀ ਸੰਹਿਤਾ ਵਿੱਚ ਕਿਤੇ ਵੀ ਪਰਿਭਾਸ਼ਿਤ ਹੋ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਉਹੀ ਅਰਥ ਹਰ ਥਾਂ ਲਾਗੂ ਹੁੰਦਾ ਹੈ, ਜਦ ਤੱਕ ਹੋਰ ਨਾਂ ਦੱਸਿਆ ਗਿਆ ਹੋਵੇ।",
    "This is a rule of consistent interpretation that applies to the entire IPC.": "ਇਹ ਇਕੋ ਜਿਹੀ ਵਿਆਖਿਆ ਦਾ ਨਿਯਮ ਹੈ ਜੋ ਸਾਰੀ IPC ਉੱਤੇ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।",
    "It prevents different interpretations of the same term in different sections of the Code.": "ਇਹ ਸੰਹਿਤਾ ਦੇ ਵੱਖ-ਵੱਖ ਹਿੱਸਿਆਂ ਵਿੱਚ ਇੱਕੋ ਸ਼ਬਦ ਦੀ ਵੱਖਰੀ ਵਿਆਖਿਆ ਨੂੰ ਰੋਕਦਾ ਹੈ।",
    "It adds certainty and predictability to the application of criminal law.": "ਇਹ ਆਪਰਾਧਿਕ ਕਾਨੂੰਨ ਦੇ ਲਾਗੂ ਹੋਣ ਵਿੱਚ ਯਕੀਨੀਪਨ ਅਤੇ ਪੂਰਵ ਅਨੁਮਾਨ ਜੋੜਦਾ ਹੈ।"
  
      },
      ur: {
        //Section 1
        "This section defines the title of the Code and its territorial jurisdiction.": "یہ دفعہ ضابطے کے عنوان اور اس کے علاقائی دائرہ اختیار کی وضاحت کرتی ہے۔",
        "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.": "اس ایکٹ کو بھارتی تعزیرات کا ضابطہ کہا جائے گا، اور یہ ریاست جموں و کشمیر کے سوا پورے بھارت پر لاگو ہوگا۔",
        "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).": "بھارتی تعزیرات کا ضابطہ (IPC) جموں و کشمیر کے سوا پورے بھارت میں نافذ العمل ہے، جہاں ایک الگ تعزیراتی ضابطہ ہے جسے رنبیر تعزیراتی ضابطہ (RPC) کہا جاتا ہے۔",
        "The IPC was originally enacted in 1860 during British colonial rule in India.": "بھارتی تعزیراتِ قانون (IPC) کو ابتدا میں 1860 میں برطانوی نوآبادیاتی دور حکومت میں نافذ کیا گیا تھا۔",
        "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.": "2019 میں جموں و کشمیر کی از سر نو تنظیم اور آرٹیکل 370 کی منسوخی کے بعد IPC کا اطلاق جموں و کشمیر پر ممکنہ طور پر بدل گیا ہو۔",
        "This section establishes the geographical jurisdiction of the code's applicability.": "یہ دفعہ ضابطے کے جغرافیائی دائرہ اختیار کو متعین کرتی ہے۔",
 
        //Section 2
        "This section establishes the jurisdiction of IPC over offences committed within the territory of India.": "یہ دفعہ بھارت کی حدود میں ہونے والے جرائم پر آئی پی سی کے دائرہ اختیار کو قائم کرتی ہے۔",
        "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.": "بھارت میں اگر کوئی شخص اس قانون کی خلاف ورزی کرتے ہوئے کوئی فعل یا کوتاہی کرے تو اسے صرف اسی قانون کے تحت سزا دی جائے گی، نہ کہ کسی اور طریقے سے۔",
        "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.": "دفعہ 2 یہ واضح کرتی ہے کہ بھارت کی جغرافیائی حدود میں کوئی بھی شخص اگر جرم کرے تو وہ بھارتی تعزیراتِ ہند کے تحت سزا کا مستحق ہوگا۔",
        "This section establishes territorial jurisdiction for criminal offenses in India.": "یہ دفعہ بھارت میں مجرمانہ جرائم کے لیے علاقائی دائرہ اختیار قائم کرتی ہے۔",
        "It applies to all persons within India regardless of nationality or citizenship.": "یہ بھارت میں موجود تمام افراد پر، چاہے ان کی شہریت یا قومیت کچھ بھی ہو، لاگو ہوتی ہے۔",
        "The term 'person' includes both natural persons (individuals) and legal persons (corporations).": "لفظ 'شخص' میں قدرتی اشخاص (افراد) اور قانونی اشخاص (ادارے) دونوں شامل ہوتے ہیں۔",
        "The words 'and not otherwise' indicate that if an act is not made punishable under the IPC, no punishment can be awarded for it under this Code.": "'اور بصورت دیگر نہیں' کے الفاظ ظاہر کرتے ہیں کہ اگر کوئی عمل IPC کے تحت قابل سزا نہیں ہے تو اس پر اس ضابطے کے تحت سزا نہیں دی جا سکتی۔",
        
        //Section 3
        "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.": "یہ دفعہ بھارتی عدالتوں کے دائرہ اختیار کو ان مخصوص جرائم تک بڑھاتی ہے جو بھارت سے باہر کیے گئے ہوں اور جنہیں کسی بھی قانون کے تحت بھارت میں مقدمہ چلایا جا سکے۔",
        "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.": "کوئی بھی شخص جسے کسی بھارتی قانون کے تحت بھارت سے باہر کیے گئے جرم کے لیے مقدمہ چلایا جانا ہو، اسے اس کوڈ کے مطابق اسی طرح سزا دی جائے گی جیسے کہ وہ جرم بھارت میں کیا گیا ہو۔",
        "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.": "دفعہ 3 میں کہا گیا ہے کہ اگر بھارت کا کوئی قانون بھارت سے باہر کیے گئے جرم کو بھارت میں مقدمہ چلانے کے قابل بناتا ہے، تو ملزم کو IPC کے تحت اسی طرح سزا دی جائے گی جیسے کہ جرم بھارت میں کیا گیا ہو۔",
        "This section extends the reach of Indian criminal law beyond territorial borders in specific circumstances.": "یہ دفعہ مخصوص حالات میں بھارتی فوجداری قانون کے دائرے کو ملکی سرحدوں سے باہر تک وسعت دیتی ہے۔",
        "It applies only when another Indian law specifically provides for extraterritorial jurisdiction.": "یہ صرف تب ہی لاگو ہوتی ہے جب کوئی دوسرا بھارتی قانون صراحت سے بیرونی دائرہ اختیار فراہم کرتا ہو۔",
        "This section does not itself create extraterritorial jurisdiction but relies on other laws to do so.": "یہ دفعہ خود بیرونی دائرہ اختیار پیدا نہیں کرتی بلکہ دیگر قوانین پر انحصار کرتی ہے۔",

        //Section 4
        "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.": "یہ دفعہ بھارتی عدالتوں کے دائرہ اختیار کو براہ راست ان مخصوص جرائم تک بڑھاتی ہے جو بھارت کے شہریوں نے بھارت سے باہر کیے ہوں یا بھارتی جہازوں یا ہوائی جہازوں پر کیے گئے ہوں۔",
        "The provisions of this Code apply also to any offence committed by— (1) any citizen of India in any place without and beyond India; (2) any person on any ship or aircraft registered in India wherever it may be; (3) any person in any place without and beyond India committing offence targeting a computer resource located in India. Explanation.—In this section— (a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code; (b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).": "اس ضابطے کی دفعات ان جرائم پر بھی لاگو ہوں گی جو— (1) بھارت کے کسی شہری نے بھارت سے باہر کسی جگہ پر کیے ہوں؛ (2) بھارت میں رجسٹرڈ کسی جہاز یا ہوائی جہاز پر کیے گئے ہوں؛ (3) بھارت سے باہر کسی جگہ پر بھارت میں موجود کمپیوٹر وسائل کو نشانہ بنانے والے جرائم۔ وضاحت: اس دفعہ میں— (a) لفظ \"جرم\" میں وہ ہر عمل شامل ہے جو بھارت سے باہر کیا گیا ہو اور اگر وہ بھارت میں کیا جاتا تو اس ضابطے کے تحت سزا کے قابل ہوتا؛ (b) \"کمپیوٹر وسائل\" کا مطلب معلوماتی ٹیکنالوجی ایکٹ، 2000 (21/2000) کی دفعہ 2 کے ذیلی دفعہ 1 کے کلاز (k) میں دیا گیا ہے۔",
        "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.": "دفعہ 4 براہ راست طور پر بھارت سے باہر کیے گئے جرائم پر تین مخصوص حالات میں بین الاقوامی دائرہ اختیار قائم کرتی ہے: (1) بھارت کے شہریوں کے ذریعہ دنیا کے کسی بھی حصے میں کیے گئے جرائم، (2) بھارتی رجسٹرڈ جہازوں یا ہوائی جہازوں پر کیے گئے جرائم، اور (3) بھارت میں موجود کمپیوٹر وسائل کو نشانہ بنانے والے جرائم۔",
        "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.": "دفعہ 3 کے برعکس، یہ دفعہ براہ راست بیرونی دائرہ اختیار قائم کرتی ہے، بغیر کسی دوسرے قانون کی طرف رجوع کیے۔",
        "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.": "تشریح میں 'جرم' کی تعریف کا مطلب یہ ہے کہ اگر یہ عمل بھارت میں سرزد ہوا ہوتا تو وہ IPC کے تحت قابل سزا ہونا چاہیے۔",
        "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrime concerns.": "کمپیوٹر وسائل سے متعلق ترمیم 2000 کے انفارمیشن ٹیکنالوجی ایکٹ کے تحت سائبر جرائم کے خدشات کے لیے شامل کی گئی تھی۔",
        //Section 5
        "This section preserves the operation of certain special laws that are not affected by the provisions of the IPC.": "یہ دفعہ کچھ خاص قوانین کی کارکردگی کو برقرار رکھتی ہے جو IPC کی دفعات سے متاثر نہیں ہوتے۔",
        "Nothing in this Act shall affect the provisions of any Act for punishing mutiny and desertion of officers, soldiers, sailors or airmen in the service of the Government of India or the provisions of any special or local law.": "اس ایکٹ میں کوئی بھی بات بھارت حکومت کی خدمت میں موجود افسران، فوجیوں، ملاحوں یا ہوابازوں کی بغاوت اور فرار کو سزا دینے والے کسی بھی قانون کی دفعات یا کسی خاص یا مقامی قانون کی دفعات کو متاثر نہیں کرے گی۔",
        "Section 5 establishes that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.": "دفعہ 5 یہ واضح کرتی ہے کہ IPC فوجی نظم و ضبط یا دیگر خاص یا مقامی قوانین سے متعلق خصوصی قوانین کو متاثر نہیں کرتا۔ یہ عام تعزیراتی ضابطے سے باہر خصوصی قانون سازی کی اختیاریت کو برقرار رکھتا ہے۔",
        "This section recognizes the need for specialized laws for certain contexts, particularly military discipline.": "یہ دفعہ بعض مخصوص حالات، خاص طور پر عسکری نظم و ضبط کے لیے خصوصی قوانین کی ضرورت کو تسلیم کرتی ہے۔",
        "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.": "یہ اصول قائم کرتی ہے کہ عمومی قانون (IPC) خصوصی قوانین کے ساتھ موجود رہ سکتا ہے بغیر انہیں منسوخ کیے۔",
        "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.": "'خصوصی قانون' کا مطلب ہے ایسے قوانین جو مخصوص معاملات، افراد یا حالات پر لاگو ہوتے ہیں۔",
        "The term 'local law' refers to laws applicable only to particular geographical areas.": "'مقامی قانون' کا مطلب ہے وہ قوانین جو صرف مخصوص جغرافیائی علاقوں پر لاگو ہوتے ہیں۔",
        //Section 6
        "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.": "یہ دفعہ واضح کرتی ہے کہ آئی پی سی میں دی گئی تعریفیں خود ضابطہ میں موجود استثناؤں کے تابع ہیں۔",
        "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.": "اس ضابطہ میں ہر جرم کی تعریف، ہر تعزیری شق، اور ان سے متعلق ہر مثال کو 'عام استثنائات' کے عنوان والے باب میں دیے گئے استثناؤں کے تحت سمجھا جائے گا، چاہے وہ استثنائات ان تعریفوں، شقوں یا مثالوں میں دہرائے نہ گئے ہوں۔",
        "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.": "دفعہ 6 یہ واضح کرتی ہے کہ آئی پی سی میں تمام جرائم کی تعریفیں، تعزیری دفعات، اور مثالیں باب چہارم (عام استثنائات) میں دی گئی عام استثناؤں کے تابع ہیں، خواہ ان کا انفرادی دفعات میں ذکر نہ بھی ہو۔",
        "This is a rule of interpretation that applies to the entire IPC.": "یہ تعبیر کا ایک اصول ہے جو پوری آئی پی سی پر لاگو ہوتا ہے۔",
        "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.": "یہ اس بات کو یقینی بناتا ہے کہ باب چہارم (عام استثنائات) تمام جرائم کے لیے ایک جامع ڈھانچے کے طور پر کام کرے۔",
        "Without this section, each offense would need to explicitly reference all applicable exception": "اس دفعہ کے بغیر، ہر جرم میں تمام لاگو استثناؤں کا واضح طور پر حوالہ دینا ضروری ہوتا۔",
        //Section 7
        "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.": "یہ دفعہ طے کرتی ہے کہ ضابطہ میں جو اصطلاحات ایک بار واضح کر دی جائیں، انہیں پورے ضابطہ میں اسی مفہوم میں استعمال کیا جائے گا، جب تک کہ کوئی متضاد ارادہ ظاہر نہ ہو۔",
        "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.": "ضابطہ کے کسی بھی حصے میں جو اصطلاح وضاحت کے ساتھ بیان کی گئی ہے، وہ ضابطہ کے ہر حصے میں اسی وضاحت کے مطابق استعمال کی جائے گی۔",
        "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.": "دفعہ 7 اس بات کو یقینی بناتی ہے کہ آئی پی سی میں اصطلاحات کے معانی میں ہم آہنگی رہے۔ ایک بار کسی اصطلاح کو کسی جگہ وضاحت کے ساتھ بیان کر دیا جائے تو وہی مفہوم ہر جگہ لاگو ہوگا، جب تک کہ واضح طور پر کچھ اور نہ کہا گیا ہو۔",
        "This is a rule of consistent interpretation that applies to the entire IPC.": "یہ ایک مستقل تعبیر کا اصول ہے جو پوری آئی پی سی پر لاگو ہوتا ہے۔",
        "It prevents different interpretations of the same term in different sections of the Code.": "یہ ضابطہ کے مختلف حصوں میں ایک ہی اصطلاح کی مختلف تعبیرات کو روکتا ہے۔",
        "It adds certainty and predictability to the application of criminal law.": "یہ فوجداری قانون کے اطلاق میں یقین دہانی اور پیش بینی کو بڑھاتا ہے۔"
 

      },
      or: {
        //Section 1
        "This section defines the title of the Code and its territorial jurisdiction.": "ଏହି ଧାରା କୋଡ୍‌ର ଶିରୋନାମା ଏବଂ ତାହାର ଅଞ୍ଚଳିକ ଅଧିକାରକ୍ଷେତ୍ରକୁ ପରିଭାଷିତ କରେ।",
        "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.": "ଏହି ଆଇନକୁ ଭାରତୀୟ ଦଣ୍ଡ ସଂହିତା ବୋଲି କୁହାଯିବ, ଏବଂ ଏହା ଜମ୍ମୁ ଓ କାଶ୍ମୀର ରାଜ୍ୟକୁ ଛାଡ଼ି ସମଗ୍ର ଭାରତରେ ଲାଗୁ ହେବ।",
        "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).": "ଭାରତୀୟ ଦଣ୍ଡ ସଂହିତା (IPC) ଜମ୍ମୁ ଓ କାଶ୍ମୀର ଛାଡ଼ି ସମଗ୍ର ଭାରତରେ ଲାଗୁ ହୁଏ, ଯେଉଁଠାରେ ଏକ ଅଲଗା ଦଣ୍ଡ ସଂହିତା ଅଛି, ଯାହାକୁ ରଣବୀର ଦଣ୍ଡ ସଂହିତା (RPC) ବୋଲି ଜଣାଯାଏ।",
        "The IPC was originally enacted in 1860 during British colonial rule in India.": "ଭାରତରେ ବ୍ରିଟିଶ ଶାସନ କାଳରେ 1860 ମସିହାରେ IPC ପ୍ରଥମେ ପ୍ରଚଳିତ କରାଯାଇଥିଲା।",
        "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.": "2019 ରେ ଜମ୍ମୁ ଏବଂ କାଶ୍ମୀରର ପୁନର୍ଗଠନ ଏବଂ ଅନୁଚ୍ଛେଦ 370 ବିଲୋପ ପରେ, ସେଠାରେ IPC ର ପ୍ରୟୋଗ ପରିବର୍ତ୍ତିତ ହୋଇଥିବା ସମ୍ଭାବନା ଅଛି।",
        "This section establishes the geographical jurisdiction of the code's applicability.": "ଏହି ଧାରା ଆଇନଟି କେଉଁ ଭୌଗୋଳିକ ଅଞ୍ଚଳରେ ଲାଗୁ ହୁଏ ସେଥିର ଅଧିକାର ନିର୍ଦ୍ଧାରଣ କରେ।",
        //Section 2
        "This section establishes the jurisdiction of IPC over offences committed within the territory of India.": "ଏହି ଧାରା ଭାରତ ଭିତରେ ଘଟିଥିବା ଅପରାଧଗୁଡ଼ିକରେ IPC ର ଅଧିକାରକୁ ସ୍ଥାପନ କରେ।",
        "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.": "ଭାରତ ଭିତରେ ଯେଉଁ କୌଣସି ବ୍ୟକ୍ତି ଏହି ସଂହିତାର ବ୍ୟବସ୍ଥା ବିପରୀତ କୌଣସି କାର୍ଯ୍ୟ କିମ୍ବା ଅବହେଳା କରେ, ସେ ସେହିପାଇଁ କେବଳ ଏହି ସଂହିତା ଅନୁଯାୟୀ ଦଣ୍ଡନୀୟ ହେବେ।",
        "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.": "ଧାରା 2 ରେ କୁହାଯାଇଛି ଯେ ଭାରତର ଭୌଗୋଳିକ ସୀମାଭିତରେ ଯେଉଁ ବ୍ୟକ୍ତି ଅପରାଧ କରେ ସେ ଭାରତୀୟ ଦଣ୍ଡ ସଂହିତା ଅନୁଯାୟୀ ଶାସିତ ହେବେ।",
        "This section establishes territorial jurisdiction for criminal offenses in India.": "ଏହି ଧାରା ଭାରତରେ ଅପରାଧିକ କାର୍ଯ୍ୟକଳାପ ପାଇଁ ଭୂମିକ୍ଷେତ୍ର ଅଧିକାର ସ୍ଥାପନ କରେ।",
        "It applies to all persons within India regardless of nationality or citizenship.": "ଏହା ଭାରତ ଭିତରେ ଥିବା ସମସ୍ତ ବ୍ୟକ୍ତିଙ୍କୁ ଲାଗୁ ହୁଏ, ସେମାନଙ୍କର ଜାତୀୟତା ବା ନାଗରିକତା ଯେଉଁଥିଲେ ନାହିଁ।",
        "The term 'person' includes both natural persons (individuals) and legal persons (corporations).": "'ବ୍ୟକ୍ତି' ବୋଲି କୁହିଲେ ପ୍ରାକୃତିକ ବ୍ୟକ୍ତି (ବ୍ୟକ୍ତିଗତ) ଏବଂ ଆଇନସମ୍ମତ ବ୍ୟକ୍ତି (କମ୍ପାନୀ) ଉଭୟ କୁ ବୁଝାଯାଏ।",
        "The words 'and not otherwise' indicate that if an act is not made punishable under the IPC, no punishment can be awarded for it under this Code.": "'ଏବଂ ଅନ୍ୟଥା ନୁହେଁ' ବାକ୍ୟର ଅର୍ଥ ହେଉଛି ଯଦି କୌଣସି କାର୍ଯ୍ୟ IPC ଅନୁସାରେ ଦଣ୍ଡନୀୟ ନୁହେଁ, ତେବେ ଏହି ସଂହିତା ଅନୁସାରେ କୌଣସି ଦଣ୍ଡ ଦିଆଯିବ ନାହିଁ।",
         //Section 3
          "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.": "ଏହି ଧାରା ଭାରତ ବାହାରେ କିଛି ଅପରାଧଗୁଡ଼ିକରେ ଭାରତୀୟ ଆଦାଲତମାନଙ୍କର ଅଧିକାରକୁ ବୃହତ କରେ, ଯାହାକୁ କୌଣସି ଆଇନ ଅନୁସାରେ ଭାରତ ଭିତରେ ସୁନାଇଁ କରାଯାଇପାରିବ।",
          "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.": "କୌଣସି ଭାରତୀୟ ଆଇନ ଅନୁସାରେ, ଯଦି କୌଣସି ବ୍ୟକ୍ତି ଭାରତ ବାହାରେ କୌଣସି ଅପରାଧ କରେ, ସେହି ବ୍ୟକ୍ତିକୁ ଏହି ସଂହିତାର ବ୍ୟବସ୍ଥା ଅନୁଯାୟୀ ଭାବେ ଦଣ୍ଡିତ କରାଯିବ, ଯେପରିକୀ ସେହି କାର୍ଯ୍ୟ ଭାରତ ଭିତରେ କରାଯାଇଥିଲେ।",
          "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.": "ଧାରା 3 ରେ କୁହାଯାଇଛି ଯଦି କୌଣସି ଭାରତୀୟ ଆଇନ ବାହାରେ କରାଯାଇଥିବା ଅପରାଧକୁ ଭାରତ ଭିତରେ ସୁନାଇଁ କରିବାକୁ ସମ୍ମତ କରେ, ତେବେ ଅପରାଧୀକୁ IPC ଅନୁଯାୟୀ ସେହିପରି ଦଣ୍ଡିତ କରାଯିବ, ଯେପରିକୀ ସେହି ଅପରାଧ ଭାରତ ଭିତରେ କରାଯାଇଥିଲେ।",
          "This section extends the reach of Indian criminal law beyond territorial borders in specific circumstances.": "ଏହି ଧାରା ନିର୍ଦ୍ଧିଷ୍ଟ ପରିସ୍ଥିତିରେ ଭାରତୀୟ ଦଣ୍ଡାତ୍ମକ ଆଇନ ର ସୀମାକୁ ଦେଶୀୟ ସୀମା ବାହାରକୁ ବଢ଼ାଏ।",
          "It applies only when another Indian law specifically provides for extraterritorial jurisdiction.": "ଏହା ସେହି ସମୟରେ ଲାଗୁ ହୁଏ ଯେତେବେଳେ ଅନ୍ୟ କୌଣସି ଭାରତୀୟ ଆଇନ ଭିତରେ ସ୍ପଷ୍ଟ ଭାବେ ବହିଷ୍କୃତ ଅଧିକାର ଉଲ୍ଲେଖ ରହିଛି।",
          "This section does not itself create extraterritorial jurisdiction but relies on other laws to do so.": "ଏହି ଧାରା ସ୍ବୟଂ ବହିର୍ଭୂମି ଅଧିକାର ନିଷ୍ପତ୍ତି କରେନାହିଁ, ବରଂ ଅନ୍ୟ ଆଇନ ଉପରେ ନିର୍ଭର କରେ।",
          //Section 4
          "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.": "ଏହି ଧାରା ସିଧାସଳଖ ଭାବେ ଭାରତୀୟ ଆଦାଲତମାନଙ୍କର ଅଧିକାରକୁ ବୃହତ କରେ, ଯେଉଁଥିରେ କୌଣସି ଭାରତୀୟ ନାଗରିକ ବାହାରେ କିଛି ବିଶେଷ ଅପରାଧ କରେ କିମ୍ବା ଭାରତୀୟ ଜହାଜ କିମ୍ବା ବিমানରେ କରାଯାଇଥିବା ଅପରାଧଗୁଡ଼ିକୁ ସମ୍ମିଳିତ କରେ।",
          "The provisions of this Code apply also to any offence committed by— (1) any citizen of India in any place without and beyond India; (2) any person on any ship or aircraft registered in India wherever it may be; (3) any person in any place without and beyond India committing offence targeting a computer resource located in India. Explanation.—In this section— (a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code; (b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).": "ଏହି ସଂହିତାର ବ୍ୟବସ୍ଥାଗୁଡ଼ିକ ଏହିପରି କୌଣସି ଅପରାଧକୁ ମଧ୍ୟ ଲାଗୁ କରେ— (1) ଭାରତୀୟ ନାଗରିକଙ୍କ ଦ୍ୱାରା ଭାରତ ବାହାରେ କୌଣସି ସ୍ଥାନରେ କରାଯାଇଥିବା ଅପରାଧ; (2) ଭାରତରେ ପଞ୍ଜୀକୃତ କୌଣସି ଜହାଜ କିମ୍ବା ବিমানରେ କୌଣସି ବ୍ୟକ୍ତିଙ୍କ ଦ୍ୱାରା କରାଯାଇଥିବା ଅପରାଧ; (3) ଭାରତ ବାହାରେ କୌଣସି ସ୍ଥାନରେ କୌଣସି ବ୍ୟକ୍ତିଙ୍କ ଦ୍ୱାରା କମ୍ପ୍ୟୁଟର ସମ୍ପଦକୁ ଲକ୍ଷ୍ୟ କରି କରାଯାଇଥିବା ଅପରାଧ। ବ୍ୟଖ୍ୟା: ଏହି ଧାରାରେ— (a) \"ଅରାଧ\" ଶବ୍ଦରେ ଭାରତ ବାହାରେ କରାଯାଇଥିବା ସେହି ପ୍ରତ୍ୟେକ କାର୍ଯ୍ୟ ସମ୍ମିଳିତ ଅଛି, ଯଦି ସେହି କାର୍ଯ୍ୟ ଭାରତ ଭିତରେ କରାଯାଇଥାନ୍ତା, ତେବେ ସେହିପାଇଁ ଏହି ସଂହିତା ଅନୁଯାୟୀ ଦଣ୍ଡନୀୟ ହୋଇଥାନ୍ତ। (b) \"କମ୍ପ୍ୟୁଟର ସମ୍ପଦ\" ବୋଲି କୁହାଯାଇଥିବା ବ୍ୟକ୍ତିଗତ ସମ୍ପଦକୁ 2000 (21/2000) ସୂଚନା ପ୍ରଯୁକ୍ତି ଆଇନର 2 ଧାରାର 1 ବଭାଗ (k) ରେ ଦିଆଯାଇଥିବା ଅର୍ଥ ଅନୁସୂଚୀତ କରାଯିବ।",
          "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.": "ଧାରା 4 ସିଧାସଳଖ ଭାବେ ଭାରତ ବାହାରେ କିଛି ବିଶେଷ ପରିସ୍ଥିତିରେ କରାଯାଇଥିବା ଅପରାଧଗୁଡ଼ିକରେ ବୃହତ ଅଧିକାରକୁ ସ୍ଥାପନ କରେ: (1) ସମସ୍ତ ବିଶ୍ୱରେ କୌଣସି ଭାରତୀୟ ନାଗରିକଙ୍କ ଦ୍ୱାରା କରାଯାଇଥିବା ଅପରାଧ; (2) ସମସ୍ତ ବିଶ୍ୱରେ ଭାରତୀୟ ପଞ୍ଜୀକୃତ ଜହାଜ କିମ୍ବା ବিমানରେ କରାଯାଇଥିବା ଅପରାଧ; (3) ଭାରତ ଭିତରେ ଥିବା କମ୍ପ୍ୟୁଟର ସମ୍ପଦକୁ ଲକ୍ଷ୍ୟ କରି କରାଯାଇଥିବା ଅପରାଧ।",
          "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.": "ଧାରା ୩ ଠାରୁ ଭିନ୍ନ ଭାବରେ, ଏହି ଧାରା ଅନ୍ୟ ଆଇନର ଉଲ୍ଲେଖ ଛାଡ଼ି ନିଜେ ଅନ୍ତର୍ଜାତୀୟ ଅଧିକାର ସୃଷ୍ଟି କରେ।",
          "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.": "'ଅପରାଧ' ବୋଲି ବିବେଚନାରେ କୁହାଯାଇଛି ଯେ ଯଦି ସେହି କାର୍ଯ୍ୟଟି ଭାରତରେ କରାଯାଇଥାନ୍ତା, ତେବେ ଏହା IPC ଅନୁସାରେ ଦଣ୍ଡନୀୟ ହେବ।",
          "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrime concerns.": "ସାଇବର ଅପରାଧ ଅନୁଷ୍ଠାନ ପାଇଁ 2000 ର ସୂଚନା ପ୍ରଯୁକ୍ତି ଆଇନ ମାଧ୍ୟମରେ କମ୍ପ୍ୟୁଟର ସମ୍ପଦ ସହିତ ସଂଶୋଧନ ଯୋଡ଼ାଯାଇଥିଲା।",
          //Section 5
          "This section establishes that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.": "ଏହି ଧାରା ସ୍ପଷ୍ଟ କରେ ଯେ IPC ସେନା ଶିଷ୍ଟାଚାର କିମ୍ବା ଅନ୍ୟାନ୍ୟ ବିଶେଷ କିମ୍ବା ସ୍ଥାନୀୟ ଆଇନଗୁଡ଼ିକୁ ପ୍ରଭାବିତ କରେ ନାହିଁ। ଏହା ସାଧାରଣ ଦଣ୍ଡ ସଂହିତା ବାହାରେ ବିଶେଷ ବିଧିକୁ ଅଧିକୃତ କରେ।",
          "Nothing contained in this Code shall affect the provisions of any special or local law, nor shall it affect the provisions of any military law for the time being in force.": "ଏହି ସଂହିତାରେ ଥିବା କୌଣସି ବ୍ୟବସ୍ଥା କୌଣସି ବିଶେଷ କିମ୍ବା ସ୍ଥାନୀୟ ଆଇନର ବ୍ୟବସ୍ଥାଗୁଡ଼ିକୁ ପ୍ରଭାବିତ କରିବ ନାହିଁ, ଏବଂ ଏହା ସମୟରେ ପ୍ରଚଳିତ କୌଣସି ସେନା ଆଇନର ବ୍ୟବସ୍ଥାଗୁଡ଼ିକୁ ମଧ୍ୟ ପ୍ରଭାବିତ କରିବ ନାହିଁ।",
          "Section 5 clarifies that the IPC does not override any special or local laws, including military laws, that may be in force. It ensures that specific legal frameworks remain intact and applicable alongside the IPC.": "ଧାରା 5 ସ୍ପଷ୍ଟ କରେ ଯେ IPC କୌଣସି ବିଶେଷ କିମ୍ବା ସ୍ଥାନୀୟ ଆଇନଗୁଡ଼ିକୁ, ସେନା ଆଇନ ସହିତ, ପ୍ରଭାବିତ କରେ ନାହିଁ। ଏହା ସୁନିଶ୍ଚିତ କରେ ଯେ ବିଶେଷ ବିଧିଗୁଡ଼ିକ IPC ସହିତ ସମ୍ପୃକ୍ତ ରହିଥାଏ।",
          "This section recognizes the need for specialized laws for certain contexts, particularly military discipline.": "ଏହି ଧାରା କିଛି ବିଶେଷ ପରିସ୍ଥିତି, ବିଶେଷକରି ସେନା ଶୃଙ୍ଖଳା ପାଇଁ ବିଶେଷ ଆଇନର ଆବଶ୍ୟକତା ଉଲ୍ଲେଖ କରେ।",
          "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.": "ଏହା ଏହି ନୀତି ନିର୍ଦ୍ଧାରଣ କରେ ଯେ ସାଧାରଣ ଆଇନ (IPC) ବିଶେଷ ଆଇନ ସହ ଏକାସାଥିରେ ରହିପାରେ ବେଲେ ଏହା ଅପରକୁ ବାହାରିବେ ନାହିଁ।",
          "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.": "'ବିଶେଷ ଆଇନ' ବୋଲି ବୁଝାଯାଏ ଯେଉଁ ଆଇନ କିଛି ନିର୍ଦ୍ଧିଷ୍ଟ ବିଷୟ, ବ୍ୟକ୍ତି ବା ପରିସ୍ଥିତି ପାଇଁ ଲାଗୁ ହୁଏ।",
          "The term 'local law' refers to laws applicable only to particular geographical areas.": "'ସ୍ଥାନୀୟ ଆଇନ' ବୋଲି କୁହିଲେ ଖାସ ଭୌଗୋଳିକ କ୍ଷେତ୍ର ପାଇଁ ଲାଗୁ ହେଉଥିବା ଆଇନକୁ ବୁଝାଯାଏ।",
         //Section 6

          "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.": "ଏହି ଧାରା ନିର୍ଦ୍ଦିଷ୍ଟ କରେ ଯେ IPC ରେ ଦିଆଯାଇଥିବା ପରିଭାଷାଗୁଡ଼ିକ ସଂହିତା ମଧ୍ୟରେ ଥିବା ବିଶେଷଣଗୁଡ଼ିକ ଅନ୍ତର୍ଗତ ଅପବାଦଗୁଡ଼ିକ ଅଧୀନ ହେବ।",
          "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.": "ଏହି ସଂହିତାରେ ପ୍ରତ୍ୟେକ ଅପରାଧର ପରିଭାଷା, ପ୍ରତ୍ୟେକ ଦଣ୍ଡାତ୍ମକ ବ୍ୟବସ୍ଥା ଏବଂ ଏହିପରି ପରିଭାଷା କିମ୍ବା ଦଣ୍ଡାତ୍ମକ ବ୍ୟବସ୍ଥାର ପ୍ରତ୍ୟେକ ଉଦାହରଣ 'ସାଧାରଣ ଅପବାଦ' ଶୀର୍ଷକ ଅଧ୍ୟାୟରେ ଥିବା ଅପବାଦଗୁଡ଼ିକ ଅଧୀନ ଭାବରେ ବୁଝିବା ଉଚିତ, ଯଦିଓ ସେହି ଅପବାଦଗୁଡ଼ିକ ଏହିପରି ପରିଭାଷା, ଦଣ୍ଡାତ୍ମକ ବ୍ୟବସ୍ଥା କିମ୍ବା ଉଦାହରଣରେ ପୁନର୍ବାର ଉଲ୍ଲେଖ କରାଯାଇନାହିଁ।",
          "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.": "ଧାରା 6 ସ୍ପଷ୍ଟ କରେ ଯେ IPC ରେ ଥିବା ସମସ୍ତ ଅପରାଧର ପରିଭାଷା, ଦଣ୍ଡାତ୍ମକ ବ୍ୟବସ୍ଥା ଏବଂ ଉଦାହରଣଗୁଡ଼ିକ ଅଧ୍ୟାୟ IV (ସାଧାରଣ ଅପବାଦ) ରେ ଉଲ୍ଲେଖିତ ସାଧାରଣ ଅପବାଦଗୁଡ଼ିକ ଅଧୀନ, ଯଦିଓ ଏହି ଅପବାଦଗୁଡ଼ିକ ବ୍ୟକ୍ତିଗତ ବ୍ୟବସ୍ଥାରେ ସ୍ପଷ୍ଟ ଭାବରେ ଉଲ୍ଲେଖ କରାଯାଇନାହିଁ।",
          "This is a rule of interpretation that applies to the entire IPC.": "ଏହା ଏକ ବ୍ୟାଖ୍ୟା ନିୟମ ଯାହା ସମଗ୍ର IPC ଉପରେ ଲାଗୁ ହୁଏ।",
          "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.": "ଏହା ନିଶ୍ଚିତ କରେ ଯେ ଅଧ୍ୟାୟ IV (ସାଧାରଣ ଅପବାଦ) ସମସ୍ତ ଅପରାଧ ପାଇଁ ଏକ ସାର୍ବଭୌମ ଢଞ୍ଚା ଭାବରେ କାମ କରେ।",
          "Without this section, each offense would need to explicitly reference all applicable exception": "ଏହି ଧାରା ବିନା, ପ୍ରତ୍ୟେକ ଅପରାଧ ପାଇଁ ସମସ୍ତ ଲାଗୁ ହେଉଥିବା ଅପବାଦଗୁଡ଼ିକୁ ସ୍ପଷ୍ଟ ଭାବରେ ଉଲ୍ଲେଖ କରିବା ଆବଶ୍ୟକ ହେବ।",
          //Section 7
          "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.": "ଏହି ଧାରା ସ୍ଥାପନ କରେ ଯେ ସଂହିତାରେ ଏକଥର ପରିଭାଷିତ ହୋଇଥିବା ଅଭିବ୍ୟକ୍ତିଗୁଡ଼ିକ ସମଗ୍ର ସଂହିତାରେ ସେହି ଅର୍ଥରେ ବ୍ୟବହାର କରାଯିବ, ଯଦିଓ କୌଣସି ବିପରୀତ ଉଦ୍ଦେଶ୍ୟ ପ୍ରକାଶିତ ହୁଏ।",
          "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.": "ଏହି ସଂହିତାର କୌଣସି ଅଂଶରେ ବ୍ୟାଖ୍ୟା କରାଯାଇଥିବା ପ୍ରତ୍ୟେକ ଅଭିବ୍ୟକ୍ତି ସଂହିତାର ପ୍ରତ୍ୟେକ ଅଂଶରେ ସେହି ବ୍ୟାଖ୍ୟା ଅନୁଯାୟୀ ବ୍ୟବହାର କରାଯାଏ।",
          "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.": "ଧାରା 7 ନିଶ୍ଚିତ କରେ ଯେ IPC ରେ ଶବ୍ଦଗୁଡ଼ିକର ଅର୍ଥ ସମଗ୍ର ସଂହିତାରେ ସମାନ ରହିବ। ଏକଥର କୌଣସି ଶବ୍ଦ କିମ୍ବା ଅଭିବ୍ୟକ୍ତି ସଂହିତାର କୌଣସି ଅଂଶରେ ବ୍ୟାଖ୍ୟା କିମ୍ବା ପରିଭାଷିତ ହେଲେ, ସେହି ଅର୍ଥ ସଂହିତାରେ ଯେଉଁଠି ଶବ୍ଦଟି ଦେଖାଯାଏ ସେଉଁଠି ଲାଗୁ ହୁଏ, ଯଦିଓ ସ୍ପଷ୍ଟ ଭାବରେ ଅନ୍ୟଥା ଉଲ୍ଲେଖ କରାଯାଇନାହିଁ।",
          "This is a rule of consistent interpretation that applies to the entire IPC.": "ଏହା ଏକ ସମାନ ବ୍ୟାଖ୍ୟା ନିୟମ ଯାହା ସମଗ୍ର IPC ଉପରେ ଲାଗୁ ହୁଏ।",
          "It prevents different interpretations of the same term in different sections of the Code.": "ଏହା ସଂହିତାର ବିଭିନ୍ନ ଧାରାରେ ସେହି ଏକ ଶବ୍ଦର ବିଭିନ୍ନ ବ୍ୟାଖ୍ୟାକୁ ରୋକେ।",
          "It adds certainty and predictability to the application of criminal law.": "ଏହା ଆପରାଧିକ ଆଇନର ପ୍ରୟୋଗରେ ନିଶ୍ଚିତତା ଏବଂ ପୂର୍ବାନୁମାନ ଯୋଗାଏ।"


        },
      ml: {
        //Section 1
        "This section defines the title of the Code and its territorial jurisdiction.": "ഈ വകുപ്പ് കോഡിന്റെ ശീർഷകവും അതിന്റെ പ്രദേശിക അധികാര പരിധിയും നിർവചിക്കുന്നു.",
        "This Act shall be called the Indian Penal Code, and shall extend to the whole of India except the State of Jammu and Kashmir.": "ഈ നിയമം ഇന്ത്യൻ പെനൽ കോഡ് എന്ന് വിളിക്കപ്പെടും, ജമ്മു കാശ്മീർ സംസ്ഥാനത്തെ ഒഴികെ ഇന്ത്യയുടെ മുഴുവൻ ഭാഗത്തും ഇത് ബാധകമായിരിക്കും.",
        "The Indian Penal Code (IPC) applies throughout India except Jammu and Kashmir, which has its own separate penal code known as the Ranbir Penal Code (RPC).": "ഇന്ത്യൻ പെനൽ കോഡ് (IPC) ജമ്മു കാശ്മീർ ഒഴികെ ഇന്ത്യയുടെ മുഴുവൻ ഭാഗത്തും ബാധകമാണ്, ജമ്മു കാശ്മീരിന് സ്വന്തം വേറിട്ടൊരു പെനൽ കോഡ് ഉണ്ട്, അതിനെ റൺബീർ പെനൽ കോഡ് (RPC) എന്ന് വിളിക്കുന്നു.",
        "The IPC was originally enacted in 1860 during British colonial rule in India.": "ഐപിസി ഇന്ത്യയിലെ ബ്രിട്ടീഷ് ഭരണകാലത്ത് 1860-ൽ ആദ്യമായി പ്രാബല്യത്തിൽ കൊണ്ടുവന്നു.",
        "After the reorganization of Jammu and Kashmir in 2019 and the abrogation of Article 370, the application of IPC to Jammu and Kashmir may have changed.": "2019-ൽ ജമ്മു കാശ്മീരിന്റെ പുനസംഘടനയും ആർട്ടിക്കിൾ 370 ന്റെ രദ്ദാക്കലും IPCയുടെ പ്രാബല്യത്തിൽ മാറ്റങ്ങൾ വരുത്തിയേക്കാം.",
        "This section establishes the geographical jurisdiction of the code's applicability.": "ഈ വകുപ്പ് IPC നിലവിൽ വരുന്നത് ഏതു ഭൂമിശാസ്ത്രപരമായ പരിധിയിലാണ് എന്നത് നിശ്ചയിക്കുന്നു.",

        //Section 2
        "This section establishes the jurisdiction of IPC over offences committed within the territory of India.": "ഇന്ത്യയുടെ പരിധിയിൽ നടന്ന കുറ്റകൃത്യങ്ങളെ സംബന്ധിച്ച IPCയുടെ അധികാരപരിധിയാണ് ഈ വകുപ്പ് സ്ഥാപിക്കുന്നത്.",
        "Every person shall be liable to punishment under this Code and not otherwise for every act or omission contrary to the provisions thereof, of which he shall be guilty within India.": "ഇന്ത്യയിലുള്ളവർ ഈ നിയമപ്രകാരം നിയമത്തിന്റെ വ്യവസ്ഥകൾക്ക് വിരുദ്ധമായ ഓരോ കൃത്യത്തിനും അല്ലെങ്കിൽ ഉപേക്ഷങ്ങൾക്കും ഈ നിയമപ്രകാരം മാത്രമേ ശിക്ഷയ്‌ക്ക് വിധേയരാകുകയുള്ളൂ.",
        "Section 2 establishes that any person who commits an offense within the territorial boundaries of India shall be liable for punishment under the provisions of the Indian Penal Code.": "ഇന്ത്യയുടെ ഭൂഭാഗപരിധികളിൽ കുറ്റകൃത്യം ചെയ്യുന്ന ഏതു വ്യക്തിയും ഇന്ത്യൻ ശിക്ഷാനിയമപ്രകാരം ശിക്ഷയിക്ക് വിധേയനാകുമെന്ന് വകുപ്പു 2 വ്യക്തമാക്കുന്നു.",
        "This section establishes territorial jurisdiction for criminal offenses in India.": "ഭാരതത്തിൽ അക്രമകൃത്യങ്ങൾക്ക് ഐപിസിയുടെ ഭാഗമായ ആവിഷ്കാരപരിധി ഈ വകുപ്പ് വ്യക്തമാക്കുന്നു.",
        "It applies to all persons within India regardless of nationality or citizenship.": "ദേശീയതയോ പൗരത്വമോ മാനിക്കാതെ ഭാരതത്തിൻറെ പരിധിയിൽ ഉള്ള എല്ലാവർക്കും ഇത് ബാധകമാണ്.",
        "The term 'person' includes both natural persons (individuals) and legal persons (corporations).": "'വ്യക്തി' എന്ന പദം പ്രകൃതിദത്ത വ്യക്തികളെയും നിയമപരമായ സ്ഥാപനങ്ങളെയും ഉൾപ്പെടുത്തുന്നു.",
 
        //Section 3
        "This section extends the jurisdiction of Indian courts to certain offenses committed outside India that can be tried within India under any law.": "ഈ വകുപ്പ് ഇന്ത്യയുടെ പുറത്തു നടന്ന ചില കുറ്റകൃത്യങ്ങൾക്കായി ഇന്ത്യൻ കോടതികളുടെ അധികാരപരിധി വിപുലീകരിക്കുന്നു, അവയെ ഇന്ത്യയിൽ ഏതെങ്കിലും നിയമപ്രകാരം പരിഗണിക്കാം.",
        "Any person liable, by any Indian law, to be tried for an offence committed beyond India shall be dealt with according to the provisions of this Code for any act committed beyond India in the same manner as if such act had been committed within India.": "ഇന്ത്യയുടെ പുറത്തു നടന്ന കുറ്റകൃത്യങ്ങൾക്കായി ഏതെങ്കിലും ഇന്ത്യൻ നിയമപ്രകാരം ശിക്ഷയ്‌ക്ക് വിധേയരായ വ്യക്തികൾ, ഇന്ത്യയിൽ നടന്നതുപോലെ ഈ നിയമപ്രകാരം ശിക്ഷിക്കപ്പെടും.",
        "Section 3 provides that if any law in India makes an offense committed outside India triable within India, then the offender will be punished under the IPC in the same manner as if the offense had been committed within India.": "വകുപ്പ് 3 പ്രകാരം, ഇന്ത്യയിൽ പുറത്തു നടന്ന കുറ്റകൃത്യങ്ങൾക്കായി ഇന്ത്യയിൽ പരിഗണിക്കപ്പെടുന്ന നിയമങ്ങളുണ്ടെങ്കിൽ, അത്തരത്തിലുള്ള കുറ്റകൃത്യങ്ങൾക്കായി IPC പ്രകാരം ശിക്ഷിക്കപ്പെടും.",
        "The words 'and not otherwise' indicate that if an act is not made punishable under the IPC, no punishment can be awarded for it under this Code.": "'അല്ലെങ്കിൽ അല്ല' എന്നത് അർത്ഥമാക്കുന്നത് IPC പ്രകാരം ശിക്ഷനീയമല്ലെങ്കിൽ ആ പ്രവൃത്തിക്ക് ശിക്ഷ നൽകാനാവില്ല എന്നതാണ്.",
        "This section extends the reach of Indian criminal law beyond territorial borders in specific circumstances.": "കുറിച്ചപ്പെട്ട സാഹചര്യങ്ങളിൽ ഇന്ത്യൻ ക്രിമിനൽ നിയമം രാജ്യസീമകൾക്കപ്പുറത്ത് വ്യാപിപ്പിക്കാൻ ഈ വകുപ്പ് സഹായിക്കുന്നു.",
        "It applies only when another Indian law specifically provides for extraterritorial jurisdiction.": "മറ്റൊരു ഇന്ത്യൻ നിയമം വിദേശ അധികാര പരിധി സംബന്ധിച്ച് വ്യക്തമാക്കുമ്പോഴാണ് ഇത് പ്രാബല്യത്തിൽ വരുന്നത്.",
 
        //Section 4
        "This section directly extends the jurisdiction of Indian courts to certain specific offenses committed outside India by citizens of India or on Indian ships or aircraft.": "ഈ വകുപ്പ് ഇന്ത്യയുടെ പുറത്തു നടന്ന ചില പ്രത്യേക കുറ്റകൃത്യങ്ങൾക്കായി ഇന്ത്യൻ കോടതികളുടെ അധികാരപരിധി നേരിട്ട് വിപുലീകരിക്കുന്നു, അവ ഇന്ത്യയുടെ നാഗരികർ അല്ലെങ്കിൽ ഇന്ത്യൻ കപ്പലുകളിലോ വിമാനങ്ങളിലോ നടന്നിട്ടുള്ളവയാണ്.",
        "The provisions of this Code apply also to any offence committed by— (1) any citizen of India in any place without and beyond India; (2) any person on any ship or aircraft registered in India wherever it may be; (3) any person in any place without and beyond India committing offence targeting a computer resource located in India. Explanation.—In this section— (a) the word \"offence\" includes every act committed outside India which, if committed in India, would be punishable under this Code; (b) the expression \"computer resource\" shall have the meaning assigned to it in clause (k) of sub-section (1) of section 2 of the Information Technology Act, 2000 (21 of 2000).": "ഈ നിയമത്തിന്റെ വ്യവസ്ഥകൾ ഇന്ത്യയുടെ പുറത്തു നടന്ന കുറ്റകൃത്യങ്ങൾക്കായി ബാധകമാണ്— (1) ഇന്ത്യയിലെ ഏതെങ്കിലും സ്ഥലത്ത് നിന്നുള്ള ഇന്ത്യൻ നാഗരികൻ; (2) ഇന്ത്യയിൽ രജിസ്റ്റർ ചെയ്ത കപ്പലുകളിലോ വിമാനങ്ങളിലോ നിന്നുള്ള വ്യക്തി; (3) ഇന്ത്യയിലെ കംപ്യൂട്ടർ വിഭവങ്ങളെ ലക്ഷ്യമിട്ടുള്ള കുറ്റകൃത്യങ്ങൾ നടത്തുന്നത്. വിശദീകരണം: ഈ വകുപ്പിൽ— (a) \"കുറ്റകൃത്യം\" എന്ന പദം ഇന്ത്യയുടെ പുറത്തു നടന്ന എല്ലാ കൃത്യങ്ങളെയും ഉൾക്കൊള്ളുന്നു, അവ ഇന്ത്യയിൽ നടന്നിരുന്നെങ്കിൽ ഈ നിയമപ്രകാരം ശിക്ഷിക്കപ്പെടും; (b) \"കംപ്യൂട്ടർ വിഭവം\" എന്ന പദം 2000-ലെ വിവര സാങ്കേതിക വിദ്യാ നിയമത്തിലെ 2-ാം വകുപ്പിന്റെ 1-ാം ഉപവകുപ്പിലെ (k) ക്ലോസിൽ നൽകിയ അർത്ഥം ഉൾക്കൊള്ളുന്നു.",
        "Section 4 directly establishes extraterritorial jurisdiction over offenses committed outside India in three specific circumstances: (1) offenses committed by Indian citizens anywhere in the world, (2) offenses committed on Indian-registered ships or aircraft anywhere in the world, and (3) offenses targeting computer resources located in India.": "വകുപ്പ് 4 സിദ്ധാന്തപരമായി ഇന്ത്യയുടെ പുറത്തു നടന്ന കുറ്റകൃത്യങ്ങൾക്കായി വിദേശ രാജ്യങ്ങളിൽ നിന്നുള്ള ചില പ്രത്യേക സാഹചര്യങ്ങളിൽ അധികാരപരിധി സ്ഥാപിക്കുന്നു: (1) ലോകത്തിന്റെ ഏതെങ്കിലും ഭാഗത്ത് ഇന്ത്യൻ നാഗരികർ നടത്തിയ കുറ്റകൃത്യങ്ങൾ; (2) ലോകത്തിന്റെ ഏതെങ്കിലും ഭാഗത്ത് ഇന്ത്യൻ രജിസ്റ്റർ ചെയ്ത കപ്പലുകളിലോ വിമാനങ്ങളിലോ നിന്നുള്ള കുറ്റകൃത്യങ്ങൾ; (3) ഇന്ത്യയിലെ കംപ്യൂട്ടർ വിഭവങ്ങളെ ലക്ഷ്യമിട്ടുള്ള കുറ്റകൃത്യങ്ങൾ.",
        "This section does not itself create extraterritorial jurisdiction but relies on other laws to do so.": "ഈ വകുപ്പ് സ്വതന്ത്രമായി വിദേശ പരിധി സൃഷ്ടിക്കുന്നില്ല, മറിച്ച് മറ്റു നിയമങ്ങളെ ആശ്രയിക്കുന്നു.",
        "Unlike Section 3, this section directly creates extraterritorial jurisdiction without needing reference to other laws.": "മൂന്നാം വകുപ്പ് പോലെ അല്ലാതെ, ഈ വകുപ്പ് നേരിട്ട് വിദേശ അധികാര പരിധി സൃഷ്ടിക്കുന്നു, മറ്റ് നിയമങ്ങളെ ആശ്രയിക്കാതെ.",
        "The definition of 'offence' in the Explanation means that the act must be punishable under the IPC if it were committed in India.": "'കുറ്റം' എന്ന വാക്കിന്റെ വിവരണത്തിൽ അർത്ഥമാകുന്നത് ആ പ്രവർത്തി ഇന്ത്യയിൽ നടന്നിരുന്നെങ്കിൽ IPC പ്രകാരം ശിക്ഷനീയമായിരിക്കണം എന്നാണ്.",
         //Section 5
        "This section clarifies that the IPC does not override or affect special laws dealing with military discipline or other special or local laws. It preserves the authority of special legislation outside the general criminal code.": "ഈ വകുപ്പ് സൈനിക ശിക്ഷണവുമായി ബന്ധപ്പെട്ട പ്രത്യേക നിയമങ്ങൾ അല്ലെങ്കിൽ മറ്റ് പ്രത്യേക അല്ലെങ്കിൽ പ്രാദേശിക നിയമങ്ങളെ IPC ബാധിക്കുകയോ ബാധിക്കുകയോ ചെയ്യുന്നില്ലെന്ന് വ്യക്തമാക്കുന്നു। ഇത് പൊതുവായ കുറ്റകൃത്യ നിയമത്തിന് പുറത്ത് പ്രത്യേക നിയമങ്ങളുടെ അധികാരത്തെ സംരക്ഷിക്കുന്നു.",
        "Nothing contained in this Code shall affect the provisions of any special or local law, nor shall it affect the provisions of any military law for the time being in force.": "ഈ സങ്കേതത്തിൽ ഉള്ളത് ഏതെങ്കിലും പ്രത്യേക അല്ലെങ്കിൽ പ്രാദേശിക നിയമത്തിന്റെ വ്യവസ്ഥകളെ ബാധിക്കുകയോ, നിലവിൽ പ്രാബല്യത്തിൽ ഉള്ള സൈനിക നിയമത്തിന്റെ വ്യവസ്ഥകളെ ബാധിക്കുകയോ ചെയ്യില്ല.",
        "Section 5 clarifies that the IPC does not override any special or local laws, including military laws, that may be in force. It ensures that specific legal frameworks remain intact and applicable alongside the IPC.": "വകുപ്പ് 5 IPC നിലവിൽ പ്രാബല്യത്തിൽ ഉള്ള സൈനിക നിയമങ്ങൾ ഉൾപ്പെടെയുള്ള ഏതെങ്കിലും പ്രത്യേക അല്ലെങ്കിൽ പ്രാദേശിക നിയമങ്ങളെ ബാധിക്കുകയോ ബാധിക്കുകയോ ചെയ്യുന്നില്ലെന്ന് വ്യക്തമാക്കുന്നു. ഇത് പ്രത്യേക നിയമപരിഷ്കാരങ്ങൾ IPC-നൊപ്പം നിലനിൽക്കുകയും ബാധകമാക്കുകയും ചെയ്യുന്നു.",        "The amendment including computer resources was added through the Information Technology Act, 2000, to address cybercrime concerns.": "സൈബർ കുറ്റകൃത്യങ്ങൾ നിയന്ത്രിക്കാൻ, 2000 ലെ വിവര സാങ്കേതിക നിയമം വഴി കമ്പ്യൂട്ടർ വിഭവങ്ങൾ ഉൾപ്പെടുത്തുന്ന ഭേദഗതി ചേർക്കപ്പെട്ടു.",
        "This section recognizes the need for specialized laws for certain contexts, particularly military discipline.": "കുറിച്ചും സൈനിക നിയന്ത്രണങ്ങൾ പോലുള്ള ചില സാഹചര്യങ്ങളിൽ പ്രത്യേക നിയമങ്ങൾ ആവശ്യമെന്നത് ഈ വകുപ്പ് അംഗീകരിക്കുന്നു.",
        "It establishes the principle that general law (IPC) may coexist with special laws without overriding them.": "പൊതു നിയമമായ IPC, പ്രത്യേക നിയമങ്ങളെ മറികടക്കാതെ കൂടെയുള്ളതായി പ്രവർത്തിക്കാമെന്ന സിദ്ധാന്തം ഇത് സ്ഥാപിക്കുന്നു.",
        "The term 'special law' refers to laws applicable to particular subjects, persons, or circumstances.": "'പ്രത്യേക നിയമം' എന്നത് ചില പ്രത്യേക വിഷയങ്ങൾക്കും വ്യക്തികൾക്കും സാഹചര്യങ്ങൾക്കുമുള്ള നിയമങ്ങളെയാണ് സൂചിപ്പിക്കുന്നത്.",
        "The term 'local law' refers to laws applicable only to particular geographical areas.": "'പ്രാദേശിക നിയമം' എന്നത് പ്രത്യേക ഭൗമപരിധികളിൽ മാത്രം ബാധകമായ നിയമങ്ങളെയാണ് സൂചിപ്പിക്കുന്നത്.",
        //Section 6
        "This section establishes that definitions in the IPC are subject to exceptions that may be contained within the Code itself.": "ഈ വകുപ്പ് IPC-യിലുള്ള നിർവചനങ്ങൾ സ്വയം കോഡിൽ ഉൾപ്പെടുന്ന ഒഴിവുകളിൽ നിയമിതമാണെന്ന് സ്ഥാപിക്കുന്നു.",
        "Throughout this Code every definition of an offence, every penal provision and every illustration of every such definition or penal provision, shall be understood subject to the exceptions contained in the Chapter entitled 'General Exceptions', though those exceptions are not repeated in such definition, penal provision, or illustration.": "ഈ കൊഡിന്റെ മുഴുവൻ ഭാഗത്തും, ഒരു കുറ്റത്തിന്റെയോ ശിക്ഷാനിബന്ധനയുടേയോ അവയുടെ ഉദാഹരണങ്ങളുടേയോ എല്ലാ നിർവചനങ്ങളും 'പൊതു ഒഴിവുകൾ' എന്ന തലക്കെട്ടുള്ള അധ്യായത്തിൽ ഉൾപ്പെടുന്ന ഒഴിവുകൾക്കു വിധേയമായിട്ടായിരിക്കും മനസ്സിലാക്കേണ്ടത്, അതിന്യവശ്യമായ ഒഴിവുകൾ ആ നിർവചനങ്ങളിലും ശിക്ഷാനിബന്ധനകളിലും ഉദാഹരണങ്ങളിലുമൊന്നും പുനരവതരിപ്പിച്ചിട്ടില്ലെങ്കിലും.",
        "Section 6 clarifies that all definitions of offenses, penal provisions, and illustrations in the IPC are subject to the general exceptions outlined in Chapter IV (General Exceptions), even when these exceptions are not specifically mentioned in the individual provisions.": "വ്യക്തമായ വ്യത്യാസമില്ലാത്ത സാഹചര്യങ്ങളിലും IPC-യിലെ എല്ലാ കുറ്റങ്ങളുടെ നിർവചനങ്ങളും ശിക്ഷാനിബന്ധനകളും ഉദാഹരണങ്ങളും അധ്യായം IV (പൊതു ഒഴിവുകൾ) ൽ വ്യാഖ്യാനിച്ച പൊതുവായ ഒഴിവുകൾക്കു വിധേയമാണെന്ന് വകുപ്പ് 6 വ്യക്തമാക്കുന്നു.",
        "This is a rule of interpretation that applies to the entire IPC.": "ഇത് മുഴുവൻ IPC-യിലേക്കും ബാധകമായ ഒരു വ്യാഖ്യാന നയം ആണു.",
        "It ensures that Chapter IV (General Exceptions) operates as an overarching framework for all offenses.": "അധ്യായം IV (പൊതു ഒഴിവുകൾ) എല്ലായ്പ്പോഴും എല്ലാ കുറ്റങ്ങൾക്കും ഒരു പൊതുവായ ഘടനയായി പ്രവർത്തിക്കുന്നതിനെ ഇത് ഉറപ്പാക്കുന്നു.",
        "Without this section, each offense would need to explicitly reference all applicable exception": "ഈ വകുപ്പില്ലാതെ ഓരോ കുറ്റത്തിനും ബാധകമായ എല്ലാ ഒഴിവുകളും പ്രത്യേകം പരാമർശിക്കേണ്ടതായി വരും.",
        //Section 7 
        "This section establishes that expressions once defined in the Code shall be used in the same sense throughout, unless a contrary intention appears.": "ഒരു അഭിമതം വ്യക്തമായി പ്രകടമാകുന്നില്ലെങ്കിൽ, കോഡിൽ ഒരിക്കൽ നിർവചിച്ചിരിക്കുന്ന പദങ്ങൾ എല്ലായിടത്തും അതേ അർത്ഥത്തിൽ തന്നെ ഉപയോഗിക്കപ്പെടണമെന്നത് ഈ വകുപ്പ് സ്ഥാപിക്കുന്നു.",
        "Every expression which is explained in any part of this Code, is used in every part of this Code in conformity with the explanation.": "ഈ കൊഡിന്റെ ഏതെങ്കിലും ഭാഗത്ത് വ്യാഖ്യാനിച്ചിട്ടുള്ള ഓരോ പദവും അതേ വ്യാഖ്യാനത്തോടൊപ്പം മറ്റു ഭാഗങ്ങളിലും ഉപയോഗിക്കപ്പെടുന്നു.",
        "Section 7 ensures consistency in the meaning of terms throughout the IPC. Once a term or expression is explained or defined in any part of the Code, that same meaning applies wherever the term appears in the Code, unless specifically stated otherwise.": "IPC-യിൽ പദങ്ങളുടെയും അർത്ഥത്തിന്റെയും സുസ്ഥിരത ഉറപ്പാക്കുകയാണ് വകുപ്പ് 7 ചെയ്യുന്നത്. ഒരു പദം ഒരിടത്ത് വ്യാഖ്യാനിച്ചാൽ അതേ അർത്ഥം പിന്നീട് എവിടെ വന്നാലും ബാധകമായിരിക്കും, വ്യക്തമായി മറിച്ചായി പറഞ്ഞിട്ടില്ലെങ്കിൽ.",
        "This is a rule of consistent interpretation that applies to the entire IPC.": "ഇത് മുഴുവൻ IPC-ലും ബാധകമായ ഒരു ഏകരൂപ വ്യാഖ്യാന നിയമമാണ്.",
        "It prevents different interpretations of the same term in different sections of the Code.": "ഒരു ہی പദം സാങ്കേതികമായി വ്യത്യസ്ത ധാരണകളിലേക്കു നയിക്കാതിരിക്കാനുള്ള പ്രതിരോധമാണ് ഇതിലൂടെ ലഭിക്കുന്നത്.",
        "It adds certainty and predictability to the application of criminal law.": "ഇത് ക്രിമിനൽ നിയമം പ്രയോഗിക്കുമ്പോൾ സ്ഥിരതയും പ്രവചന ശേഷിയും നൽകുന്നു."


      }

    };

    const langTranslations = mockTranslations[targetLang];
    return langTranslations && langTranslations[text] ? langTranslations[text] : text;
  };

  // Translate content
  const translateContent = async (content, targetLang) => {
    if (targetLang === 'en') return content;
    
    const cacheKey = `${content.section_number}_${targetLang}`;
    if (translatedContent[cacheKey]) {
      return translatedContent[cacheKey];
    }

    setIsTranslating(prev => ({ ...prev, [cacheKey]: true }));

    try {
      const translated = {
        ...content,
        description: await translateText(content.description, targetLang),
        text: await translateText(content.text, targetLang),
        explanation: await translateText(content.explanation, targetLang),
        notes: content.notes ? await Promise.all(content.notes.map(note => translateText(note, targetLang))) : [],
      };

      setTranslatedContent(prev => ({ ...prev, [cacheKey]: translated }));
      return translated;
    } finally {
      setIsTranslating(prev => ({ ...prev, [cacheKey]: false }));
    }
  };

  // Handle language change
  const handleLanguageChange = (langCode) => {
    setCurrentLanguage(langCode);
    setShowLanguageDropdown(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (languageDropdownRef.current && !languageDropdownRef.current.contains(event.target)) {
        setShowLanguageDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keep focus on search input when typing
  useEffect(() => {
    if (currentView === 'search' && searchInputRef.current) {
      const timeoutId = setTimeout(() => {
        searchInputRef.current.focus();
      }, 0);
      return () => clearTimeout(timeoutId);
    }
  }, [currentView, searchQuery]);

  // Filter results based on search query
  const filteredResults = ipcSections.filter(section => {
    const query = searchQuery.toLowerCase();
    return (
      (section.title && section.title.toLowerCase().includes(query)) ||
      (section.short_title && section.short_title.toLowerCase().includes(query)) ||
      (section.description && section.description.toLowerCase().includes(query)) ||
      (section.explanation && section.explanation.toLowerCase().includes(query)) ||
      (section.keywords && section.keywords.some(keyword => 
        keyword && keyword.toLowerCase().includes(query)
      )) ||
      (section.section_number && section.section_number.toString().includes(searchQuery)) ||
      (section.purpose && section.purpose.primary && section.purpose.primary.toLowerCase().includes(query))
    );
  });

  // Handle card click
  const handleCardClick = async (section) => {
    const translatedSection = await translateContent(section, currentLanguage);
    setSelectedSection(translatedSection);
    setCurrentView('detail');
  };

  // Go back to search results
  const goBackToSearch = () => {
    setCurrentView('search');
    setSelectedSection(null);
  };

  // Handle search input changes
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (e.target !== document.activeElement) {
      e.target.focus();
    }
  };

  // Language Selector Component
  const LanguageSelector = () => (
    <div className="relative" ref={languageDropdownRef}>
      <button
        onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <Globe className="w-4 h-4 text-gray-600" />
        <span className="text-sm font-medium text-gray-700">
          {languages[currentLanguage]?.flag} {languages[currentLanguage]?.name}
        </span>
        <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${showLanguageDropdown ? 'rotate-180' : ''}`} />
      </button>

      {showLanguageDropdown && (
        <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 min-w-48">
          <div className="py-2">
            {Object.entries(languages).map(([code, lang]) => (
              <button
                key={code}
                onClick={() => handleLanguageChange(code)}
                className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors ${
                  currentLanguage === code ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                }`}
              >
                <span className="mr-2">{lang.flag}</span>
                {lang.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // Search Results View
  const SearchView = () => (
    <div className="max-w-5xl mx-auto p-6">
      {/* Header with Logo and Language Selector */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-6">
          <div className="text-center flex-1">
            <div className="w-24 h-24 mx-auto mb-4 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">IPC</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Indian Penal Code Search</h1>
          </div>
          <LanguageSelector />
        </div>
      </div>

      {/* Search Input Section */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            autoComplete="off"
            autoCorrect="off"
            spellCheck="false"
            autoFocus
            onBlur={(e) => {
              const relatedTarget = e.relatedTarget;
              if (!relatedTarget || !relatedTarget.closest('[data-search-result]')) {
                setTimeout(() => {
                  if (searchInputRef.current && document.activeElement !== searchInputRef.current) {
                    searchInputRef.current.focus();
                  }
                }, 0);
              }
            }}
          />
        </div>
      </div>

      {/* Results Count */}
      {searchQuery && (
        <p className="text-gray-600 mb-4">
          {filteredResults.length} {t.resultsFound} "{searchQuery}"
        </p>
      )}

      {/* Search Results Cards */}
      <div className="space-y-4">
        {(searchQuery ? filteredResults : ipcSections).map((section, index) => (
          <div
            key={section.section_number}
            data-search-result="true"
            onClick={() => handleCardClick(section)}
            className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-lg hover:border-blue-300 cursor-pointer transition-all duration-200"
            tabIndex="0"
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCardClick(section);
              }
            }}
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h2 className="text-xl font-bold text-blue-700 mb-1">
                  {t.section} {section.section_number}
                </h2>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {section.short_title}
                </h3>
              </div>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {t.general}
              </span>
            </div>
            
            <p className="text-gray-600 mb-3">
              {section.description}
            </p>

            {/* Keywords */}
            {section.keywords && section.keywords.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {section.keywords.slice(0, 3).map((keyword, idx) => (
                  <span
                    key={idx}
                    className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm"
                  >
                    {keyword}
                  </span>
                ))}
                {section.keywords.length > 3 && (
                  <span className="text-gray-500 text-sm">
                    +{section.keywords.length - 3} more
                  </span>
                )}
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <span className="text-green-600 font-medium text-sm">
                {section.description}
              </span>
              <div className="flex items-center text-blue-600">
                <span className="text-sm mr-2">{t.viewDetails}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {searchQuery && filteredResults.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">{t.noResults} "{searchQuery}"</p>
          <p className="text-gray-400 mt-2">{t.tryDifferent}</p>
        </div>
      )}
    </div>
  );
  
  // Detail View for Selected Section
  const DetailView = () => (
    <div className="max-w-5xl mx-auto p-6">
      {/* Header with Back Button and Language Selector */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={goBackToSearch}
          className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          {t.backToSearch}
        </button>
        <LanguageSelector />
      </div>

      {/* Section Details */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="border-b border-gray-200 pb-6 mb-6">
          <h1 className="text-3xl font-bold text-blue-700 mb-2">
            {t.section} {selectedSection.section_number}
          </h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            {selectedSection.short_title}
          </h2>
          <div className="flex gap-3">
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">
              {t.general}
            </span>
          </div>
        </div>

        <div className="space-y-8">
          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">{t.description}</h3>
            <p className="text-gray-700 leading-relaxed">
              {selectedSection.description}
            </p>
          </div>

          {/* Full Legal Text */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">{t.legalText}</h3>
            <div className="bg-gray-50 border-l-4 border-blue-500 p-4">
              <p className="text-gray-800 leading-relaxed text-justify italic">
                {selectedSection.text}
              </p>
            </div>
          </div>

          {/* Explanation */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">{t.explanation}</h3>
            <p className="text-gray-700 leading-relaxed">
              {selectedSection.explanation}
            </p>
          </div>

          {/* Notes */}
          {selectedSection.notes && selectedSection.notes.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">{t.keyNotes}</h3>
              <ul className="space-y-2">
                {selectedSection.notes.map((note, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-500 mr-2 mt-1">•</span>
                    <span className="text-gray-700">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Related Sections */}
          {selectedSection.related_sections && selectedSection.related_sections.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">{t.relatedSections}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedSection.related_sections.map((relatedSection, index) => (
                  <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <p className="font-semibold text-gray-800">{t.section} {relatedSection.section || 'N/A'}</p>
                    <p className="text-gray-600 text-sm">{relatedSection.title || 'No title available'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Keywords */}
          {selectedSection.keywords && selectedSection.keywords.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">{t.keywords}</h3>
              <div className="flex flex-wrap gap-2">
                {selectedSection.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {currentView === 'search' ? <SearchView /> : <DetailView />}
    </div>
  );
};

export default IPCSearchApp;