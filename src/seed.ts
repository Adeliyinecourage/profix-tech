import config from '@payload-config'
import { getPayload } from 'payload'
import { serviceDepartments } from '@/collections/Services'

type DemoService = {
  title: string
  slug: string
  department: (typeof serviceDepartments)[number]['value']
  order: number
  featured: boolean
  icon: string
  summary: string
  offerings: string[]
  faqs: { question: string; answer: string }[]
}

const demoServices: DemoService[] = [
  {
    title: 'Laptop and Computer Repair',
    slug: 'laptop-computer-repair',
    department: 'device-repair',
    order: 1,
    featured: true,
    icon: 'laptop',
    summary: 'Diagnostics, maintenance and repairs for laptops and desktop computers.',
    offerings: ['Hardware diagnostics and troubleshooting', 'Screen, keyboard and battery replacement', 'Operating system installation and configuration', 'Performance upgrades and maintenance'],
    faqs: [{ question: 'Can I bring a laptop that will not power on?', answer: 'Yes. We can inspect the device, identify likely causes and explain the available repair options.' }],
  },
  {
    title: 'Phone and iPhone Repair',
    slug: 'phone-iphone-repair',
    department: 'device-repair',
    order: 2,
    featured: true,
    icon: 'smartphone',
    summary: 'Professional troubleshooting and repair for smartphones, including iPhone devices.',
    offerings: ['Screen and battery replacement', 'Charging and power fault diagnosis', 'Camera, speaker and microphone repairs', 'Software troubleshooting and updates'],
    faqs: [{ question: 'Do you work on iPhones?', answer: 'Yes. iPhone diagnostics and supported hardware and software repairs are part of the service.' }],
  },
  {
    title: 'Printer Repair and Maintenance',
    slug: 'printer-repair-maintenance',
    department: 'device-repair',
    order: 3,
    featured: false,
    icon: 'printer',
    summary: 'Troubleshooting and maintenance for common home and office printer problems.',
    offerings: ['Paper-feed and printing fault diagnosis', 'Connectivity and driver setup', 'Routine cleaning and maintenance'],
    faqs: [],
  },
  {
    title: 'Data Recovery and Device Support',
    slug: 'data-recovery-device-support',
    department: 'device-repair',
    order: 4,
    featured: false,
    icon: 'hard-drive',
    summary: 'Assessment and recovery support for accessible data on faulty storage devices.',
    offerings: ['Storage device assessment', 'File recovery where technically possible', 'Data backup and transfer assistance'],
    faqs: [{ question: 'Can every lost file be recovered?', answer: 'No. Recovery depends on the device condition and how the data was lost. We assess the device before advising.' }],
  },
  {
    title: 'Motherboard and Microsoldering Repairs',
    slug: 'motherboard-microsoldering-repairs',
    department: 'board-repair',
    order: 1,
    featured: true,
    icon: 'cpu',
    summary: 'Component-level diagnostics and repair for supported phone and computer boards.',
    offerings: ['Board-level fault diagnosis', 'Connector and component replacement', 'Charging and power circuit troubleshooting', 'Microsoldering inspection and repair'],
    faqs: [{ question: 'Do you replace complete motherboards only?', answer: 'Not always. Where practical, we assess component-level repair options before recommending replacement.' }],
  },
  {
    title: 'iPhone Board-Level Repair',
    slug: 'iphone-board-level-repair',
    department: 'board-repair',
    order: 2,
    featured: true,
    icon: 'circuit-board',
    summary: 'Advanced diagnostics for supported iPhone motherboard and logic-board faults.',
    offerings: ['Power and startup fault diagnosis', 'Charging circuit troubleshooting', 'Connector and component-level repair'],
    faqs: [],
  },
  {
    title: 'Laptop Motherboard Diagnostics',
    slug: 'laptop-motherboard-diagnostics',
    department: 'board-repair',
    order: 3,
    featured: false,
    icon: 'cpu',
    summary: 'Structured diagnosis of laptop motherboard power, charging and startup faults.',
    offerings: ['No-power and no-display diagnosis', 'Charging circuit assessment', 'Component-level repair where viable'],
    faqs: [],
  },
  {
    title: 'Network Setup and Configuration',
    slug: 'network-setup-configuration',
    department: 'networking',
    order: 1,
    featured: true,
    icon: 'network',
    summary: 'Reliable wired and wireless network setup for homes, offices and growing organisations.',
    offerings: ['Router and access point configuration', 'LAN setup and troubleshooting', 'Network expansion and optimisation', 'Basic network documentation'],
    faqs: [],
  },
  {
    title: 'Structured Cabling',
    slug: 'structured-cabling',
    department: 'networking',
    order: 2,
    featured: false,
    icon: 'cable',
    summary: 'Organised data cabling solutions for office and building connectivity.',
    offerings: ['Network point installation', 'Cable termination and testing', 'Rack organisation and labelling'],
    faqs: [],
  },
  {
    title: 'CCTV Installation and Support',
    slug: 'cctv-installation-support',
    department: 'security',
    order: 1,
    featured: true,
    icon: 'cctv',
    summary: 'Camera installation, recorder configuration and maintenance for properties and businesses.',
    offerings: ['Site assessment and camera planning', 'IP and analogue camera installation', 'DVR and NVR configuration', 'Remote viewing setup and maintenance'],
    faqs: [{ question: 'Can I view my cameras remotely?', answer: 'Remote viewing can be configured where the equipment, internet connection and network setup support it.' }],
  },
  {
    title: 'Access Control Systems',
    slug: 'access-control-systems',
    department: 'security',
    order: 2,
    featured: false,
    icon: 'fingerprint',
    summary: 'Access management solutions for offices, facilities and controlled entry points.',
    offerings: ['Access control device installation', 'User and credential configuration', 'System testing and maintenance'],
    faqs: [],
  },
  {
    title: 'Electric Fence Systems',
    slug: 'electric-fence-systems',
    department: 'security',
    order: 3,
    featured: false,
    icon: 'shield-check',
    summary: 'Electric fence installation and maintenance planning for property security.',
    offerings: ['Site assessment and system planning', 'Installation and system checks', 'Maintenance and fault inspection'],
    faqs: [],
  },
  {
    title: 'Gate Motor Installation and Support',
    slug: 'gate-motor-installation-support',
    department: 'automation',
    order: 1,
    featured: true,
    icon: 'workflow',
    summary: 'Automated gate access solutions with installation, setup and maintenance support.',
    offerings: ['Gate motor assessment and installation', 'Remote and control configuration', 'Routine maintenance and troubleshooting'],
    faqs: [],
  },
  {
    title: 'Business Software and Web Development',
    slug: 'business-software-web-development',
    department: 'digital',
    order: 1,
    featured: true,
    icon: 'code',
    summary: 'Websites and practical software systems designed around business workflows.',
    offerings: ['Business websites and landing pages', 'Custom web applications', 'Booking and enquiry systems', 'Ongoing updates and support'],
    faqs: [],
  },
  {
    title: 'Graphics Design and Branding',
    slug: 'graphics-design-branding',
    department: 'digital',
    order: 2,
    featured: false,
    icon: 'palette',
    summary: 'Visual design support for businesses, campaigns and digital communication.',
    offerings: ['Business flyers and promotional artwork', 'Brand identity design', 'Social media graphics'],
    faqs: [],
  },
  {
    title: 'Laptop and Computer Sales',
    slug: 'laptop-computer-sales',
    department: 'sales',
    order: 1,
    featured: true,
    icon: 'shopping-bag',
    summary: 'Laptop and computer supply with configuration and after-sales support options.',
    offerings: ['Laptop and desktop sourcing', 'Device setup and software installation', 'Upgrade and accessory recommendations'],
    faqs: [{ question: 'Can I request a specific laptop model?', answer: 'You can send us your requirements and budget so availability and suitable options can be checked.' }],
  },
  {
    title: 'Phones and Accessories',
    slug: 'phones-accessories',
    department: 'sales',
    order: 2,
    featured: false,
    icon: 'headphones',
    summary: 'Selected mobile devices, peripherals and technology accessories.',
    offerings: ['Phone sourcing enquiries', 'Chargers, cables and accessories', 'Device setup assistance'],
    faqs: [],
  },
]

