import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Language = "en" | "km" | "cn";

const translations: Record<string, string> = {
  Home: "ទំព័រដើម",
  Products: "ផលិតផល",
  "Our Process": "ដំណើរការរបស់យើង",
  "About Us": "អំពីយើង",
  Contact: "ទំនាក់ទំនង",
  Language: "ភាសា",
  English: "English",
  ខ្មែរ: "ខ្មែរ",
  "Select language": "ជ្រើសរើសភាសា",
  "Open menu": "បើកម៉ឺនុយ",
  "Close menu": "បិទម៉ឺនុយ",

  "ISO VERIFIED": "បញ្ជាក់ដោយ ISO",
  "Every batch is produced under an audited ISO management system, from farm collection through to cleaning, grading and packing.":
    "រាល់បាច់ទាំងអស់ត្រូវបានផលិតក្រោមប្រព័ន្ធគ្រប់គ្រង ISO ដែលបានធ្វើសវនកម្ម ចាប់តាំងពីការប្រមូលពីកសិដ្ឋាន រហូតដល់ការសម្អាត ការចាត់ថ្នាក់ និងការវេចខ្ចប់។",
  "QUICK LINKS": "តំណភ្ជាប់រហ័ស",
  "The Process": "ដំណើរការ",
  "SOCIAL MEDIA": "បណ្តាញសង្គម",
  "CONTACT US": "ទំនាក់ទំនងមកយើង",
  "View ISO certification": "មើលវិញ្ញាបនបត្រ ISO",
  "ISO certification": "វិញ្ញាបនបត្រ ISO",
  "© 2026 QUEEN. All Rights Reserved.": "© 2026 QUEEN។ រក្សាសិទ្ធិគ្រប់យ៉ាង។",

  "Production Process": "ដំណើរការផលិត",
  "Carefully selected, hygienically processed, and packed with care — from our habitats to your table.":
    "ជ្រើសរើសដោយយកចិត្តទុកដាក់ កែច្នៃដោយអនាម័យ និងវេចខ្ចប់ដោយប្រុងប្រយ័ត្ន — ពីជម្រករបស់យើងទៅកាន់តុរបស់អ្នក។",
  "OUR PRODUCTION PROCESS": "ដំណើរការផលិតរបស់យើង",
  "Every batch goes through five carefully managed steps.":
    "រាល់បាច់ទាំងអស់ឆ្លងកាត់ជំហានចំនួនប្រាំដែលគ្រប់គ្រងដោយយកចិត្តទុកដាក់។",
  "Our nests are handled with precision at every stage, cleaned by hand, and checked for quality before they are packed for export.":
    "សំបុករបស់យើងត្រូវបានគ្រប់គ្រងដោយភាពជាក់លាក់គ្រប់ដំណាក់កាល សម្អាតដោយដៃ និងពិនិត្យគុណភាពមុនពេលវេចខ្ចប់សម្រាប់នាំចេញ។",
  "Ethical Sourcing": "ការទិញយកប្រកបដោយក្រមសីលធម៌",
  "From Queen's finest habitats": "ពីជម្រកដ៏ល្អបំផុតរបស់ QUEEN",
  "We partner with responsible swiftlet farmers who maintain natural, humane bird house environments. Our nests are sourced from certified farms in Southeast Asia where swiftlets nest freely, and no birds are harmed in the process.":
    "យើងធ្វើការជាមួយកសិករចិញ្ចឹមត្រចៀកកាំដែលមានទំនួលខុសត្រូវ ដែលថែរក្សាបរិស្ថានជម្រកបក្សីធម្មជាតិ។ សំបុករបស់យើងបានមកពីកសិដ្ឋានដែលមានវិញ្ញាបនបត្រនៅអាស៊ីអាគ្នេយ៍ ជាកន្លែងដែលត្រចៀកកាំបង្កើតសំបុកដោយសេរី ហើយគ្មានបក្សីណារងគ្រោះឡើយ។",
  "Carefully selected natural bird's nests — sustainably and ethically sourced.":
    "សំបុកត្រចៀកកាំធម្មជាតិដែលជ្រើសរើសដោយយកចិត្តទុកដាក់ — ប្រភពមកពីការអភិរក្ស និងក្រមសីលធម៌។",
  "Bird house in a natural field environment":
    "ជម្រកបក្សីនៅក្នុងបរិស្ថានធម្មជាតិ",
  "Careful Selection": "ការជ្រើសរើសដោយយកចិត្តទុកដាក់",
  "Only the finest pass our eyes":
    "មានតែល្អបំផុតទេដែលឆ្លងកាត់ការពិនិត្យរបស់យើង",
  "Each nest is individually inspected by our skilled team. We assess strand length, colour, shape, and overall integrity. Only nests that meet our premium grade standards are accepted into our processing line.":
    "សំបុកនីមួយៗត្រូវបានពិនិត្យដោយក្រុមការងារជំនាញរបស់យើង។ យើងវាយតម្លៃប្រវែងសរសៃ ពណ៌ រូបរាង និងភាពរឹងមាំទាំងមូល។ មានតែសំបុកដែលឆ្លងតាមស្តង់ដារពិសេសរបស់យើងទេដែលត្រូវបានទទួលចូលក្នុងខ្សែសង្វាក់កែច្នៃ។",
  "Visual inspection ensures authenticity and natural premium quality.":
    "ការពិនិត្យដោយភ្នែកធានានូវភាពពិតប្រាកដ និងគុណភាពធម្មជាតិល្អបំផុត។",
  "Close-up of a premium raw bird's nest": "រូបជិតនៃសំបុកត្រចៀកកាំឆៅដ៏ពិសេស",
  "Quality Processing": "ការកែច្នៃគុណភាព",
  "Controlled and hygienic": "គ្រប់គ្រង និងមានអនាម័យ",
  "After cleaning, nests are processed under strict hygiene protocols in our controlled environment. Temperature, humidity, and handling are carefully monitored to maintain purity and preserve natural nutrients throughout.":
    "បន្ទាប់ពីសម្អាត សំបុកត្រូវកែច្នៃក្រោមពិធីការអនាម័យតឹងរ៉ឹងនៅក្នុងបរិស្ថានគ្រប់គ្រងរបស់យើង។ សីតុណ្ហភាព សំណើម និងវិធីគ្រប់គ្រងត្រូវបានតាមដានដោយយកចិត្តទុកដាក់ ដើម្បីរក្សាភាពបរិសុទ្ធ និងសារធាតុចិញ្ចឹមធម្មជាតិ។",
  "Prepared under rigorous hygiene and processing standards.":
    "រៀបចំក្រោមស្តង់ដារអនាម័យ និងកែច្នៃដ៏តឹងរ៉ឹង។",
  "Clean food processing facility": "រោងចក្រកែច្នៃអាហារស្អាត",
  Preparation: "ការរៀបចំ",
  "Every piece, verified": "គ្រប់ដុំ ឆ្លងកាត់ការផ្ទៀងផ្ទាត់",
  "Before packaging, each nest undergoes a final quality review. Our team checks for consistency, cleanliness, and grade classification. Only products that pass every checkpoint are approved for the next stage.":
    "មុនពេលវេចខ្ចប់ សំបុកនីមួយៗឆ្លងកាត់ការពិនិត្យគុណភាពចុងក្រោយ។ ក្រុមការងាររបស់យើងពិនិត្យភាពជាប់គ្នា ភាពស្អាត និងការចាត់ថ្នាក់។ មានតែផលិតផលដែលឆ្លងគ្រប់ចំណុចត្រួតពិនិត្យទេដែលត្រូវបានអនុម័តសម្រាប់ដំណាក់កាលបន្ទាប់។",
  "No nest leaves our facility without passing a thorough final review.":
    "គ្មានសំបុកណាចាកចេញពីរោងចក្ររបស់យើងដោយមិនឆ្លងកាត់ការពិនិត្យចុងក្រោយហ្មត់ចត់ឡើយ។",
  "Premium product inspection": "ការពិនិត្យផលិតផលពិសេស",
  "Premium Packaging": "ការវេចខ្ចប់ពិសេស",
  "Worthy of what's inside": "សមនឹងអ្វីដែលនៅក្នុង",
  "Each product is carefully packed in our premium packaging, designed to maintain freshness and present the product beautifully. Premium packaging is portioned at 80ml per cup, while our standard products are portioned at 150ml per cup.":
    "ផលិតផលនីមួយៗត្រូវបានវេចខ្ចប់ដោយយកចិត្តទុកដាក់ក្នុងកញ្ចប់ពិសេសរបស់យើង ដែលរចនាឡើងដើម្បីរក្សាភាពស្រស់ និងបង្ហាញផលិតផលដោយស្រស់ស្អាត។ កញ្ចប់ពិសេសមានបរិមាណ ៨០មីលីលីត្រក្នុងមួយពែង ចំណែកផលិតផលធម្មតាមាន ១៥០មីលីលីត្រក្នុងមួយពែង។",
  "Premium: 80ml per cup. Standard: 150ml per cup.":
    "ពិសេស៖ ៨០មីលីលីត្រក្នុងមួយពែង។ ធម្មតា៖ ១៥០មីលីលីត្រក្នុងមួយពែង។",
  "Elegant premium product packaging": "ការវេចខ្ចប់ផលិតផលពិសេសដ៏ប្រណិត",
  "Discover the Pure Essence of Nature with Our Premium Bird Nests":
    "ស្វែងយល់ពីខ្លឹមសារបរិសុទ្ធនៃធម្មជាតិ ជាមួយសំបុកត្រចៀកកាំពិសេសរបស់យើង",
  "Experience unmatched quality, safety, and care with every order.":
    "ទទួលបានគុណភាព សុវត្ថិភាព និងការយកចិត្តទុកដាក់ដែលគ្មានគូប្រៀប រាល់លើកដែលអ្នកបញ្ជាទិញ។",
  "SHOP NOW": "ទិញឥឡូវ",

  "Farm to Cup": "ពីកសិដ្ឋានទៅពែង",
  "Farm to Drying": "ពីកសិដ្ឋានទៅការសម្ងួត",
  "From ethical sourcing to premium packaging — the path behind every cup.":
    "ពីការទិញយកប្រកបដោយក្រមសីលធម៌ រហូតដល់ការវេចខ្ចប់ពិសេស — ផ្លូវដំណើរនៅពីក្រោយពែងនីមួយៗ។",
  "Checking, selecting, and drying — the path that preserves natural purity.":
    "ការពិនិត្យ ការជ្រើសរើស និងការសម្ងួត — ផ្លូវដំណើរដែលរក្សាភាពបរិសុទ្ធធម្មជាតិ។",
  "OUR PROCESS PATH": "ផ្លូវដំណើរការរបស់យើង",
  "Bird Nest Farming": "ការចិញ្ចឹមសំបុកត្រចៀកកាំ",
  "Raising swiftlets in a natural environment":
    "ការចិញ្ចឹមត្រចៀកកាំក្នុងបរិស្ថានធម្មជាតិ",
  "Swiftlets naturally build their nests in carefully maintained bird houses. We work with responsible farmers who provide suitable environments for swiftlets to nest safely and naturally.":
    "ត្រចៀកកាំបង្កើតសំបុកដោយធម្មជាតិនៅក្នុងជម្រកបក្សីដែលថែរក្សាយ៉ាងល្អ។ យើងធ្វើការជាមួយកសិករដែលមានទំនួលខុសត្រូវ ដែលផ្តល់បរិស្ថានសមស្របឱ្យត្រចៀកកាំបង្កើតសំបុកដោយសុវត្ថិភាព និងធម្មជាតិ។",
  "Naturally formed bird's nests, responsibly and carefully sourced.":
    "សំបុកត្រចៀកកាំដែលបង្កើតឡើងដោយធម្មជាតិ មានប្រភពមកពីការទិញយកប្រកបដោយទំនួលខុសត្រូវ។",
  "Swiftlet bird house in a natural environment":
    "ជម្រកត្រចៀកកាំក្នុងបរិស្ថានធម្មជាតិ",
  "Nest Harvesting": "ការប្រមូលសំបុក",
  "Carefully collecting mature bird's nests":
    "ការប្រមូលសំបុកត្រចៀកកាំចាស់ទុំដោយយកចិត្តទុកដាក់",
  "Mature bird's nests are carefully collected by experienced farmers using responsible harvesting practices. Each nest is handled with care to preserve its natural shape and structure.":
    "សំបុកចាស់ទុំត្រូវបានប្រមូលដោយយកចិត្តទុកដាក់ពីកសិករដែលមានបទពិសោធន៍ តាមរយៈវិធីប្រមូលប្រកបដោយទំនួលខុសត្រូវ។ សំបុកនីមួយៗត្រូវបានគ្រប់គ្រងដោយប្រុងប្រយ័ត្ន ដើម្បីរក្សារូបរាង និងរចនាសម្ព័ន្ធធម្មជាតិ។",
  "Carefully harvested nests with attention to natural quality.":
    "សំបុកដែលប្រមូលដោយយកចិត្តទុកដាក់ សំដៅលើគុណភាពធម្មជាតិ។",
  "Freshly harvested natural bird's nests":
    "សំបុកត្រចៀកកាំធម្មជាតិដែលទើបប្រមូល",
  "Initial Inspection": "ការពិនិត្យដំបូង",
  "Checking quality, size, and condition": "ពិនិត្យគុណភាព ទំហំ និងសភាព",
  "Every harvested nest undergoes an initial inspection. Our team examines its natural appearance, colour, structure, and overall condition before selecting suitable nests for further processing.":
    "សំបុកដែលប្រមូលបានទាំងអស់ឆ្លងកាត់ការពិនិត្យដំបូង។ ក្រុមការងាររបស់យើងពិនិត្យរូបរាងធម្មជាតិ ពណ៌ រចនាសម្ព័ន្ធ និងសភាពទាំងមូល មុនពេលជ្រើសរើសសំបុកសមស្របសម្រាប់កែច្នៃបន្ត។",
  "Careful inspection to select nests that meet our quality standards.":
    "ការពិនិត្យយ៉ាងល្អិតល្អន់ ដើម្បីជ្រើសរើសសំបុកដែលឆ្លងតាមស្តង់ដារគុណភាពរបស់យើង។",
  "Bird's nests undergoing initial quality inspection":
    "សំបុកត្រចៀកកាំកំពុងឆ្លងកាត់ការពិនិត្យគុណភាពដំបូង",
  "Cleaning & Feather Removal": "ការសម្អាត និងដករោម",
  "Removing impurities with precision": "ដកភាពមិនបរិសុទ្ធដោយភាពជាក់លាក់",
  "Skilled workers carefully remove feathers, dust, and other unwanted impurities using specialized tools. Each nest is cleaned individually while preserving its delicate natural strands.":
    "កម្មករជំនាញដករោម ធូលី និងភាពមិនបរិសុទ្ធផ្សេងៗចេញដោយប្រើឧបករណ៍ឯកទេស។ សំបុកនីមួយៗត្រូវសម្អាតដោយឡែក ខណៈរក្សាសរសៃធម្មជាតិដ៏ផុយស្រួយរបស់វា។",
  "Meticulous cleaning to maintain purity and natural structure.":
    "ការសម្អាតហ្មត់ចត់ ដើម្បីរក្សាភាពបរិសុទ្ធ និងរចនាសម្ព័ន្ធធម្មជាតិ។",
  "Workers carefully cleaning bird's nests":
    "កម្មករកំពុងសម្អាតសំបុកត្រចៀកកាំដោយយកចិត្តទុកដាក់",
  "Soaking & Preparation": "ការត្រាំ និងការរៀបចំ",
  "Preparing nests for cooking": "រៀបចំសំបុកសម្រាប់ការចម្អិន",
  "After cleaning, the bird's nests are soaked under controlled conditions to soften their natural strands. They are then carefully prepared according to the requirements of the final product.":
    "បន្ទាប់ពីសម្អាត សំបុកត្រចៀកកាំត្រូវត្រាំក្នុងលក្ខខណ្ឌគ្រប់គ្រង ដើម្បីឱ្យសរសៃធម្មជាតិទន់។ បន្ទាប់មក វាត្រូវរៀបចំដោយយកចិត្តទុកដាក់ តាមតម្រូវការនៃផលិតផលចុងក្រោយ។",
  "Carefully prepared nests for a delicate texture.":
    "សំបុករៀបចំដោយយកចិត្តទុកដាក់ សម្រាប់វាយនភាពផុយស្រួយ។",
  "Cleaned bird's nests prepared for cooking":
    "សំបុកត្រចៀកកាំស្អាតដែលរៀបចំសម្រាប់ចម្អិន",
  "Cooking & Sterilization": "ការចម្អិន និងការក្រះមេរោគ",
  "Carefully prepared under controlled conditions":
    "រៀបចំដោយយកចិត្តទុកដាក់ក្រោមលក្ខខណ្ឌគ្រប់គ្រង",
  "Prepared bird's nests undergo controlled cooking and appropriate heat treatment. Hygienic processing procedures are followed to achieve the desired texture and meet food safety requirements.":
    "សំបុកដែលបានរៀបចំឆ្លងកាត់ការចម្អិន និងការព្យាបាលដោយកម្ដៅសមស្របតាមលក្ខខណ្ឌគ្រប់គ្រង។ នីតិវិធីកែច្នៃអនាម័យត្រូវបានអនុវត្ត ដើម្បីទទួលបានវាយនភាពដែលចង់បាន និងឆ្លងតាមតម្រូវការសុវត្ថិភាពអាហារ។",
  "Controlled cooking and hygienic processing for product quality.":
    "ការចម្អិនគ្រប់គ្រង និងការកែច្នៃអនាម័យ ដើម្បីគុណភាពផលិតផល។",
  "Bird's nest cooking and processing": "ការចម្អិន និងកែច្នៃសំបុកត្រចៀកកាំ",
  Packaging: "ការវេចខ្ចប់",
  "Protecting freshness and quality": "ការពារភាពស្រស់ និងគុណភាព",
  "The finished bird's nest products are carefully filled and sealed in hygienic, food-grade containers. Each package is prepared with attention to cleanliness, presentation, and product quality.":
    "ផលិតផលសំបុកត្រចៀកកាំដែលបានបញ្ចប់ ត្រូវបានចាក់បំពេញ និងបិទជិតដោយយកចិត្តទុកដាក់ក្នុងធុងអនាម័យប្រើប្រាស់បានសម្រាប់អាហារ។ កញ្ចប់នីមួយៗត្រូវបានរៀបចំដោយយកចិត្តទុកដាក់លើភាពស្អាត ការបង្ហាញ និងគុណភាពផលិតផល។",
  "Hygienically packaged products prepared with care.":
    "ផលិតផលវេចខ្ចប់ដោយអនាម័យ និងរៀបចំដោយយកចិត្តទុកដាក់។",
  "Premium bird's nest product packaging":
    "ការវេចខ្ចប់ផលិតផលសំបុកត្រចៀកកាំពិសេស",
  "A natural home for swiftlets": "ជម្រកធម្មជាតិសម្រាប់ត្រចៀកកាំ",
  "Swiftlets build their nests in carefully maintained bird houses. Responsible farming practices help provide a suitable environment for natural nest formation and sustainable harvesting.":
    "ត្រចៀកកាំបង្កើតសំបុកនៅក្នុងជម្រកបក្សីដែលថែរក្សាយ៉ាងល្អ។ ការអនុវត្តកសិកម្មប្រកបដោយទំនួលខុសត្រូវ ជួយផ្តល់បរិស្ថានសមស្របសម្រាប់ការបង្កើតសំបុកធម្មជាតិ និងការប្រមូលប្រកបដោយចីរភាព។",
  "Naturally formed bird's nests from carefully maintained farms.":
    "សំបុកត្រចៀកកាំដែលបង្កើតឡើងដោយធម្មជាតិពីកសិដ្ឋានដែលថែរក្សាយ៉ាងល្អ។",
  "Collecting mature natural nests": "ការប្រមូលសំបុកធម្មជាតិចាស់ទុំ",
  "Mature bird's nests are carefully collected from swiftlet houses by experienced farmers. Each nest is handled gently to preserve its original structure and natural strands before transportation.":
    "សំបុកចាស់ទុំត្រូវបានប្រមូលដោយយកចិត្តទុកដាក់ពីជម្រកត្រចៀកកាំដោយកសិករដែលមានបទពិសោធន៍។ សំបុកនីមួយៗត្រូវគ្រប់គ្រងដោយថ្នមៗ ដើម្បីរក្សារចនាសម្ព័ន្ធដើម និងសរសៃធម្មជាតិមុនពេលដឹកជញ្ជូន។",
  "Carefully collected nests handled with attention and precision.":
    "សំបុកដែលប្រមូលដោយយកចិត្តទុកដាក់ គ្រប់គ្រងដោយភាពជាក់លាក់។",
  "Freshly harvested raw bird's nests": "សំបុកត្រចៀកកាំឆៅដែលទើបប្រមូល",
  "Examining every nest individually": "ពិនិត្យសំបុកនីមួយៗជាលក្ខណៈបុគ្គល",
  "Collected nests are inspected for their natural shape, colour, size, and condition. This first quality assessment helps identify suitable nests for cleaning and further processing.":
    "សំបុកដែលប្រមូលបានត្រូវពិនិត្យលើរូបរាងធម្មជាតិ ពណ៌ ទំហំ និងសភាព។ ការវាយតម្លៃគុណភាពដំបូងនេះ ជួយកំណត់សំបុកសមស្របសម្រាប់ការសម្អាត និងកែច្នៃបន្ត។",
  "Every nest is checked before entering the cleaning process.":
    "សំបុកគ្រប់គ្នាត្រូវពិនិត្យមុនចូលដំណើរការសម្អាត។",
  "Raw bird's nests undergoing quality inspection":
    "សំបុកត្រចៀកកាំឆៅកំពុងឆ្លងកាត់ការពិនិត្យគុណភាព",
  "Quality Grading": "ការចាត់ថ្នាក់គុណភាព",
  "Selecting according to natural characteristics": "ជ្រើសរើសតាមលក្ខណៈធម្មជាតិ",
  "The inspected nests are sorted according to their shape, strand structure, size, and overall appearance. Each category is organized to maintain consistent quality throughout production.":
    "សំបុកដែលបានពិនិត្យរួច ត្រូវតម្រៀបតាមរូបរាង រចនាសម្ព័ន្ធសរសៃ ទំហំ និងរូបរាងទាំងមូល។ ប្រភេទនីមួយៗត្រូវរៀបចំឱ្យបានល្អ ដើម្បីរក្សាគុណភាពជាប់គ្នាពេញដំណើរការផលិត។",
  "Carefully graded nests for consistent product standards.":
    "សំបុកចាត់ថ្នាក់ដោយយកចិត្តទុកដាក់ សម្រាប់ស្តង់ដារផលិតផលជាប់គ្នា។",
  "Bird's nests selected and sorted by quality":
    "សំបុកត្រចៀកកាំជ្រើសរើស និងតម្រៀបតាមគុណភាព",
  "Removing feathers and impurities": "ដករោម និងភាពមិនបរិសុទ្ធ",
  "Each selected nest is carefully cleaned to remove feathers, dust, and unwanted materials. Skilled workers use precise techniques to preserve the natural strands and delicate structure of the nest.":
    "សំបុកដែលបានជ្រើសរើសនីមួយៗ ត្រូវសម្អាតដោយយកចិត្តទុកដាក់ ដើម្បីដករោម ធូលី និងវត្ថុមិនចង់បានចេញ។ កម្មករជំនាញប្រើបច្ចេកទេសជាក់លាក់ ដើម្បីរក្សាសរសៃធម្មជាតិ និងរចនាសម្ព័ន្ធផុយស្រួយរបស់សំបុក។",
  "Thorough cleaning while preserving natural nest quality.":
    "ការសម្អាតហ្មត់ចត់ ខណៈរក្សាគុណភាពធម្មជាតិរបស់សំបុក។",
  "Bird's nests undergoing careful cleaning":
    "សំបុកត្រចៀកកាំកំពុងសម្អាតដោយយកចិត្តទុកដាក់",
  "Shaping & Molding": "ការរៀបរូប និងផ្សិត",
  "Restoring the natural nest appearance": "ការស្តាររូបរាងធម្មជាតិរបស់សំបុក",
  "After cleaning and preparation, the nests are carefully arranged and shaped into their desired forms. Attention is given to maintaining a natural appearance and consistent product presentation.":
    "បន្ទាប់ពីសម្អាត និងរៀបចំ សំបុកត្រូវរៀបចំ និងបង្កើតរូបរាងតាមទម្រង់ដែលចង់បានដោយយកចិត្តទុកដាក់។ ការយកចិត្តទុកដាក់ត្រូវបានផ្តល់ដើម្បីរក្សារូបរាងធម្មជាតិ និងការបង្ហាញផលិតផលជាប់គ្នា។",
  "Carefully shaped nests with a natural appearance.":
    "សំបុករៀបរូបដោយយកចិត្តទុកដាក់ មានរូបរាងធម្មជាតិ។",
  "Cleaned bird's nests being shaped": "សំបុកត្រចៀកកាំស្អាតកំពុងរៀបរូប",
  "Controlled Drying": "ការសម្ងួតគ្រប់គ្រង",
  "Preserving natural quality and structure":
    "រក្សាគុណភាព និងរចនាសម្ព័ន្ធធម្មជាតិ",
  "The prepared nests are placed in a controlled drying environment. Temperature and humidity are monitored to reduce moisture to the required level while maintaining the natural appearance and structure.":
    "សំបុកដែលបានរៀបចំ ត្រូវដាក់ក្នុងបរិស្ថានសម្ងួតគ្រប់គ្រង។ សីតុណ្ហភាព និងសំណើមត្រូវបានតាមដាន ដើម្បីកាត់បន្ថយសំណើមឱ្យដល់កម្រិតដែលត្រូវការ ខណៈរក្សារូបរាង និងរចនាសម្ព័ន្ធធម្មជាតិ។",
  "Controlled drying to achieve the required moisture level.":
    "ការសម្ងួតគ្រប់គ្រង ដើម្បីសម្រេចបានកម្រិតសំណើមដែលត្រូវការ។",
  "Bird's nests undergoing the drying process":
    "សំបុកត្រចៀកកាំកំពុងឆ្លងកាត់ដំណើរការសម្ងួត",
  "Final Inspection & Packaging": "ការពិនិត្យចុងក្រោយ និងការវេចខ្ចប់",
  "Quality assured from start to finish": "ធានាគុណភាពចាប់ផ្តើមរហូតដល់បញ្ចប់",
  "After drying, each nest undergoes a final inspection to check its appearance, texture, and moisture level. Approved products are carefully packaged and stored in a clean, dry environment to protect their quality.":
    "បន្ទាប់ពីសម្ងួត សំបុកនីមួយៗឆ្លងកាត់ការពិនិត្យចុងក្រោយ ដើម្បីពិនិត្យរូបរាង វាយនភាព និងកម្រិតសំណើម។ ផលិតផលដែលបានអនុម័ត ត្រូវវេចខ្ចប់ដោយយកចិត្តទុកដាក់ និងរក្សាទុកក្នុងបរិស្ថានស្អាត និងស្ងួត ដើម្បីការពារគុណភាពរបស់វា។",
  "Final quality inspection and hygienic packaging.":
    "ការពិនិត្យគុណភាពចុងក្រោយ និងការវេចខ្ចប់អនាម័យ។",
  "Finished dried bird's nests ready for packaging":
    "សំបុកត្រចៀកកាំស្ងួតដែលបានបញ្ចប់ ត្រៀមវេចខ្ចប់",

  "Premium Edible Bird's Nest": "សំបុកត្រចៀកកាំបរិភោគដ៏ពិសេស",
  "QUEEN'S": "QUEEN'S",
  "White Bird Nest": "White Bird Nest",
  "Queen Bird Nest is committed to providing premium-quality bird’s nest products, with its bird’s nest house strategically located near the natural Tonle Sap, an ideal environment for swiftlets. Our operations are officially recognized by relevant government ministries, and we strictly follow established production standards to ensure product quality, safety, and authenticity.":
    "QUEEN Bird Nest ប្តេជ្ញាផ្តល់ផលិតផលសំបុកត្រចៀកកាំគុណភាពខ្ពស់ ដោយមានជម្រកបក្សីរបស់យើងដែលមានទីតាំងយុទ្ធសាស្ត្រនៅជិតបឹងទន្លេសាបធម្មជាតិ ជាបរិស្ថានល្អសម្រាប់ត្រចៀកកាំ។ ប្រតិបត្តិការរបស់យើងត្រូវបានទទួលស្គាល់ជាផ្លូវការដោយក្រសួងពាក់ព័ន្ធ ហើយយើងអនុវត្តតាមស្តង់ដារផលិតកម្មដែលបានកំណត់យ៉ាងតឹងរ៉ឹង ដើម្បីធានាគុណភាព សុវត្ថិភាព និងភាពពិតប្រាកដនៃផលិតផល។",
  "Premium edible bird's nest": "សំបុកត្រចៀកកាំបរិភោគដ៏ពិសេស",
  "STANDARD PRODUCTS": "ផលិតផលស្តង់ដាប្រភេទទឹក",
  "CHIA Flaver": "រសជាតិឈៀ",
  "Original Flaver": "រសជាតិដើម",
  "Ginseng Flaver": "រសជាតិយិនស៊ិន",
  "Pandan Flaver": "រសជាតិស្លឹកតេយ",
  "Zero Sugar Flaver": "រសជាតិគ្មានជាតិស្ករ",
  "Premium raw Flaver on dark plate": "សំបុកឆៅពិសេសលើចានខ្មៅ",
  "Cleaned Flaver on text1ile": "សំបុកស្អាតលើក្រណាត់",
  "White ceramic bowl ready to drink": "ចានសេរ៉ាមិចសដែលត្រៀមផឹកបាន",
  "Premium luxury gift box packaging": "ប្រអប់អំណោយពិសេសដ៏ប្រណិត",
  "OUR PRODUCTS": "ផលិតផលរបស់យើង",
  "Previous product": "ផលិតផលមុន",
  "Next product": "ផលិតផលបន្ទាប់",
  "Show product": "បង្ហាញផលិតផល",
  "Show certificate": "បង្ហាញវិញ្ញាបនបត្រ",
  "IN THIS GRADE": "ក្នុងថ្នាក់នេះ",
  "GRADE A": "ថ្នាក់ A",
  "Superior Long Strands": "សរសៃវែងដ៏ល្អឥតខ្ចោះ",
  "Hand-selected long strands with exceptional length, colour, and thickness. Our top tier, reserved for the finest nests with perfect integrity and a natural, rich aroma.":
    "សរសៃវែងដែលជ្រើសរើសដោយដៃ មានប្រវែង ពណ៌ និងកម្រាស់ដ៏អស្ចារ្យ។ ជាថ្នាក់ខ្ពស់បំផុតរបស់យើង សម្រាប់តែសំបុកល្អបំផុតដែលមានភាពរឹងមាំល្អឥតខ្ចោះ និងក្លិនធម្មជាតិដ៏ក្រអូប។",
  "Extra long strands": "សរសៃវែងជាងគេ",
  "Uniform golden colour": "ពណ៌មាសឯកសណ្ឋាន",
  "Highest nutrient density": "សារធាតុចិញ្ចឹមខ្ពស់បំផុត",
  "Extra Long Strand": "សរសៃវែងជាងគេ",
  "The longest strands in our range, hand-picked one nest at a time.":
    "សរសៃវែងបំផុតនៅក្នុងផលិតផលរបស់យើង រើសដោយដៃពីមួយសំបុកទៅមួយសំបុក។",
  "Grade A extra long strand bird's nest":
    "សំបុកត្រចៀកកាំថ្នាក់ A សរសៃវែងជាងគេ",
  "Whole Nest Selection": "ការជ្រើសរើសសំបុកទាំងមូល",
  "Complete unbroken nests graded for shape and strand density.":
    "សំបុកពេញលេញមិនខូច ចាត់ថ្នាក់តាមរូបរាង និងដង់ស៊ីតេសរសៃ។",
  "Grade A whole nest bird's nest": "សំបុកត្រចៀកកាំថ្នាក់ A ទាំងមូល",
  "Premium Cleaned": "សម្អាតពិសេស",
  "Meticulously cleaned, retaining the nest's natural richness.":
    "សម្អាតហ្មត់ចត់ រក្សាភាពសម្បូរធម្មជាតិរបស់សំបុក។",
  "Grade A premium cleaned bird's nest": "សំបុកត្រចៀកកាំថ្នាក់ A សម្អាតពិសេស",
  "AAA White": "AAA ស",
  "Pure white colour with smooth strands and exceptional texture.":
    "ពណ៌សបរិសុទ្ធ ជាមួយសរសៃរលោង និងវាយនភាពពិសេស។",
  "AAA Silver": "AAA ប្រាក់",
  "Rich silver tone with a balance of texture and aroma.":
    "ពណ៌ប្រាក់ដ៏សម្បូរបែប មានតុល្យភាពរវាងវាយនភាព និងក្លិន។",
  "GRADE B": "ថ្នាក់ B",
  "Classic Quality": "គុណភាពកម្រិត B",
  "Balanced quality with medium-length strands and a clean, consistent finish. An excellent everyday choice that keeps the full taste and nutrition of premium nests.":
    "គុណភាពមានតុល្យភាព ជាមួយសរសៃប្រវែងមធ្យម និងភាពស្អាតជាប់គ្នា។ ជាជម្រើសប្រចាំថ្ងៃដ៏ល្អ ដែលរក្សារសជាតិ និងសារធាតុចិញ្ចឹមពេញលេញរបស់សំបុកពិសេស។",
  "Medium strands": "សរសៃប្រវែងមធ្យម",
  "Clean finish": "ភាពស្អាតល្អ",
  "Consistent batches": "បាច់ជាប់គ្នា",
  "Classic Strand": "សរសៃកម្រិត B",
  "Balanced medium strands with a clean, consistent finish.":
    "សរសៃមធ្យមមានតុល្យភាព ជាមួយភាពស្អាតជាប់គ្នា។",
  "Grade B classic strand bird's nest": "សំបុកត្រចៀកកាំថ្នាក់ B សរសៃកម្រិត B",
  "Everyday Blend": "ការលាយប្រចាំថ្ងៃ",
  "An easy everyday nest that keeps the full taste and nutrition.":
    "សំបុកងាយៗសម្រាប់ប្រើប្រាស់ប្រចាំថ្ងៃ ដែលរក្សារសជាតិ និងសារធាតុចិញ្ចឹមពេញលេញ។",
  "Grade B everyday blend bird's nest": "សំបុកត្រចៀកកាំថ្នាក់ B លាយប្រចាំថ្ងៃ",
  "GRADE C": "ថ្នាក់ C",
  "Smart Value": "តម្លៃសមរម្យ",
  "Shorter strands and a soft natural texture at a friendly price. Every nest is still carefully cleaned and quality-checked for a genuine, safe experience.":
    "សរសៃខ្លីជាង និងវាយនភាពធម្មជាតិទន់ភ្លន់ ក្នុងតម្លៃសមរម្យ។ សំបុកគ្រប់គ្នានៅតែសម្អាត និងពិនិត្យគុណភាពដោយយកចិត្តទុកដាក់ ដើម្បីទទួលបានបទពិសោធន៍ពិតប្រាកដ និងមានសុវត្ថិភាព។",
  "Soft texture": "វាយនភាពទន់",
  "Ideal for cooking": "ល្អសម្រាប់ការចម្អិន",
  "Great everyday value": "តម្លៃល្អប្រចាំថ្ងៃ",
  "Soft Texture": "វាយនភាពទន់",
  "Shorter strands that soften beautifully in the pot.":
    "សរសៃខ្លីៗដែលទន់ភ្លន់យ៉ាងស្រស់ស្អាតនៅក្នុងឆ្នាំង។",
  "Grade C soft texture bird's nest": "សំបុកត្រចៀកកាំថ្នាក់ C វាយនភាពទន់",
  "Everyday Value": "តម្លៃប្រចាំថ្ងៃ",
  "A friendly price without compromising on cleaning standards.":
    "តម្លៃសមរម្យ ដោយមិនបន្ថយស្តង់ដារសម្អាត។",
  "Grade C everyday value bird's nest":
    "សំបុកត្រចៀកកាំថ្នាក់ C តម្លៃប្រចាំថ្ងៃ",
  "Cooking Blend": "លាយសម្រាប់ចម្អិន",
  "Ideal for cooking, with a gentle natural aroma.":
    "ល្អសម្រាប់ការចម្អិន ជាមួយក្លិនធម្មជាតិផ្អែមល្ហែម។",
  "Grade C cooking blend bird's nest":
    "សំបុកត្រចៀកកាំថ្នាក់ C លាយសម្រាប់ចម្អិន",

  "Our Certifications &": "វិញ្ញាបនបត្រ និង",
  "Quality Standards": "ស្តង់ដារគុណភាពរបស់យើង",
  "Previous certificate": "វិញ្ញាបនបត្រមុន",
  "Next certificate": "វិញ្ញាបនបត្របន្ទាប់",
  "100% Certified Cambodia Bird Nests":
    "សំបុកត្រចៀកកាំកម្ពុជា ១០០% មានវិញ្ញាបនបត្រ",
  "Every batch of our birds nests is carefully inspected and certified to ensure purity, safety, and the highest quality.":
    "រាល់បាច់សំបុកត្រចៀកកាំរបស់យើងត្រូវបានពិនិត្យ និងបញ្ជាក់ដោយយកចិត្តទុកដាក់ ដើម្បីធានាភាពបរិសុទ្ធ សុវត្ថិភាព និងគុណភាពខ្ពស់បំផុត។",
  "VIEW FULL SIZE": "មើលទំហំពេញ",
  "Close preview": "បិទការមើលជាមុន",
  "Food safety certificate": "វិញ្ញាបនបត្រសុវត្ថិភាពអាហារ",
  "GS1 CAMBODIA": "GS1 កម្ពុជា",
  "Certificate of Conformity (CoC) is an official document confirming that a product or service meets  technical specifications, safety standards, or legal regulations.":
    "វិញ្ញាបនបត្រនៃភាពអនុលោម (CoC) គឺជាឯកសារផ្លូវការដែលបញ្ជាក់ថាផលិតផល ឬសេវាកម្មមួយ ឆ្លងតាមលក្ខណៈបច្ចេកទេស ស្តង់ដារសុវត្ថិភាព ឬបទបញ្ញត្តិច្បាប់។",
  "Certificate of Conformity (CoC)": "វិញ្ញាបនបត្រនៃភាពអនុលោម (CoC)",
  "Hygiene certified facility certificate": "វិញ្ញាបនបត្រកន្លែងអនាម័យ",
  "License for the Use of the Product Registration Mark (ច.ប.ផ.) is issued by the Institute of Standards of Cambodia (ISC) under the Ministry of Industry, Science, Technology and Innovation (MISTI).":
    "អាជ្ញាប័ណ្ណប្រើប្រាស់សញ្ញាចុះបញ្ជីផលិតផល (ច.ប.ផ.) ត្រូវបានចេញដោយវិទ្យាស្ថានស្តង់ដារកម្ពុជា (ISC) ក្រោមក្រសួងឧស្សាហកម្ម វិទ្យាសាស្ត្រ បច្ចេកវិទ្យា និងនវានុវត្តន៍ (MISTI)។",
  "Institute of Standards of Cambodia": "វិទ្យាស្ថានស្តង់ដារកម្ពុជា",
  "AAA grade standard certificate": "វិញ្ញាបនបត្រស្តង់ដារថ្នាក់ AAA",
  "A Factory / Handicraft Operation Certificate (or Operating License) is official government approval confirming that a facility is properly registered, built to required standards, and legally allowed to manufacture or operate.":
    "វិញ្ញាបនបត្រប្រតិបត្តិការរោងចក្រ/សិប្បកម្ម (ឬអាជ្ញាប័ណ្ណប្រតិបត្តិការ) គឺជាការអនុម័តផ្លូវការពីរដ្ឋាភិបាល ដែលបញ្ជាក់ថាកន្លែងមួយបានចុះបញ្ជីត្រឹមត្រូវ សាងសង់តាមស្តង់ដារដែលត្រូវការ និងមានសិទ្ធិផ្លូវច្បាប់ក្នុងការផលិត ឬប្រតិបត្តិការ។",
  "Factory / Handicraft Operation Certificate":
    "វិញ្ញាបនបត្រប្រតិបត្តិការរោងចក្រ/សិប្បកម្ម",
  "Responsible and ethical sourcing certificate":
    "វិញ្ញាបនបត្រទិញយកប្រកបដោយទំនួលខុសត្រូវ និងក្រមសីលធម៌",
  "Our bird's nest products is a member of GS1 CAMBODIA and has been allocated the company prefix.":
    "ផលិតផលសំបុកត្រចៀកកាំរបស់យើងជាសមាជិករបស់ GS1 CAMBODIA ហើយបានទទួលលេខកូដក្រុមហ៊ុនផ្ទាល់ខ្លួន។",

  "Bird's nest soup": "ស៊ុបសំបុកត្រចៀកកាំ",
  Premium: "ពិសេស",
  "At QUEEN, we believe the finest bird's nest comes from nature and careful hands. Each nest is ethically harvested from pristine caves, meticulously cleaned and quality-checked to retain its natural nutrients.":
    "នៅ QUEEN យើងជឿថាសំបុកត្រចៀកកាំល្អបំផុតមកពីធម្មជាតិ និងដៃដែលថែរក្សាយ៉ាងល្អ។ សំបុកនីមួយៗត្រូវប្រមូលដោយក្រមសីលធម៌ពីរូងភ្នំដ៏បរិសុទ្ធ សម្អាតហ្មត់ចត់ និងពិនិត្យគុណភាព ដើម្បីរក្សាសារធាតុចិញ្ចឹមធម្មជាតិ។",
  "Per cup": "ក្នុងមួយពែង",
  "OUR PROCESS": "ដំណើរការរបស់យើង",
  "From Farm to Cup": "ពីកសិដ្ឋានទៅពែង",
  "From Farm to Drying": "ពីកសិដ្ឋានទៅការសម្ងួត",
  "Crafted for": "រៀបចំសម្រាប់",
  " a Gift": " អំណោយ",
  "Ready-to-Enjoy Nest": "Luxury Bird’s Nest Gift",
  "Thoughtfully prepared products designed to make enjoying premium bird's nest simple and convenient.":
    "ផលិតផលរៀបចំដោយគិតគូរយ៉ាងល្អ ដើម្បីធ្វើឱ្យការរីករាយជាមួយសំបុកត្រចៀកកាំពិសេសកាន់តែងាយស្រួល និងពេលវេលាដ៏មានន័យ។",
  "Gift Collection": "ការវិចខ្ចប់ជាអំណោយ",
  "Beautifully presented QUEEN products created for gifting, celebrations, and meaningful moments.":
    "ផលិតផល QUEEN ដែលបង្ហាញយ៉ាងស្រស់ស្អាត ដែលបង្កើតឡើងសម្រាប់ការផ្តល់អំណោយ ពិធីអបអរសាទរ និងពេលវេលាដ៏មានន័យ។",
  Email: "អ៊ីមែល",
  "Reply within 1 business day": "ឆ្លើយតបក្នុងរយៈពេល ១ ថ្ងៃធ្វើការ",
  Phone: "ទូរស័ព្ទ",
  "Mon-Sun, 9am - 6pm (GMT+7)": "ច័ន្ទ-អាទិត្យ ម៉ោង ៩ព្រឹក - ៦ល្ងាច (GMT+7)",
  Location: "ទីតាំង",
  "Showroom by appointment": "បន្ទប់តាំងបង្ហាញតាមការណាត់",
  "QUEEN Showroom Location": "ទីតាំងបន្ទប់តាំងបង្ហាញ QUEEN",
  "Open QUEEN location in Google Maps": "បើកទីតាំង QUEEN នៅ Google Maps",
  "Open in Google Maps ↗": "បើកនៅ Google Maps ↗",
  "GET IN TOUCH": "ទំនាក់ទំនងមកយើង",
  "From a Simple Idea": "ពីគំនិតដ៏សាមញ្ញ",
  "to QUEEN": "ទៅកាន់ QUEEN",
  "How a family sourcing concern became one of Cambodia's most trusted names in edible bird's nest.":
    "របៀបដែលអាជីវកម្មគ្រួសារដ៏តូចមួយ បានក្លាយជាឈ្មោះដែលគួរទុកចិត្តបំផុតរបស់កម្ពុជា ផ្នែកសំបុកត្រចៀកកាំបរិភោគ។",
  Origins: "ប្រភពដើម",
  "A Simple Beginning": "ការចាប់ផ្តើមដ៏សាមញ្ញ",
  "QUEEN started with a small family concern and one conviction — that a bird's nest should be handled with the same care as the harvest itself. What began as sourcing nests for a handful of local families grew, over time, into a business built on repeat customers and word of mouth.":
    "QUEEN ចាប់ផ្តើមពីអាជីវកម្មគ្រួសារតូចមួយ និងជំនឿជាក់មួយ — ថាសំបុកត្រចៀកកាំគួរត្រូវបានគ្រប់គ្រងដោយការយកចិត្តទុកដាក់ដូចដំណើរការប្រមូលវាដែរ។ អ្វីដែលចាប់ផ្តើមពីការរកសំបុកឱ្យគ្រួសារក្នុងតំបន់មួយចំនួន បានរីកចម្រើនជាលំដាប់ ទៅជាអាជីវកម្មដែលប្រឈមមុខដោយអតិថិជនត្រឡប់មកវិញ និងការផ្សព្វផ្សាយពីមាត់មួយទៅមាត់មួយ។",
  Sourcing: "ការទិញយក",
  "Building Trusted Supply": "ការបង្កើតប្រភពផ្គត់ផ្គង់គួរទុកចិត្ត",
  "Rather than chase volume, we built long-term relationships with a small circle of swiftlet farmers. Today every nest we buy comes from farms we know by name and audit in person, which is how we protect both the birds and the purity of the raw material.":
    "ជំនួសឱ្យការប្រញាប់ប្រញាល់រកបរិមាណ យើងបានបង្កើតទំនាក់ទំនងរយៈពេលវែងជាមួយកសិករចិញ្ចឹមត្រចៀកកាំមួយក្រុមតូច។ សព្វថ្ងៃ សំបុកគ្រប់គ្នាដែលយើងទិញ មកពីកសិដ្ឋានដែលយើងស្គាល់ឈ្មោះ និងចុះពិនិត្យដោយផ្ទាល់ ដែលជាវិធីដែលយើងការពារទាំងបក្សី និងភាពបរិសុទ្ធនៃវត្ថុធាតុដើម។",
  Facility: "រោងចក្រ",
  "Our Own Processing House": "រោងចក្រកែច្នៃផ្ទាល់ខ្លួនរបស់យើង",
  "We moved from third-party processing to our own controlled facility so that cleaning, grading and packaging all happened under one roof. This let us document every step and hold ourselves to a single, consistent standard.":
    "យើងបានផ្លាស់ពីការកែច្នៃដោយភាគីទីបី ទៅកាន់រោងចក្រគ្រប់គ្រងផ្ទាល់ខ្លួន ដើម្បីឱ្យការសម្អាត ការចាត់ថ្នាក់ និងការវេចខ្ចប់ទាំងអស់ធ្វើឡើងក្រោមដំបូលតែមួយ។ វាជួយឱ្យយើងកត់ត្រារាល់ជំហាន និងរក្សាយើងឱ្យនៅក្រោមស្តង់ដារតែមួយជាប់គ្នា។",
  Product: "ផលិតផល",
  "From Raw Nest to Table": "ពីសំបុកឆៅទៅកាន់តុ",
  "Our range now covers the full experience — original, chia, ginseng, pandan and zero sugar — so customers can choose a nest that fits their routine, whether they cook it from scratch or want it ready to enjoy.":
    "ផលិតផលរបស់យើងឥឡូវគ្របដណ្តប់លើបទពិសោធន៍ពេញលេញ — រសជាតិដើម ឈៀ យិនស៊ិន ស្លឹកតេយ និងគ្មានជាតិស្ករ — ដើម្បីឱ្យអតិថិជនអាចជ្រើសរើសសំបុកដែលសមនឹងទម្លាប់របស់ខ្លួន មិនថាចម្អិនដោយខ្លួនឯង ឬចង់បានភេសជ្ជៈត្រៀមផឹកបាន។",
  Today: "សព្វថ្ងៃ",
  "A Cambodian Brand, Growing": "ម៉ាកកម្ពុជាកំពុងរីកចម្រើន",
  "From Phnom Penh we now serve families and gift-givers across the region, with a showroom and a team that answers directly. The scale has changed; the standard has not.":
    "ពីភ្នំពេញ យើងបម្រើគ្រួសារ និងអ្នកផ្តល់អំណោយទូទាំងតំបន់ ដោយមានបន្ទប់តាំងបង្ហាញ និងក្រុមការងារដែលឆ្លើយតបដោយផ្ទាល់។ ទំហំបានប្រែប្រួល តែស្តង់ដារនៅតែដដែល។",
};

