import adminSpecialistImage from '../assets/qads.png'
import adminSpecialistImage1 from '../assets/jof.png'
import adminSpecialistImage2 from '../assets/rai.png'
import adminSpecialistImage3 from '../assets/james.png'
import adminSpecialistImage5 from '../assets/nouf.png'
import adminSpecialistImage7 from '../assets/cris.png'
import adminSpecialistImage8 from '../assets/xhe.png'
import supervisorImage from '../assets/cat.jpg'
import supportLeadImage from '../assets/ivan.png'
import adminSpecialistImage9 from '../assets/rus.png'
import adminSpecialistImage10 from '../assets/rhod.png'
import adminSpecialistImage14 from '../assets/von.png'
import adminSpecialistImage11 from '../assets/angel.png'
import adminSpecialistImage12 from '../assets/anja.png'
import adminSpecialistImage13 from '../assets/yousef.png'
import adminSpecialistImage15 from '../assets/cha.png'
import adminSpecialistImage16 from '../assets/rose.jpg'
import adminSpecialistImage17 from '../assets/jay.jpg'
import adminSpecialistImage18 from '../assets/ky.png'
import adminSpecialistImage19 from '../assets/kim.jpg'
import adminSpecialistImage20 from '../assets/nicole.png'
import adminSpecialistImage21 from '../assets/karylle.png'
import adminSpecialistImage22 from '../assets/jam.png'
import adminSpecialistImage23 from '../assets/khadeeja.jpg'
import adminSpecialistImage24 from '../assets/aisha.png'
import adminSpecialistImage25 from '../assets/kd.png'
import adminSpecialistImage26 from '../assets/jannah.png'
import './member.css'


