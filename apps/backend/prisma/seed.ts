import { PrismaClient, UserRole, LicenseStatus, DocumentType, InvoiceStatus, TicketPriority, TicketStatus, CmsServerType } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("მიმდინარეობს SmartPlayer.ge-ის საწყისი მონაცემების ჩატვირთვა ბაზაში...");

  const isProd = process.env.NODE_ENV === "production";
  const seedDemoUsers = !isProd || process.env.SEED_DEMO_USERS === "true";

  // 1. სუპერ-ადმინისტრატორი (პროდაქშენში იქმნება მხოლოდ თუ ბაზაში არცერთი SUPER_ADMIN არ არსებობს)
  const existingAdmin = await prisma.user.findFirst({
    where: { role: UserRole.SUPER_ADMIN },
  });

  let admin = existingAdmin;
  if (!admin) {
    const adminPass = await bcrypt.hash(
      process.env.SEED_ADMIN_PASSWORD || "SmartAdmin2026!",
      10
    );
    admin = await prisma.user.create({
      data: {
        email: "admin@smartplayer.ge",
        passwordHash: adminPass,
        fullName: "SmartPlayer სუპერ-ადმინი",
        phone: "+995 599 00 00 00",
        role: UserRole.SUPER_ADMIN,
      },
    });
  }

  if (seedDemoUsers) {
    const adminPass = await bcrypt.hash(
      process.env.SEED_ADMIN_PASSWORD || "SmartAdmin2026!",
      10
    );
    const clientPass = await bcrypt.hash(
      process.env.SEED_CLIENT_PASSWORD || "SmartClient2026!",
      10
    );

    await prisma.user.upsert({
      where: { email: "support@smartplayer.ge" },
      update: {},
      create: {
        email: "support@smartplayer.ge",
        passwordHash: adminPass,
        fullName: "ტექნიკური მხარდაჭერის გუნდი",
        role: UserRole.SUPPORT_AGENT,
      },
    });

    // 2. სადემონსტრაციო B2B კლიენტი კომპანია და პირადი კაბინეტის მომხმარებელი
    const demoCompany = await prisma.company.upsert({
      where: { taxId: "405123456" },
      update: {},
      create: {
        name: "შპს სმარტ რითეილ ჯორჯია",
        taxId: "405123456",
        industry: "რითეილი და სავაჭრო ქსელები",
        address: "თბილისი, ჭავჭავაძის გამზ. 34",
        contactPhone: "+995 577 11 22 33",
        contactEmail: "client@smartplayer.ge",
        cmsServerType: CmsServerType.CLOUD,
      },
    });

    const clientOwner = await prisma.user.upsert({
      where: { email: "client@smartplayer.ge" },
      update: {},
      create: {
        email: "client@smartplayer.ge",
        passwordHash: clientPass,
        fullName: "გიორგი ბერიძე (დირექტორი)",
        phone: "+995 577 11 22 33",
        role: UserRole.CLIENT_OWNER,
        companyId: demoCompany.id,
      },
    });

    await prisma.user.upsert({
      where: { email: "it@smartplayer.ge" },
      update: {},
      create: {
        email: "it@smartplayer.ge",
        passwordHash: clientPass,
        fullName: "ლევან კაპანაძე (IT ინჟინერი)",
        phone: "+995 577 44 55 66",
        role: UserRole.CLIENT_MEMBER,
        companyId: demoCompany.id,
      },
    });

    // 3. ლიცენზიები
    await prisma.license.upsert({
      where: { licenseCode: "SP-GE-ENT-2026-001" },
      update: {},
      create: {
        companyId: demoCompany.id,
        licenseCode: "SP-GE-ENT-2026-001",
        planName: "SmartPlayer Enterprise Cloud",
        screenCount: 45,
        osPlatform: "Samsung Tizen / LG webOS",
        status: LicenseStatus.ACTIVE,
        startsAt: new Date("2026-01-15T00:00:00Z"),
        expiresAt: new Date("2027-01-15T00:00:00Z"),
        notes: "თბილისისა და ბათუმის ფილიალების სარეკლამო ეკრანები",
      },
    });

    // 4. ინვოისი და ხელშეკრულება
    await prisma.invoice.upsert({
      where: { invoiceNumber: "INV-2026-0101" },
      update: {},
      create: {
        invoiceNumber: "INV-2026-0101",
        documentType: DocumentType.INVOICE,
        companyId: demoCompany.id,
        amount: 4500.0,
        currency: "GEL",
        description: "SmartPlayer Enterprise 45 ეკრანის წლიური მომსახურება",
        status: InvoiceStatus.ISSUED,
        issuedAt: new Date(),
        dueAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      },
    });

    await prisma.invoice.upsert({
      where: { invoiceNumber: "CNT-2026-0012" },
      update: {},
      create: {
        invoiceNumber: "CNT-2026-0012",
        documentType: DocumentType.CONTRACT,
        companyId: demoCompany.id,
        amount: 4500.0,
        currency: "GEL",
        description: "B2B გენერალური მომსახურების ხელშეკრულება #12",
        status: InvoiceStatus.PAID,
        issuedAt: new Date("2026-01-15T00:00:00Z"),
        dueAt: new Date("2026-01-20T00:00:00Z"),
        paidAt: new Date("2026-01-18T00:00:00Z"),
      },
    });

    // 5. სადემონსტრაციო ტექნიკური თიქეთი
    const existingTickets = await prisma.supportTicket.count({
      where: { companyId: demoCompany.id },
    });
    if (existingTickets === 0) {
      await prisma.supportTicket.create({
        data: {
          companyId: demoCompany.id,
          authorId: clientOwner.id,
          assigneeId: admin.id,
          subject: "ახალი ფილიალის ვიდეო კედლის (2x2) კონფიგურაცია",
          screenLocation: "თბილისი მოლი, მე-2 სართული",
          osPlatform: "Samsung Tizen 7.0",
          priority: TicketPriority.HIGH,
          status: TicketStatus.IN_PROGRESS,
          messages: {
            create: [
              {
                senderId: clientOwner.id,
                body: "გამარჯობა, ახალ ფილიალში დავამონტაჟეთ 4 პანელი და გვჭირდება სინქრონული 2x2 რეჟიმის ჩართვა.",
                attachmentKeys: [],
              },
              {
                senderId: admin.id,
                body: "გამარჯობა გიორგი! შაბლონი უკვე გამზადებულია თქვენს CMS კაბინეტში, დღეს 16:00-ზე დისტანციურად გავტესტავთ.",
                attachmentKeys: [],
              },
            ],
          },
        },
      });
    }
  }

  // 6. საიტის გლობალური პარამეტრები
  const defaultSettings = [
    {
      key: "show_projects",
      value: false,
      description: "პროექტების გვერდისა და მთავარი გვერდის სლაიდერის ჩვენება",
    },
    {
      key: "contact_info",
      value: {
        email: "info.smartplayer@gmail.com",
        supportEmail: "info.smartplayer@gmail.com",
        locationGe: "თბილისი, საქართველო",
        locationEn: "Tbilisi, Georgia",
        whatsapp: "",
      },
      description: "საკონტაქტო მონაცემები",
    },
    {
      key: "marketing_widgets",
      value: {
        ga4Id: "",
        gtmId: "",
        metaPixelId: "",
        chatProvider: "crisp",
        crispWebsiteId: "",
        floatingContactEnabled: true,
      },
      description: "ანალიტიკისა და ონლაინ ჩატის პარამეტრები",
    },
  ];

  for (const s of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }

  console.log("საწყისი მონაცემები წარმატებით ჩაიტვირთა!");
}

main()
  .catch((err) => {
    console.error("საწყისი მონაცემების ჩატვირთვის შეცდომა:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