async function seed() {
  const payload = await getPayload({ config })

  for (const service of demoServices) {
    const existing = await payload.find({
      collection: 'services',
      where: { slug: { equals: service.slug } },
      limit: 1,
      depth: 0,
      draft: false,
      overrideAccess: true,
    })

    const data = {
      ...service,
      offerings: service.offerings.map((label) => ({ label })),
      _status: 'published' as const,
    }

    if (existing.docs[0]) {
      await payload.update({
        collection: 'services',
        id: existing.docs[0].id,
        data,
        draft: false,
        overrideAccess: true,
      })
      console.info(`Updated service: ${service.title}`)
    } else {
      await payload.create({
        collection: 'services',
        data,
        draft: false,
        overrideAccess: true,
      })
      console.info(`Created service: ${service.title}`)
    }
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      companyName: 'ProFix Tech',
      tagline: 'Fix. Build. Connect.',
      contact: {
        phone: '0592184251',
        whatsappNumber: '233592184251',
      },
    },
    overrideAccess: true,
  })

  const verification = await payload.find({
    collection: 'services',
    where: { _status: { equals: 'published' } },
    limit: 200,
    depth: 0,
    draft: false,
    overrideAccess: true,
  })

  console.info(`Demo seed complete. Published services visible in this database: ${verification.totalDocs}.`)
  console.info('Open /admin/collections/services to manage the service records.')
}

try {
  await seed()
} catch (error) {
  console.error('Demo seed failed:', error)
  process.exitCode = 1
}