const staffMembers = [
  {
    name: 'Catrizia Patrimonio',
    role: 'Supervisor',
    image: supervisorImage,
    bio: 'Leads and oversees daily team operations, ensuring high standards of performance, accuracy, and efficiency while fostering collaboration, professional development, and operational excellence.',
  },
  {
    name: 'Ivan Guerrero',
    role: 'IT Specialist',
    image: supportLeadImage,
    bio: 'Manages the law firm’s technology infrastructure, cybersecurity, and internal systems. Develops web applications, digital solutions, and automation tools to enhance operational efficiency, data security, and business productivity.',
  },
  {
    name: 'Qadeer Tulawie',
    role: 'Admin Specialist',
    image: adminSpecialistImage,
    bio: 'Provides administrative and operational support through accurate documentation, organized record management, and efficient coordination of case-related activities.',
  },
  {
    name: 'Joffrey Esperancilla',
    role: 'Admin Specialist',
    image: adminSpecialistImage1,
    bio: 'Supports daily administrative operations by maintaining organized records, coordinating documentation, and ensuring the timely completion of case support tasks.',
  },
  {
    name: 'Raiza Aming',
    role: 'Admin Specialist',
    image: adminSpecialistImage2,
    bio: 'Contributes to efficient case administration through careful document management, accurate data handling, and reliable support for daily operational requirements.',
  },
  {
    name: 'James Santos',
    role: 'Admin Specialist',
    image: adminSpecialistImage3,
    bio: 'Assists with administrative processes, case documentation, and operational coordination, ensuring accuracy, consistency, and efficiency across assigned responsibilities.',
  },
  {
    name: 'Nouf Hassan',
    role: 'Admin Specialist',
    image: adminSpecialistImage5,
    bio: 'Supports case-related administrative activities through organized documentation, effective coordination, and attention to detail in maintaining operational workflows.',
  },
  {
    name: 'Cris Ann Aguirre',
    role: 'Admin Specialist',
    image: adminSpecialistImage7,
    bio: 'Provides dependable administrative assistance by maintaining accurate records, organizing case documents, and supporting the efficient execution of daily operations.',
  },
  {
    name: 'Xhean Macrohon',
    role: 'Admin Specialist',
    image: adminSpecialistImage8,
    bio: 'Assists with administrative coordination, document processing, and case support activities while maintaining accuracy and professionalism in daily responsibilities.',
  },
  {
    name: 'Rhodmin Lou Berioso',
    role: 'Admin Specialist',
    image: adminSpecialistImage10,
    bio: 'Contributes to streamlined administrative operations through effective record management, organized documentation, and consistent support for case-related workflows.',
  },
  {
    name: 'Angel Dela Peña',
    role: 'Admin Specialist',
    image: adminSpecialistImage11,
    bio: 'Supports administrative and case management processes by ensuring documents are properly organized, information is accurately maintained, and assigned tasks are completed efficiently.',
  },
  {
    name: 'Angelina Jade Beralde',
    role: 'Admin Specialist',
    image: adminSpecialistImage12,
    bio: 'Provides organized and detail-oriented administrative support, assisting with documentation, record maintenance, and the coordination of daily case support activities.',
  },
  {
    name: 'Yousef Manzur',
    role: 'Admin Specialist',
    image: adminSpecialistImage13,
    bio: 'Assists in maintaining efficient administrative workflows through accurate information management, document coordination, and dependable operational support.',
  },
  {
    name: 'Rashdi Von Hassan',
    role: 'Admin Specialist',
    image: adminSpecialistImage14,
    bio: 'Supports daily operations by coordinating administrative tasks, maintaining organized case records, and contributing to the accurate and timely processing of documentation.',
  },
  {
    name: 'Charls Mangubat',
    role: 'Admin Specialist',
    image: adminSpecialistImage15,
    bio: 'Provides administrative and operational assistance through efficient document handling, accurate recordkeeping, and consistent support for case-related processes.',
  },
  {
    name: 'Nielrose Banua',
    role: 'Admin Specialist',
    image: adminSpecialistImage16,
    bio: 'Contributes to effective administrative operations by maintaining organized documentation, supporting case workflows, and ensuring accuracy in assigned responsibilities.',
  },
  {
    name: 'Rowel Sanson J.R',
    role: 'Admin Specialist',
    image: adminSpecialistImage17,
    bio: 'Assists with daily administrative functions, document organization, and case support activities, contributing to efficient and well-coordinated operations.',
  },
  {
    name: 'Kylene Salazar',
    role: 'Admin Specialist',
    image: adminSpecialistImage18,
    bio: 'Provides reliable administrative support through careful documentation, accurate information management, and efficient coordination of assigned operational tasks.',
  },
  {
    name: 'Kim Las Marias',
    role: 'Admin Specialist',
    image: adminSpecialistImage19,
    bio: 'Supports administrative workflows by organizing case-related documents, maintaining accurate records, and assisting with the timely completion of operational requirements.',
  },
  {
    name: 'Lain Nicole Gaspar',
    role: 'Admin Specialist',
    image: adminSpecialistImage20,
    bio: 'Contributes to smooth daily operations through organized recordkeeping, detail-oriented document management, and dependable administrative and case support.',
  },
  {
    name: 'Karylle Kate Mondejar',
    role: 'Admin Specialist',
    image: adminSpecialistImage21,
    bio: 'Provides professional administrative support through efficient document management, accurate recordkeeping, and effective case coordination. Contributes to the smooth operation of the law firm by maintaining organized workflows and ensuring the timely completion of administrative tasks.',
  },
  {
  name: 'Jameel Awad',
  role: 'IT Specialist',
  image: adminSpecialistImage22,
  bio: 'Provides technical support and maintains the firms IT infrastructure to ensure reliable and efficient daily operations. Assists with system troubleshooting, software management, and technology solutions that enhance productivity and support the firm’s operational needs.',
},
{
  name: 'Khadeeja Susulan',
  role: 'Admin Specialist',
  image: adminSpecialistImage23,
  bio: 'Supports the firms daily operations through effective administrative coordination, document preparation, and case management assistance. Demonstrates professionalism, attention to detail, and organizational skills in maintaining accurate records and ensuring efficient workflows.',
},
{
  name:'Aisha Alpasain',
  role:'Admin Specialist',
  image:adminSpecialistImage24,
  bio:'Provides dedicated administrative support through meticulous document management, accurate recordkeeping, and efficient case coordination. Committed to maintaining organized workflows and ensuring the timely completion of administrative tasks.',
},
{
  name: 'Kaydee Cadano',
  role: 'Admin Specialist',
  image: adminSpecialistImage25,
  bio: 'Supports the firms daily operations by managing administrative tasks, organizing case files, and coordinating internal communications. Her attention to detail and commitment to efficiency help ensure that records remain accurate, deadlines are met, and the legal team receives reliable support.',
},
{
  name: 'Jannah Bianca Isabel Del Rio',
  role: 'Admin Specialist',
  image: adminSpecialistImage26,
  bio: 'Assists the legal team with document preparation, case information management, and daily administrative activities. With a strong focus on accuracy, organization, and confidentiality, she helps maintain efficient workflows and supports the timely completion of case-related tasks.',
}
]

export default function MemberSection() {
  return (
    <section id="staff" className="member-section">
      <div className="member-shell">
        <div className="member-heading">
          <p className="member-eyebrow">
            <span aria-hidden="true" />
            Our Staff
          </p>

          <h2>
            Meet the Team
            <span> Supporting Daily Operations</span>
          </h2>
        </div>

        <div className="member-grid">
          {staffMembers.map((member) => (
            <article key={member.name} className="member-card">
              <div className="member-photo-wrap">
                <img
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  className="member-photo"
                />
              </div>

              <div className="member-card-body">
                <p className="member-role">{member.role}</p>
                <h3>{member.name}</h3>
                <p className="member-bio">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}