const cnTranslations: Record<string, string> = {
  Home: "首页",
  Products: "产品",
  "Our Process": "我们的工艺",
  "About Us": "关于我们",
  Contact: "联系我们",
  Language: "语言",
  English: "English",
  ខ្មែរ: "ខ្មែរ",
  中文: "中文",
  "Select language": "选择语言",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",

  "ISO VERIFIED": "ISO 认证",
  "Every batch is produced under an audited ISO management system, from farm collection through to cleaning, grading and packing.":
    "每一批产品均在经审核的 ISO 管理体系下生产，从农场采集到清洗、分级和包装全程受控。",
  "QUICK LINKS": "快速链接",
  "The Process": "工艺流程",
  "SOCIAL MEDIA": "社交媒体",
  "CONTACT US": "联系我们",
  "View ISO certification": "查看 ISO 认证",
  "ISO certification": "ISO 认证",
  "© 2026 QUEEN. All Rights Reserved.": "© 2026 QUEEN。保留所有权利。",

  "Production Process": "生产流程",
  "Carefully selected, hygienically processed, and packed with care — from our habitats to your table.":
    "精心甄选、卫生加工、细心包装——从我们的燕屋到您的餐桌。",
  "OUR PRODUCTION PROCESS": "我们的生产流程",
  "Every batch goes through five carefully managed steps.":
    "每一批产品都经过五个精心管理的步骤。",
  "Our nests are handled with precision at every stage, cleaned by hand, and checked for quality before they are packed for export.":
    "我们的燕窝在每个阶段都经过精确处理，手工清洗，并在出口包装前进行质量检查。",
  "Ethical Sourcing": "道德采购",
  "From Queen's finest habitats": "来自 QUEEN 最优质的燕屋",
  "We partner with responsible swiftlet farmers who maintain natural, humane bird house environments. Our nests are sourced from certified farms in Southeast Asia where swiftlets nest freely, and no birds are harmed in the process.":
    "我们与负责任的金丝燕养殖户合作，他们维护自然、人道的燕屋环境。我们的燕窝来自东南亚经过认证的农场，金丝燕可自由筑巢，过程中不会伤害任何鸟类。",
  "Carefully selected natural bird's nests — sustainably and ethically sourced.":
    "精心甄选的天然燕窝——可持续且符合道德的采购。",
  "Bird house in a natural field environment": "自然田野环境中的燕屋",
  "Careful Selection": "精心挑选",
  "Only the finest pass our eyes": "只有最优质的才能通过我们的检验",
  "Each nest is individually inspected by our skilled team. We assess strand length, colour, shape, and overall integrity. Only nests that meet our premium grade standards are accepted into our processing line.":
    "每一盏燕窝都由我们熟练的团队逐一检查。我们评估燕丝长度、颜色、形状和整体完整性。只有符合我们优质等级标准的燕窝才能进入加工流程。",
  "Visual inspection ensures authenticity and natural premium quality.":
    "目视检查确保真实性和天然优质品质。",
  "Close-up of a premium raw bird's nest": "优质原盏燕窝特写",
  "Quality Processing": "品质加工",
  "Controlled and hygienic": "受控且卫生",
  "After cleaning, nests are processed under strict hygiene protocols in our controlled environment. Temperature, humidity, and handling are carefully monitored to maintain purity and preserve natural nutrients throughout.":
    "清洗后，燕窝在我们受控环境中按照严格的卫生规程进行加工。温度、湿度和操作过程都受到仔细监控，以保持纯净并保留天然营养。",
  "Prepared under rigorous hygiene and processing standards.":
    "在严格的卫生和加工标准下制备。",
  "Clean food processing facility": "洁净的食品加工设施",
  Preparation: "准备",
  "Every piece, verified": "每一件都经过验证",
  "Before packaging, each nest undergoes a final quality review. Our team checks for consistency, cleanliness, and grade classification. Only products that pass every checkpoint are approved for the next stage.":
    "包装前，每一盏燕窝都要经过最终质量审核。我们的团队检查一致性、清洁度和等级分类。只有通过每个检查点的产品才会进入下一阶段。",
  "No nest leaves our facility without passing a thorough final review.":
    "没有任何燕窝未经彻底的最终审核就离开我们的工厂。",
  "Premium product inspection": "优质产品检验",
  "Premium Packaging": "精品包装",
  "Worthy of what's inside": "与内在品质相称",
  "Each product is carefully packed in our premium packaging, designed to maintain freshness and present the product beautifully. Premium packaging is portioned at 80ml per cup, while our standard products are portioned at 150ml per cup.":
    "每件产品都精心装入我们的精品包装中，旨在保持新鲜并美观呈现。精品包装每杯80毫升，标准产品每杯150毫升。",
  "Premium: 80ml per cup. Standard: 150ml per cup.":
    "精品装：每杯80毫升。标准装：每杯150毫升。",
  "Elegant premium product packaging": "优雅的精品产品包装",
  "Discover the Pure Essence of Nature with Our Premium Bird Nests":
    "探索我们优质燕窝的自然纯粹精华",
  "Experience unmatched quality, safety, and care with every order.":
    "每一次订购都能体验无与伦比的品质、安全和用心。",
  "SHOP NOW": "立即购买",

  "Farm to Cup": "从燕屋到杯中",
  "Farm to Drying": "从燕屋到干制",
  "From ethical sourcing to premium packaging — the path behind every cup.":
    "从道德采购到精品包装——每一杯背后的旅程。",
  "Checking, selecting, and drying — the path that preserves natural purity.":
    "检查、挑选和干燥——保留天然纯净的旅程。",
  "OUR PROCESS PATH": "我们的工艺路径",
  "Bird Nest Farming": "燕窝养殖",
  "Raising swiftlets in a natural environment": "在自然环境中养殖金丝燕",
  "Swiftlets naturally build their nests in carefully maintained bird houses. We work with responsible farmers who provide suitable environments for swiftlets to nest safely and naturally.":
    "金丝燕在精心维护的燕屋中自然筑巢。我们与负责任的养殖户合作，为金丝燕提供安全、自然筑巢的适宜环境。",
  "Naturally formed bird's nests, responsibly and carefully sourced.":
    "自然形成的燕窝，负责任且精心采购。",
  "Swiftlet bird house in a natural environment": "自然环境中的金丝燕燕屋",
  "Nest Harvesting": "燕窝采摘",
  "Carefully collecting mature bird's nests": "精心采集成熟燕窝",
  "Mature bird's nests are carefully collected by experienced farmers using responsible harvesting practices. Each nest is handled with care to preserve its natural shape and structure.":
    "经验丰富的养殖户采用负责任的采摘方式精心采集成熟燕窝。每一盏燕窝都被小心处理，以保持其自然形状和结构。",
  "Carefully harvested nests with attention to natural quality.":
    "精心采摘的燕窝，注重天然品质。",
  "Freshly harvested natural bird's nests": "新鲜采摘的天然燕窝",
  "Initial Inspection": "初步检验",
  "Checking quality, size, and condition": "检查质量、尺寸和状态",
  "Every harvested nest undergoes an initial inspection. Our team examines its natural appearance, colour, structure, and overall condition before selecting suitable nests for further processing.":
    "每一盏采摘的燕窝都要经过初步检验。我们的团队检查其自然外观、颜色、结构和整体状况，然后挑选合适的燕窝进行进一步加工。",
  "Careful inspection to select nests that meet our quality standards.":
    "仔细检验，挑选符合我们质量标准的燕窝。",
  "Bird's nests undergoing initial quality inspection":
    "正在进行初步质量检验的燕窝",
  "Cleaning & Feather Removal": "清洗与挑毛",
  "Removing impurities with precision": "精准去除杂质",
  "Skilled workers carefully remove feathers, dust, and other unwanted impurities using specialized tools. Each nest is cleaned individually while preserving its delicate natural strands.":
    "熟练工人使用专用工具仔细去除羽毛、灰尘和其他杂质。每一盏燕窝都单独清洗，同时保留其细腻的天然燕丝。",
  "Meticulous cleaning to maintain purity and natural structure.":
    "细致清洗，保持纯净和天然结构。",
  "Workers carefully cleaning bird's nests": "工人正在仔细清洗燕窝",
  "Soaking & Preparation": "浸泡与准备",
  "Preparing nests for cooking": "准备燕窝进行炖煮",
  "After cleaning, the bird's nests are soaked under controlled conditions to soften their natural strands. They are then carefully prepared according to the requirements of the final product.":
    "清洗后，燕窝在受控条件下浸泡，使天然燕丝软化。然后根据最终产品的要求进行精心准备。",
  "Carefully prepared nests for a delicate texture.":
    "精心准备的燕窝，呈现细腻口感。",
  "Cleaned bird's nests prepared for cooking": "准备炖煮的清洗燕窝",
  "Cooking & Sterilization": "炖煮与杀菌",
  "Carefully prepared under controlled conditions": "在受控条件下精心制备",
  "Prepared bird's nests undergo controlled cooking and appropriate heat treatment. Hygienic processing procedures are followed to achieve the desired texture and meet food safety requirements.":
    "准备好的燕窝经过受控炖煮和适当的热处理。遵循卫生加工程序，以达到理想口感并满足食品安全要求。",
  "Controlled cooking and hygienic processing for product quality.":
    "受控炖煮和卫生加工，确保产品品质。",
  "Bird's nest cooking and processing": "燕窝炖煮与加工",
  Packaging: "包装",
  "Protecting freshness and quality": "保护新鲜度和品质",
  "The finished bird's nest products are carefully filled and sealed in hygienic, food-grade containers. Each package is prepared with attention to cleanliness, presentation, and product quality.":
    "成品燕窝被小心灌装并密封在卫生的食品级容器中。每个包装都注重清洁、呈现和产品质量。",
  "Hygienically packaged products prepared with care.":
    "卫生包装的产品，用心制备。",
  "Premium bird's nest product packaging": "优质燕窝产品包装",
  "A natural home for swiftlets": "金丝燕的天然家园",
  "Swiftlets build their nests in carefully maintained bird houses. Responsible farming practices help provide a suitable environment for natural nest formation and sustainable harvesting.":
    "金丝燕在精心维护的燕屋中筑巢。负责任的养殖方式为自然筑巢和可持续采摘提供了适宜环境。",
  "Naturally formed bird's nests from carefully maintained farms.":
    "来自精心维护农场的自然形成燕窝。",
  "Collecting mature natural nests": "采集成熟的天然燕窝",
  "Mature bird's nests are carefully collected from swiftlet houses by experienced farmers. Each nest is handled gently to preserve its original structure and natural strands before transportation.":
    "经验丰富的养殖户从燕屋中精心采集成熟燕窝。每一盏燕窝都被轻柔处理，以在运输前保持其原始结构和天然燕丝。",
  "Carefully collected nests handled with attention and precision.":
    "精心采集的燕窝，细致精准地处理。",
  "Freshly harvested raw bird's nests": "新鲜采摘的原盏燕窝",
  "Examining every nest individually": "逐一检查每一盏燕窝",
  "Collected nests are inspected for their natural shape, colour, size, and condition. This first quality assessment helps identify suitable nests for cleaning and further processing.":
    "对采集的燕窝进行自然形状、颜色、大小和状态检查。首次质量评估有助于识别适合清洗和进一步加工的燕窝。",
  "Every nest is checked before entering the cleaning process.":
    "每一盏燕窝在进入清洗流程前都经过检查。",
  "Raw bird's nests undergoing quality inspection":
    "正在接受质量检验的原盏燕窝",
  "Quality Grading": "品质分级",
  "Selecting according to natural characteristics": "根据天然特征进行挑选",
  "The inspected nests are sorted according to their shape, strand structure, size, and overall appearance. Each category is organized to maintain consistent quality throughout production.":
    "检查后的燕窝按形状、燕丝结构、大小和整体外观进行分类。每个类别都经过整理，以在整个生产过程中保持一致的质量。",
  "Carefully graded nests for consistent product standards.":
    "精心分级的燕窝，确保一致的产品标准。",
  "Bird's nests selected and sorted by quality": "按质量挑选和分类的燕窝",
  "Removing feathers and impurities": "去除羽毛和杂质",
  "Each selected nest is carefully cleaned to remove feathers, dust, and unwanted materials. Skilled workers use precise techniques to preserve the natural strands and delicate structure of the nest.":
    "每一盏挑选出的燕窝都经过仔细清洗，去除羽毛、灰尘和杂质。熟练工人使用精确技术，保留燕窝的天然燕丝和细腻结构。",
  "Thorough cleaning while preserving natural nest quality.":
    "彻底清洗，同时保留燕窝的天然品质。",
  "Bird's nests undergoing careful cleaning": "正在仔细清洗的燕窝",
  "Shaping & Molding": "定型与塑形",
  "Restoring the natural nest appearance": "恢复燕窝的自然外观",
  "After cleaning and preparation, the nests are carefully arranged and shaped into their desired forms. Attention is given to maintaining a natural appearance and consistent product presentation.":
    "清洗和准备后，燕窝被仔细整理并塑造成所需形状。注重保持自然外观和一致的产品呈现。",
  "Carefully shaped nests with a natural appearance.":
    "精心塑形的燕窝，呈现自然外观。",
  "Cleaned bird's nests being shaped": "正在塑形的清洗燕窝",
  "Controlled Drying": "受控干燥",
  "Preserving natural quality and structure": "保留天然品质和结构",
  "The prepared nests are placed in a controlled drying environment. Temperature and humidity are monitored to reduce moisture to the required level while maintaining the natural appearance and structure.":
    "准备好的燕窝被放置在受控干燥环境中。监控温度和湿度，将水分降至所需水平，同时保持自然外观和结构。",
  "Controlled drying to achieve the required moisture level.":
    "受控干燥，达到所需水分水平。",
  "Bird's nests undergoing the drying process": "正在干燥过程中的燕窝",
  "Final Inspection & Packaging": "最终检验与包装",
  "Quality assured from start to finish": "从始至终保证品质",
  "After drying, each nest undergoes a final inspection to check its appearance, texture, and moisture level. Approved products are carefully packaged and stored in a clean, dry environment to protect their quality.":
    "干燥后，每一盏燕窝都要经过最终检验，检查其外观、质地和水分水平。合格产品被精心包装并储存在清洁干燥的环境中以保护其品质。",
  "Final quality inspection and hygienic packaging.":
    "最终质量检验和卫生包装。",
  "Finished dried bird's nests ready for packaging": "准备包装的成品干燕窝",

  "Premium Edible Bird's Nest": "优质食用燕窝",
  "QUEEN'S": "QUEEN'S",
  "White Bird Nest": "White Bird Nest",
  "Queen Bird Nest is committed to providing premium-quality bird’s nest products, with its bird’s nest house strategically located near the natural Tonle Sap, an ideal environment for swiftlets. Our operations are officially recognized by relevant government ministries, and we strictly follow established production standards to ensure product quality, safety, and authenticity.":
    "QUEEN Bird Nest 致力于提供优质燕窝产品，我们的燕屋战略性地位于天然洞里萨湖附近，是金丝燕的理想环境。我们的运营获得相关政府部门的正式认可，并严格遵循既定生产标准，确保产品质量、安全和真实性。",
  "Premium edible bird's nest": "优质食用燕窝",
  "STANDARD PRODUCTS": "标准产品",
  "CHIA Flaver": "奇亚籽口味",
  "Original Flaver": "原味",
  "Ginseng Flaver": "人参口味",
  "Pandan Flaver": "斑兰口味",
  "Zero Sugar Flaver": "无糖口味",
  "Premium raw Flaver on dark plate": "深色盘子上的优质原盏燕窝",
  "Cleaned Flaver on text1ile": "布面上的清洗燕窝",
  "White ceramic bowl ready to drink": "准备饮用的白色陶瓷碗",
  "Premium luxury gift box packaging": "高端奢华礼盒包装",
  "OUR PRODUCTS": "我们的产品",
  "Previous product": "上一个产品",
  "Next product": "下一个产品",
  "Show product": "显示产品",
  "Show certificate": "显示证书",
  "IN THIS GRADE": "本等级产品",
  "GRADE A": "A 级",
  "Superior Long Strands": "顶级长燕丝",
  "Hand-selected long strands with exceptional length, colour, and thickness. Our top tier, reserved for the finest nests with perfect integrity and a natural, rich aroma.":
    "手工挑选的长燕丝，具有出色的长度、颜色和厚度。我们的顶级产品，仅保留给完整度完美、天然香气浓郁的最优质燕窝。",
  "Extra long strands": "超长燕丝",
  "Uniform golden colour": "均匀金黄色",
  "Highest nutrient density": "最高营养密度",
  "Extra Long Strand": "超长燕丝",
  "The longest strands in our range, hand-picked one nest at a time.":
    "我们产品系列中最长的燕丝，逐盏手工挑选。",
  "Grade A extra long strand bird's nest": "A 级超长燕丝燕窝",
  "Whole Nest Selection": "整盏精选",
  "Complete unbroken nests graded for shape and strand density.":
    "完整无损的燕窝，按形状和燕丝密度分级。",
  "Grade A whole nest bird's nest": "A 级整盏燕窝",
  "Premium Cleaned": "精品净燕",
  "Meticulously cleaned, retaining the nest's natural richness.":
    "精心清洗，保留燕窝的天然丰润。",
  "Grade A premium cleaned bird's nest": "A 级精品净燕",
  "AAA White": "AAA 白燕",
  "Pure white colour with smooth strands and exceptional texture.":
    "纯白色泽，燕丝顺滑，口感出众。",
  "AAA Silver": "AAA 银燕",
  "Rich silver tone with a balance of texture and aroma.":
    "浓郁银色调，口感与香气兼具。",
  "GRADE B": "B 级",
  "Classic Quality": "经典品质",
  "Balanced quality with medium-length strands and a clean, consistent finish. An excellent everyday choice that keeps the full taste and nutrition of premium nests.":
    "品质均衡，中等长度燕丝，洁净一致。是出色的日常选择，保留优质燕窝的完整口感和营养。",
  "Medium strands": "中等燕丝",
  "Clean finish": "洁净成品",
  "Consistent batches": "批次一致",
  "Classic Strand": "经典燕丝",
  "Balanced medium strands with a clean, consistent finish.":
    "均衡的中等燕丝，洁净一致的成品。",
  "Grade B classic strand bird's nest": "B 级经典燕丝燕窝",
  "Everyday Blend": "日常优选",
  "An easy everyday nest that keeps the full taste and nutrition.":
    "轻松日常的燕窝选择，保留完整口感和营养。",
  "Grade B everyday blend bird's nest": "B 级日常优选燕窝",
  "GRADE C": "C 级",
  "Smart Value": "超值之选",
  "Shorter strands and a soft natural texture at a friendly price. Every nest is still carefully cleaned and quality-checked for a genuine, safe experience.":
    "较短燕丝和柔软的天然口感，价格亲民。每一盏燕窝仍然经过仔细清洗和质量检查，确保真实、安全的体验。",
  "Soft texture": "柔软口感",
  "Ideal for cooking": "适合炖煮",
  "Great everyday value": "日常超值",
  "Soft Texture": "柔软口感",
  "Shorter strands that soften beautifully in the pot.":
    "较短的燕丝，在锅中炖煮后柔软细腻。",
  "Grade C soft texture bird's nest": "C 级柔软口感燕窝",
  "Everyday Value": "日常超值",
  "A friendly price without compromising on cleaning standards.":
    "价格亲民，不降低清洗标准。",
  "Grade C everyday value bird's nest": "C 级日常超值燕窝",
  "Cooking Blend": "炖煮优选",
  "Ideal for cooking, with a gentle natural aroma.":
    "适合炖煮，带有淡雅的天然香气。",
  "Grade C cooking blend bird's nest": "C 级炖煮优选燕窝",

  "Our Certifications &": "我们的认证与",
  "Quality Standards": "质量标准",
  "Previous certificate": "上一个证书",
  "Next certificate": "下一个证书",
  "100% Certified Cambodia Bird Nests": "100% 认证柬埔寨燕窝",
  "Every batch of our birds nests is carefully inspected and certified to ensure purity, safety, and the highest quality.":
    "我们每一批燕窝都经过仔细检验和认证，确保纯净、安全和最高品质。",
  "VIEW FULL SIZE": "查看原图",
  "Close preview": "关闭预览",
  "Food safety certificate": "食品安全证书",
  "GS1 CAMBODIA": "GS1 柬埔寨",
  "Certificate of Conformity (CoC) is an official document confirming that a product or service meets  technical specifications, safety standards, or legal regulations.":
    "合格证书（CoC）是一份官方文件，确认产品或服务符合技术规格、安全标准或法律法规。",
  "Certificate of Conformity (CoC)": "合格证书（CoC）",
  "Hygiene certified facility certificate": "卫生认证设施证书",
  "License for the Use of the Product Registration Mark (ច.ប.ផ.) is issued by the Institute of Standards of Cambodia (ISC) under the Ministry of Industry, Science, Technology and Innovation (MISTI).":
    "产品注册标志使用许可证（ច.ប.ផ.）由柬埔寨工业、科学、技术与创新部（MISTI）下属的柬埔寨标准研究院（ISC）颁发。",
  "Institute of Standards of Cambodia": "柬埔寨标准研究院",
  "AAA grade standard certificate": "AAA 级标准证书",
  "A Factory / Handicraft Operation Certificate (or Operating License) is official government approval confirming that a facility is properly registered, built to required standards, and legally allowed to manufacture or operate.":
    "工厂/手工业经营证书（或经营许可证）是政府的正式批准，确认设施已正确注册、按要求标准建造，并合法获准生产或经营。",
  "Factory / Handicraft Operation Certificate": "工厂/手工业经营证书",
  "Responsible and ethical sourcing certificate": "负责任和道德采购证书",
  "Our bird's nest products is a member of GS1 CAMBODIA and has been allocated the company prefix.":
    "我们的燕窝产品是 GS1 CAMBODIA 的成员，并已获得公司前缀。",

  "Bird's nest soup": "燕窝羹",
  Premium: "精品",
  "At QUEEN, we believe the finest bird's nest comes from nature and careful hands. Each nest is ethically harvested from pristine caves, meticulously cleaned and quality-checked to retain its natural nutrients.":
    "在 QUEEN，我们相信最优质的燕窝来自大自然和用心的双手。每一盏燕窝都从原始洞穴中以道德方式采摘，经过细致清洗和质量检查，以保留其天然营养。",
  "Per cup": "每杯",
  "OUR PROCESS": "我们的工艺",
  "From Farm to Cup": "从燕屋到杯中",
  "From Farm to Drying": "从燕屋到干制",
  "Crafted for": "精心打造",
  " a Gift": " 礼赠",
  "Ready-to-Enjoy Nest": "即食燕窝礼盒",
  "Thoughtfully prepared products designed to make enjoying premium bird's nest simple and convenient.":
    "精心准备的产品，让享用优质燕窝变得简单便捷。",
  "Gift Collection": "礼品系列",
  "Beautifully presented QUEEN products created for gifting, celebrations, and meaningful moments.":
    "精美呈现的 QUEEN 产品，专为送礼、庆祝和珍贵时刻而打造。",
  Email: "邮箱",
  "Reply within 1 business day": "1 个工作日内回复",
  Phone: "电话",
  "Mon-Sun, 9am - 6pm (GMT+7)": "周一至周日，上午9点 - 下午6点（GMT+7）",
  Location: "地址",
  "Showroom by appointment": "展厅预约参观",
  "QUEEN Showroom Location": "QUEEN 展厅位置",
  "Open QUEEN location in Google Maps": "在 Google Maps 中打开 QUEEN 位置",
  "Open in Google Maps ↗": "在 Google Maps 中打开 ↗",
  "GET IN TOUCH": "联系我们",
  "From a Simple Idea": "从一个简单的想法",
  "to QUEEN": "到 QUEEN",
  "How a family sourcing concern became one of Cambodia's most trusted names in edible bird's nest.":
    "一个家庭采购事业如何成为柬埔寨最受信赖的食用燕窝品牌之一。",
  Origins: "起源",
  "A Simple Beginning": "简单的开始",
  "QUEEN started with a small family concern and one conviction — that a bird's nest should be handled with the same care as the harvest itself. What began as sourcing nests for a handful of local families grew, over time, into a business built on repeat customers and word of mouth.":
    "QUEEN 始于一个小家庭事业和一个信念——燕窝应当像采摘时一样被用心对待。最初只是为少数当地家庭采购燕窝，随着时间推移，发展成为一个建立在回头客和口碑之上的企业。",
  Sourcing: "采购",
  "Building Trusted Supply": "建立可信供应",
  "Rather than chase volume, we built long-term relationships with a small circle of swiftlet farmers. Today every nest we buy comes from farms we know by name and audit in person, which is how we protect both the birds and the purity of the raw material.":
    "我们没有追求数量，而是与一小群金丝燕养殖户建立了长期关系。如今我们购买的每一盏燕窝都来自我们熟知并亲自审核的农场，这就是我们保护鸟类和原料纯净的方式。",
  Facility: "工厂",
  "Our Own Processing House": "我们自己的加工厂",
  "We moved from third-party processing to our own controlled facility so that cleaning, grading and packaging all happened under one roof. This let us document every step and hold ourselves to a single, consistent standard.":
    "我们从第三方加工转为自己的受控工厂，使清洗、分级和包装都在同一屋檐下完成。这让我们能够记录每一步，并坚持统一、一致的标准。",
  Product: "产品",
  "From Raw Nest to Table": "从原盏到餐桌",
  "Our range now covers the full experience — original, chia, ginseng, pandan and zero sugar — so customers can choose a nest that fits their routine, whether they cook it from scratch or want it ready to enjoy.":
    "我们的产品系列现在涵盖完整体验——原味、奇亚籽、人参、斑兰和无糖——让顾客可以选择适合自己习惯的燕窝，无论是自己炖煮还是即食享用。",
  Today: "今天",
  "A Cambodian Brand, Growing": "成长中的柬埔寨品牌",
  "From Phnom Penh we now serve families and gift-givers across the region, with a showroom and a team that answers directly. The scale has changed; the standard has not.":
    "从金边出发，我们现在服务于整个地区的家庭和送礼者，设有展厅和直接响应的团队。规模变了，标准未变。",
};

export function translate(text: string, language: Language): string {
  if (language === "km") return translations[text] ?? text;
  if (language === "cn") return cnTranslations[text] ?? text;
  return text;
}

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "queen-language-v3";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === "undefined") return "en";

    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (stored === "km" || stored === "cn" || stored === "en") {
      return stored;
    }

    if (stored === "zh") return "cn";

    // Default language: English
    return "en";
  });

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const t = useCallback(
    (text: string) => translate(text, language),
    [language],
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
