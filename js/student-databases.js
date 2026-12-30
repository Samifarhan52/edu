/**
 * The Edu Consultant® — Targeted Student Admission Database & Catalog Engine
 * Bangalore School & College Admission Lead Provider | Since 2012
 * Powered by HelloBotz | Engineered by ElavateX.com
 */

(function (window) {
    'use strict';

    // Exact Golden Crest + Graduation Cap Emblem SVG (matching official brochure logo)
    const BRAND_CREST_SVG = `
        <svg viewBox="0 0 64 64" width="38" height="38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="eduGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#fde047"/>
                    <stop offset="55%" stop-color="#f59e0b"/>
                    <stop offset="100%" stop-color="#b45309"/>
                </linearGradient>
            </defs>
            <!-- Graduation Cap Top -->
            <path d="M32 6L10 16L32 25L54 16L32 6Z" fill="url(#eduGoldGrad)"/>
            <path d="M51 17V27" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="51" cy="28.5" r="2.2" fill="#fde047"/>
            <!-- Shield / Diamond Crest -->
            <path d="M32 22L50 31V44C50 51.5 41.5 57.2 32 60C22.5 57.2 14 51.5 14 44V31L32 22Z" stroke="url(#eduGoldGrad)" stroke-width="3" fill="rgba(245, 158, 11, 0.12)"/>
            <!-- Globe & Network Lines Inside Crest -->
            <circle cx="32" cy="40" r="9.5" stroke="#fde047" stroke-width="2"/>
            <ellipse cx="32" cy="40" rx="4.5" ry="9.5" stroke="#fde047" stroke-width="1.6"/>
            <path d="M22.8 40H41.2M24.5 35.5H39.5M24.5 44.5H39.5" stroke="#fde047" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
    `;

    const HELLOBOTZ_FORM_URL = 'https://theeduconsultant.in/enquiry-form.html';

    // Exact 19+ Student Data Fields Specified
    const DATABASE_FIELDS = [
        { key: 'applicationId', label: 'Application ID', icon: 'fa-id-card', desc: 'Unique institutional or examination application reference' },
        { key: 'course', label: 'Course', icon: 'fa-book-open', desc: 'Target admission program or academic level' },
        { key: 'candidateName', label: 'Candidate Name', icon: 'fa-user-graduate', desc: 'Official registered full name of the candidate' },
        { key: 'studentName', label: 'Student Name', icon: 'fa-user', desc: 'Verified student name for personalized outreach' },
        { key: 'boardName', label: 'Board Name', icon: 'fa-school', desc: 'CBSE, ICSE, IGCSE, IB, NIOS, or State Board affiliation' },
        { key: 'parentsNumber', label: "Parent's Numbers", icon: 'fa-phone-volume', desc: 'Primary & alternate parent/guardian mobile contact' },
        { key: 'emailId', label: 'Email ID', icon: 'fa-envelope', desc: 'Verified primary student/parent email address' },
        { key: 'gender', label: 'Gender', icon: 'fa-venus-mars', desc: 'Candidate gender classification for demographic targeting' },
        { key: 'dob', label: 'DOB', icon: 'fa-cake-candles', desc: 'Date of Birth for eligibility & scholarship filtering' },
        { key: 'domicile', label: 'Domicile', icon: 'fa-map-location-dot', desc: 'Home state / UT domicile quota status' },
        { key: 'mobile', label: 'Mobile', icon: 'fa-mobile-screen-button', desc: 'Active student WhatsApp / calling mobile number' },
        { key: 'email', label: 'Email', icon: 'fa-at', desc: 'Secondary / communication email ID for campaigns' },
        { key: 'degreeStream', label: 'Degree Stream', icon: 'fa-layer-group', desc: 'Science (PCM/PCB), Commerce, Arts, Engineering, Medical, MBA' },
        { key: 'previousInstitution', label: 'Previous Institution', icon: 'fa-building-columns', desc: 'Last attended School, PU College, or Degree College name' },
        { key: 'previousPlace', label: 'Previous Place', icon: 'fa-location-crosshairs', desc: 'Town/City of the candidate\'s previous institution' },
        { key: 'yearOfPassing', label: 'Year of Passing', icon: 'fa-calendar-check', desc: 'Batch passing year (2018 – Till Date / 2026)' },
        { key: 'address', label: 'Address', icon: 'fa-house', desc: 'Complete residential correspondence address' },
        { key: 'district', label: 'District', icon: 'fa-map-pin', desc: 'Verified revenue district for hyper-local campaigns' },
        { key: 'pincode', label: 'Pincode', icon: 'fa-envelopes-bulk', desc: '6-digit postal PIN code for geo-radius targeting' }
    ];

    // Core Featured Boards & Exams
    const BOARD_AND_EXAM_ITEMS = [
        {
            id: 'all-india-cbse-12th',
            title: 'All India CBSE Class 10, 11 & 12 Database',
            shortTitle: 'ALL INDIA CBSE\n10th • 11th • 12th',
            category: 'Board',
            board: 'CBSE',
            state: 'All India',
            segment: 'Class 10, 11 & 12',
            course: 'Science (PCM/PCB), Commerce & Humanities',
            records: '14,80,000+',
            price: '₹4,999',
            perContact: '₹2 – ₹20 / Contact',
            minOrder: 'Min. 2,000 Contacts',
            years: '2018 – Till Date',
            rating: '5.0',
            badge: 'Best Seller',
            ribbon: 'INSTANT EXCEL',
            accent: '#4c1d95',
            districts: ['Bengaluru Urban', 'New Delhi', 'Mumbai Suburban', 'Pune', 'Chennai', 'Hyderabad'],
            schools: ['Delhi Public School', 'Kendriya Vidyalaya', 'National Public School', 'Chinmaya Vidyalaya', 'DAV Public School'],
            desc: 'PAN-India verified CBSE Class 10, 11, and 12 student & parent records segmented by Science, Commerce, and Humanities streams with school names and PIN codes.'
        },
        {
            id: 'all-india-icse-isc',
            title: 'All India ICSE & ISC (CISCE) Student Database',
            shortTitle: 'ALL INDIA ICSE & ISC\nBOARD SCHOLARS',
            category: 'Board',
            board: 'ICSE',
            state: 'All India',
            segment: 'Class 10 & 12 (ISC)',
            course: 'ISC Science, Commerce & Arts',
            records: '4,25,000+',
            price: '₹4,499',
            perContact: '₹3 – ₹20 / Contact',
            minOrder: 'Min. 2,000 Contacts',
            years: '2018 – Till Date',
            rating: '4.9',
            badge: 'Premium Tier',
            ribbon: 'VERIFIED 2026',
            accent: '#312e81',
            districts: ['Bengaluru', 'Kolkata', 'Mumbai', 'Lucknow', 'Pune', 'Kochi'],
            schools: ['Bishop Cotton Boys School', 'St. Xavier\'s Collegiate', 'Cathedral & John Connon', 'La Martiniere College'],
            desc: 'High-conversion CISCE (ICSE Class 10 & ISC Class 12) student & parent contact database ideal for premier private universities, abroad education consultants, and coaching hubs.'
        },
        {
            id: 'all-india-igcse-cambridge',
            title: 'IGCSE (IG) Cambridge International Schools Database',
            shortTitle: 'IGCSE (IG)\nCAMBRIDGE DATA',
            category: 'Board',
            board: 'IGCSE',
            state: 'All India',
            segment: 'IGCSE & A-Level',
            course: 'Cambridge IGCSE / AS & A Levels',
            records: '1,65,000+',
            price: '₹6,999',
            perContact: '₹8 – ₹20 / Contact',
            minOrder: 'Min. 2,000 Contacts',
            years: '2018 – Till Date',
            rating: '5.0',
            badge: 'High Affluence',
            ribbon: 'IGCSE / A-LEVEL',
            accent: '#0f172a',
            districts: ['Bengaluru', 'Mumbai', 'Gurugram', 'Hyderabad', 'Chennai', 'Pune'],
            schools: ['The International School Bangalore (TISB)', 'Oakridge International', 'Dhirubhai Ambani International', 'Indus International'],
            desc: 'Ultra-targeted database of Cambridge IGCSE (IG) and A-Level students & parents across India\'s top international schools — built for global universities and premium domestic campuses.'
        },
        {
            id: 'all-india-ib-diploma',
            title: 'IB (International Baccalaureate) Scholars Database',
            shortTitle: 'IB DIPLOMA &\nMYP SCHOLARS',
            category: 'Board',
            board: 'IB',
            state: 'All India',
            segment: 'IB MYP & IBDP',
            course: 'IB Diploma Programme',
            records: '1,10,000+',
            price: '₹7,499',
            perContact: '₹10 – ₹20 / Contact',
            minOrder: 'Min. 2,000 Contacts',
            years: '2018 – Till Date',
            rating: '5.0',
            badge: 'Global Admissions',
            ribbon: 'IB SCHOLARS',
            accent: '#581c87',
            districts: ['Mumbai', 'Bengaluru', 'New Delhi', 'Hyderabad', 'Pune', 'Ahmedabad'],
            schools: ['Stonehill International', 'Canadian International School', 'Ecole Mondiale World School', 'Pathways World School'],
            desc: 'Curated IB MYP and IBDP student & parent records across premier international schools in India, tailored for study abroad consultancies and liberal arts universities.'
        },
        {
            id: 'all-india-nios-board',
            title: 'NIOS Open Schooling (10th & 12th) Student Database',
            shortTitle: 'NIOS BOARD\n10th & 12th DATA',
            category: 'Board',
            board: 'NIOS',
            state: 'All India',
            segment: 'Open & Distance Learners',
            course: 'Secondary & Sr. Secondary NIOS',
            records: '3,90,000+',
            price: '₹3,499',
            perContact: '₹2 – ₹15 / Contact',
            minOrder: 'Min. 2,000 Contacts',
            years: '2018 – Till Date',
            rating: '4.8',
            badge: 'Skill & Diploma',
            ribbon: 'INSTANT EXCEL',
            accent: '#1e1b4b',
            districts: ['Delhi', 'Jaipur', 'Patna', 'Lucknow', 'Bhopal', 'Chandigarh'],
            schools: ['NIOS Study Centre Regional Hub', 'Open Academy Public Centre'],
            desc: 'Verified NIOS Class 10 and 12 learners across India seeking vocational diplomas, distance UG courses, skill certifications, and flexible college admissions.'
        },
        {
            id: 'all-india-neet-ug-pg',
            title: 'All India NEET (UG & PG) Medical Aspirants Database',
            shortTitle: 'ALL INDIA NEET\nUG & PG ASPIRANTS',
            category: 'Exam',
            board: 'NEET',
            state: 'All India',
            segment: 'Medical & Allied Health',
            course: 'MBBS, BDS, BAMS, BHMS, Nursing & PG',
            records: '18,50,000+',
            price: '₹5,999',
            perContact: '₹2 – ₹20 / Contact',
            minOrder: 'Min. 2,000 Contacts',
            years: '2018 – Till Date',
            rating: '5.0',
            badge: 'Most Popular',
            ribbon: 'NEET 2026',
            accent: '#064e3b',
            districts: ['Kota', 'Bengaluru', 'Chennai', 'Hyderabad', 'Pune', 'Lucknow'],
            schools: ['Allen Career Institute', 'Aakash Educational Hub', 'Sri Chaitanya Junior College', 'Narayana Jr College'],
            desc: 'Comprehensive NEET UG and NEET PG aspirant database with PCB scores, state domicile, parent contact numbers, email IDs, and district PIN codes.'
        },
        {
            id: 'all-india-jee-main-adv',
            title: 'All India JEE Main & Advanced Engineering Database',
            shortTitle: 'ALL INDIA JEE\nMAIN & ADVANCED',
            category: 'Exam',
            board: 'JEE',
            state: 'All India',
            segment: 'Engineering & Tech',
            course: 'B.Tech / B.E. / B.Arch Aspirants',
            records: '12,40,000+',
            price: '₹5,499',
            perContact: '₹2 – ₹20 / Contact',
            minOrder: 'Min. 2,000 Contacts',
            years: '2018 – Till Date',
            rating: '5.0',
            badge: 'High Demand',
            ribbon: 'JEE 2026',
            accent: '#1e3a8a',
            districts: ['Kota', 'Hyderabad', 'Bengaluru', 'Pune', 'Delhi NCR', 'Chennai'],
            schools: ['FIITJEE Centre', 'Narayana IIT Academy', 'Resonance Eduventures', 'Sri Chaitanya'],
            desc: 'High-intent JEE Main & JEE Advanced B.Tech/BE engineering candidates segmented by percentile band, state domicile, district, and parent numbers.'
        },
        {
            id: 'karnataka-kcet-comedk',
            title: 'Karnataka KCET & COMEDK UGET Aspirants Database',
            shortTitle: 'KARNATAKA\nKCET & COMEDK',
            category: 'Exam',
            board: 'KCET / COMEDK',
            state: 'Karnataka',
            segment: 'Engineering & Medical',
            course: 'B.E / B.Tech / B.Pharm / Agri',
            records: '3,80,000+',
            price: '₹4,999',
            perContact: '₹2 – ₹20 / Contact',
            minOrder: 'Min. 2,000 Contacts',
            years: '2018 – Till Date',
            rating: '5.0',
            badge: 'Bangalore Special',
            ribbon: 'BENGALURU HQ',
            accent: '#4c1d95',
            districts: ['Bengaluru Urban', 'Bengaluru Rural', 'Mysuru', 'Mangaluru', 'Hubballi-Dharwad', 'Belagavi'],
            schools: ['Deeksha PU College', 'BASE PU College', 'Christ Junior College', 'Expert PU College'],
            desc: 'Flagship Karnataka KCET & COMEDK aspirant database curated from our Bengaluru headquarters since 2012 — ideal for Engineering, Pharmacy, and Management seat filling.'
        },
        {
            id: 'all-india-cuet-ug-pg',
            title: 'All India CUET (UG & PG) University Aspirants',
            shortTitle: 'ALL INDIA CUET\nUG & PG DATA',
            category: 'Exam',
            board: 'CUET',
            state: 'All India',
            segment: 'UG & PG Admissions',
            course: 'BA, B.Com, BBA, B.Sc, MA, M.Sc, MBA',
            records: '9,60,000+',
            price: '₹5,499',
            perContact: '₹2 – ₹20 / Contact',
            minOrder: 'Min. 2,000 Contacts',
            years: '2018 – Till Date',
            rating: '4.9',
            badge: 'University Direct',
            ribbon: 'CUET 2026',
            accent: '#3b0764',
            districts: ['New Delhi', 'Noida', 'Lucknow', 'Patna', 'Jaipur', 'Bengaluru'],
            schools: ['Kendriya Vidyalaya', 'Army Public School', 'DPS R.K. Puram', 'Modern School'],
            desc: 'Target Common University Entrance Test (CUET UG & PG) candidates across Science, Commerce, and Humanities streams with verified parent numbers and domicile details.'
        },
        {
            id: 'ug-pg-final-year-graduates',
            title: 'Final Year & Pass-Out UG / PG / Diploma Database',
            shortTitle: 'FINAL YEAR &\nUG / PG PASS-OUT',
            category: 'Segment',
            board: 'UG / PG / Diploma',
            state: 'All India',
            segment: 'UG, PG & Diploma',
            course: 'MBA, MCA, M.Tech, PGDM, Study Abroad',
            records: '11,20,000+',
            price: '₹4,999',
            perContact: '₹2 – ₹20 / Contact',
            minOrder: 'Min. 2,000 Contacts',
            years: '2018 – Till Date',
            rating: '4.9',
            badge: 'PG & Abroad',
            ribbon: 'DEGREE STREAM',
            accent: '#312e81',
            districts: ['Bengaluru', 'Pune', 'Hyderabad', 'Chennai', 'Mumbai', 'Kolkata'],
            schools: ['Christ University', 'Jain University', 'Symbiosis Institute', 'Loyola College', 'SRM Institute'],
            desc: 'Final-year and pass-out B.Tech, BBA, B.Com, B.Sc, BA, and Diploma graduates categorized by Degree Stream for MBA, PGDM, Master\'s, and Overseas Admissions.'
        }
    ];

    // All 28 Indian States + 8 Union Territories (Complete 36 Coverage)
    const INDIAN_STATES_AND_UTS = [
        { name: 'Karnataka', type: 'State', board: 'Karnataka SSLC & II PUC / CBSE / ICSE / IGCSE', districts: ['Bengaluru Urban', 'Mysuru', 'Mangaluru', 'Hubballi', 'Belagavi'], schools: ['National Public School', 'Christ Junior College', 'Bishop Cotton', 'Deeksha PU College'], price: '₹4,499', records: '6,80,000+', featured: true },
        { name: 'Maharashtra', type: 'State', board: 'Maharashtra SSC & HSC / CBSE / ICSE / IB', districts: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane'], schools: ['Fergusson Jr College', 'Jai Hind College', 'Podar International', 'DPS Pune'], price: '₹4,999', records: '9,40,000+', featured: true },
        { name: 'Tamil Nadu', type: 'State', board: 'TN State Board / CBSE / ICSE / IGCSE', districts: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem'], schools: ['PSBB Senior Secondary', 'Velammal Vidyalaya', 'Loyola Hr Sec', 'DAV Chennai'], price: '₹4,499', records: '6,10,000+', featured: true },
        { name: 'Delhi NCR', type: 'Union Territory', board: 'CBSE / ICSE / IB / IGCSE / NIOS', districts: ['New Delhi', 'South Delhi', 'Dwarka', 'Rohini', 'North Delhi'], schools: ['DPS R.K. Puram', 'Modern School', 'Sanskriti School', 'Mother\'s International'], price: '₹4,499', records: '5,20,000+', featured: true },
        { name: 'Telangana', type: 'State', board: 'TS BIE / SSC / CBSE / ICSE / IB', districts: ['Hyderabad', 'Rangareddy', 'Warangal', 'Nizamabad', 'Khammam'], schools: ['Sri Chaitanya Jr Kalasala', 'Narayana Jr College', 'Oakridge International', 'Chirec Public School'], price: '₹4,299', records: '5,60,000+', featured: true },
        { name: 'Andhra Pradesh', type: 'State', board: 'AP BIE / SSC / CBSE / ICSE', districts: ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati', 'Kakinada'], schools: ['Sri Chaitanya Techno', 'Narayana Olympiad', 'Bhashyam Public School', 'Timpany School'], price: '₹4,299', records: '5,35,000+', featured: true },
        { name: 'Kerala', type: 'State', board: 'Kerala DHSE & SSLC / CBSE / ICSE', districts: ['Ernakulam (Kochi)', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur', 'Kottayam'], schools: ['Choice School', 'Bhavans Vidya Mandir', 'Rajagiri Public School', 'Loyola School'], price: '₹3,999', records: '4,80,000+', featured: true },
        { name: 'Uttar Pradesh', type: 'State', board: 'UPMSP (UP Board) / CBSE / ICSE', districts: ['Lucknow', 'Noida', 'Ghaziabad', 'Kanpur', 'Varanasi'], schools: ['City Montessori School', 'DPS Noida', 'La Martiniere Lucknow', 'Amity International'], price: '₹4,999', records: '11,50,000+', featured: true },
        { name: 'Gujarat', type: 'State', board: 'GSEB / CBSE / ICSE / IB', districts: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar'], schools: ['Udgam School', 'Zydus School', 'Navrachana International', 'DPS Bopal'], price: '₹3,999', records: '4,90,000+' },
        { name: 'Rajasthan', type: 'State', board: 'RBSE / CBSE / ICSE', districts: ['Jaipur', 'Kota', 'Udaipur', 'Jodhpur', 'Ajmer'], schools: ['Neerja Modi School', 'Mayo College', 'St. Xavier\'s Jaipur', 'Allen Kota Hub'], price: '₹4,299', records: '5,40,000+' },
        { name: 'West Bengal', type: 'State', board: 'WBCHSE & WBBSE / CBSE / ICSE', districts: ['Kolkata', 'Howrah', 'Siliguri', 'Durgapur', 'North 24 Parganas'], schools: ['South Point High School', 'La Martiniere Calcutta', 'Don Bosco Park Circus', 'DPS Ruby Park'], price: '₹4,299', records: '5,75,000+' },
        { name: 'Bihar', type: 'State', board: 'BSEB (Bihar Board) / CBSE / ICSE', districts: ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur', 'Darbhanga'], schools: ['St. Michael\'s High School', 'Notre Dame Academy', 'DPS Patna', 'Loyola High School'], price: '₹3,999', records: '6,20,000+' },
        { name: 'Madhya Pradesh', type: 'State', board: 'MPBSE / CBSE / ICSE', districts: ['Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain'], schools: ['Daly College Indore', 'Campion School Bhopal', 'Emerald Heights', 'DPS Bhopal'], price: '₹3,799', records: '4,60,000+' },
        { name: 'Punjab', type: 'State', board: 'PSEB / CBSE / ICSE', districts: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Mohali'], schools: ['Sat Paul Mittal School', 'Yadavindra Public School', 'Sacred Heart Convent', 'DPS Ludhiana'], price: '₹3,799', records: '3,40,000+' },
        { name: 'Haryana', type: 'State', board: 'HBSE / CBSE / ICSE / IB', districts: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Hisar'], schools: ['The Shri Ram School', 'Pathways World School', 'DPS Sector 45', 'Manav Rachna International'], price: '₹3,999', records: '3,95,000+' },
        { name: 'Odisha', type: 'State', board: 'CHSE & BSE Odisha / CBSE / ICSE', districts: ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Puri', 'Sambalpur'], schools: ['SAI International School', 'DAV Chandrasekharpur', 'KIIT International', 'Loyola Bhubaneswar'], price: '₹3,499', records: '3,10,000+' },
        { name: 'Assam', type: 'State', board: 'AHSEC & SEBA / CBSE / ICSE', districts: ['Kamrup Metro (Guwahati)', 'Dibrugarh', 'Silchar', 'Jorhat', 'Tezpur'], schools: ['Royal Global School', 'Maria\'s Public School', 'DPS Guwahati', 'Don Bosco Guwahati'], price: '₹3,299', records: '2,40,000+' },
        { name: 'Jharkhand', type: 'State', board: 'JAC / CBSE / ICSE', districts: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh'], schools: ['Loyola School Jamshedpur', 'JVM Shyamali', 'DPS Ranchi', 'DPS Bokaro'], price: '₹3,499', records: '2,85,000+' },
        { name: 'Chhattisgarh', type: 'State', board: 'CGBSE / CBSE / ICSE', districts: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Durg'], schools: ['DPS Bhilai', 'Rajkumar College Raipur', 'NH Goel World School', 'Krishna Public School'], price: '₹3,299', records: '2,30,000+' },
        { name: 'Uttarakhand', type: 'State', board: 'UBSE / CBSE / ICSE', districts: ['Dehradun', 'Haridwar', 'Nainital', 'Haldwani', 'Udham Singh Nagar'], schools: ['The Doon School', 'Welham Boys School', 'St. George\'s College', 'DPS Dehradun'], price: '₹3,299', records: '1,95,000+' },
        { name: 'Himachal Pradesh', type: 'State', board: 'HPBOSE / CBSE / ICSE', districts: ['Shimla', 'Kangra', 'Mandi', 'Solan', 'Una'], schools: ['Bishop Cotton School Shimla', 'Lawrence School Sanawar', 'DAV Shimla', 'Auckland House'], price: '₹2,999', records: '1,45,000+' },
        { name: 'Goa', type: 'State', board: 'Goa Board (GBSHSE) / CBSE / ICSE', districts: ['North Goa (Panaji)', 'South Goa (Margao)'], schools: ['Sharada Mandir', 'Loyola High School Margao', 'Mushtifund High School', 'People\'s High School'], price: '₹2,999', records: '85,000+' },
        { name: 'Jammu & Kashmir', type: 'Union Territory', board: 'JKBOSE / CBSE', districts: ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Udhampur'], schools: ['Tyndale Biscoe School', 'DPS Srinagar', 'Heritage School Jammu', 'KC Public School'], price: '₹3,199', records: '1,80,000+' },
        { name: 'Chandigarh', type: 'Union Territory', board: 'CBSE / ICSE / Chandigarh Edu', districts: ['Chandigarh Sector 1-47', 'Manimajra'], schools: ['Bhavan Vidyalaya', 'Strawberry Fields', 'St. John\'s High School', 'Carmel Convent'], price: '₹2,999', records: '1,20,000+' },
        { name: 'Puducherry', type: 'Union Territory', board: 'TN / Puducherry Board / CBSE', districts: ['Puducherry', 'Karaikal', 'Mahe', 'Yanam'], schools: ['Petit Seminaire', 'Achariya Bala Siksha Mandir', 'Kendriya Vidyalaya Puducherry'], price: '₹2,499', records: '68,000+' },
        { name: 'Tripura', type: 'State', board: 'TBSE / CBSE', districts: ['West Tripura (Agartala)', 'Gomati', 'Dhalai'], schools: ['Holy Cross School Agartala', 'Don Bosco Agartala', 'Sri Krishna Mission'], price: '₹2,499', records: '72,000+' },
        { name: 'Meghalaya', type: 'State', board: 'MBOSE / CBSE / ICSE', districts: ['East Khasi Hills (Shillong)', 'West Garo Hills'], schools: ['St. Edmund\'s School', 'Loreto Convent Shillong', 'Pine Mount School'], price: '₹2,499', records: '64,000+' },
        { name: 'Manipur', type: 'State', board: 'COHSEM & BOSEM / CBSE', districts: ['Imphal West', 'Imphal East', 'Thoubal'], schools: ['Don Bosco Imphal', 'Little Flower School', 'Kendriya Vidyalaya Imphal'], price: '₹2,499', records: '62,000+' },
        { name: 'Nagaland', type: 'State', board: 'NBSE / CBSE', districts: ['Kohima', 'Dimapur', 'Mokokchung'], schools: ['Hope Academy Dimapur', 'Little Flower Hr Sec Kohima', 'Hollotoli School'], price: '₹2,499', records: '54,000+' },
        { name: 'Arunachal Pradesh', type: 'State', board: 'CBSE / Arunachal Board', districts: ['Itanagar (Papum Pare)', 'Tawang', 'Pasighat'], schools: ['Vivekananda Kendra Vidyalaya', 'DPS Itanagar', 'Don Bosco Itanagar'], price: '₹2,499', records: '48,000+' },
        { name: 'Mizoram', type: 'State', board: 'MBSE / CBSE', districts: ['Aizawl', 'Lunglei', 'Champhai'], schools: ['St. Paul\'s Hr Sec Aizawl', 'Mount Carmel School', 'Synod Higher Secondary'], price: '₹2,499', records: '42,000+' },
        { name: 'Sikkim', type: 'State', board: 'CBSE / ICSE / Sikkim Board', districts: ['East Sikkim (Gangtok)', 'Namchi'], schools: ['Tashi Namgyal Academy', 'Paljor Namgyal Girls', 'Greendale Sr Sec'], price: '₹2,499', records: '38,000+' },
        { name: 'Ladakh', type: 'Union Territory', board: 'CBSE / JKBOSE Ladakh', districts: ['Leh', 'Kargil'], schools: ['Druk Padma Karpo School', 'Kendriya Vidyalaya Leh', 'Moravian Mission School'], price: '₹2,299', records: '24,000+' },
        { name: 'Andaman & Nicobar', type: 'Union Territory', board: 'CBSE', districts: ['South Andaman (Port Blair)', 'Nicobar'], schools: ['Carmel Sr Sec Port Blair', 'Kamaraj English Medium', 'Vivekananda Kendra'], price: '₹2,299', records: '28,000+' },
        { name: 'Dadra & Nagar Haveli and Daman & Diu', type: 'Union Territory', board: 'CBSE / GSEB', districts: ['Silvassa', 'Daman', 'Diu'], schools: ['St. Xavier\'s Silvassa', 'Podar Jumbo Kids', 'Coast Guard Public School'], price: '₹2,299', records: '35,000+' },
        { name: 'Lakshadweep', type: 'Union Territory', board: 'CBSE / Kerala State', districts: ['Kavaratti', 'Agatti', 'Minicoy'], schools: ['Jawahar Navodaya Vidyalaya Minicoy', 'Govt Sr Sec Kavaratti'], price: '₹1,999', records: '15,000+' }
    ];

    function slugify(str) {
        return String(str).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    // Build unified catalog combining Boards/Exams + All 36 States/UTs
    const STATE_ITEMS = INDIAN_STATES_AND_UTS.map((s, idx) => ({
        id: 'state-' + slugify(s.name),
        title: `${s.name} Student & Parent Database (All Boards)`,
        shortTitle: `${s.name.toUpperCase()}\nSTUDENT DATABASE`,
        category: 'State',
        board: s.board,
        state: s.name,
        stateType: s.type,
        segment: 'Class 10, 11, 12, UG & PG',
        course: 'State Board, CBSE, ICSE, IGCSE & Entrance Data',
        records: s.records,
        price: s.price,
        perContact: '₹2 – ₹20 / Contact',
        minOrder: 'Min. 2,000 Contacts',
        years: '2018 – Till Date',
        rating: idx < 8 ? '5.0' : '4.9',
        badge: s.featured ? 'Top Demand State' : s.type,
        ribbon: 'INSTANT EXCEL',
        accent: idx % 3 === 0 ? '#4c1d95' : (idx % 3 === 1 ? '#1e1b4b' : '#3b0764'),
        districts: s.districts,
        schools: s.schools,
        featuredState: !!s.featured,
        desc: `Verified student and parent admission contact records across ${s.name} (${s.districts.join(', ')}), covering ${s.board} institutions from 2018 till 2026.`
    }));

    const ALL_DATABASES = [...BOARD_AND_EXAM_ITEMS, ...STATE_ITEMS];

    function findDatabaseById(id) {
        if (!id) return ALL_DATABASES[0];
        return ALL_DATABASES.find(item => item.id === id) || ALL_DATABASES[0];
    }

    // Render 3D Software Box Mockup with OUR "THE EDU CONSULTANT®" Logo (never Student Database logo)
    function renderBoxMockupHTML(item, isHero = false) {
        const lines = (item.shortTitle || item.title).split('\n');
        const mainHeading = lines[0] || item.board;
        const subHeading = lines[1] || 'STUDENT DATABASE';

        return `
            <div class="edu-box-stage ${isHero ? 'hero-size' : ''}" style="--box-accent: ${item.accent || '#4c1d95'};">
                <div class="edu-3d-box">
                    <div class="edu-3d-front" style="background: linear-gradient(155deg, ${item.accent || '#0b1b5e'} 0%, #1e0a52 55%, #07103b 100%);">
                        <div class="edu-box-ribbon">${item.ribbon || 'INSTANT EXCEL'}</div>
                        <!-- OUR LOGO REPLACING STUDENT DATABASE LOGO -->
                        <div class="edu-box-logo-header">
                            <span style="display:inline-flex; transform: scale(${isHero ? '0.82' : '0.58'}); transform-origin: left center; margin-right:${isHero ? '-2px' : '-10px'};">
                                ${BRAND_CREST_SVG}
                            </span>
                            <div class="edu-box-brand-txt">
                                THE EDU<br><span style="color:#ffffff;">CONSULTANT®</span>
                            </div>
                        </div>

                        <div class="my-auto py-1">
                            <div class="edu-box-title">${escapeHTML(mainHeading)}</div>
                            <div class="edu-box-sub">
                                <span style="color:#f5dc3c;">${escapeHTML(subHeading.split(' ')[0] || 'STUDENT')}</span>
                                <span style="color:#fb923c;"> ${escapeHTML(subHeading.split(' ').slice(1).join(' ') || 'ADMISSION DATA')}</span>
                            </div>
                        </div>

                        <div class="edu-box-footer-bar">
                            <span><i class="fa-solid fa-file-excel text-success me-1"></i>CSV/XLSX</span>
                            <span class="text-warning">${escapeHTML(item.years || '2018-26')}</span>
                        </div>
                    </div>
                    <div class="edu-3d-spine">
                        <span class="edu-spine-label">EMI AVAILABLE</span>
                        <span class="edu-spine-label" style="color:#ffffff;">${escapeHTML(item.board.split('/')[0].trim().slice(0, 10))}</span>
                    </div>
                </div>
            </div>
        `;
    }

    // Render Product Card matching student-database.com structure + Claymorphism
    function renderDatabaseCard(item) {
        const detailUrl = `database-details.html?id=${encodeURIComponent(item.id)}`;
        return `
            <div class="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                <a href="${detailUrl}" class="edu-db-card" data-db-id="${escapeHTML(item.id)}" data-transition-link="true">
                    ${renderBoxMockupHTML(item, false)}
                    <div class="d-flex flex-column flex-grow-1 pt-2 px-1">
                        <div class="d-flex align-items-center justify-content-between gap-1 flex-wrap mt-1">
                            <span class="badge rounded-pill px-2 py-1" style="background:#ede9fe; color:#4c1d95; font-size:10px; font-weight:800;">
                                ${escapeHTML(item.category)} • ${escapeHTML(item.state)}
                            </span>
                            <span class="clay-pill-emi rounded-pill px-2 py-1" style="font-size:10px; font-weight:800;">
                                <i class="fa-solid fa-percent me-1"></i>EMI Available
                            </span>
                        </div>
                        <h5 class="edu-db-card-title">${escapeHTML(item.title)}</h5>
                        <div class="edu-db-stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <span class="text-muted ms-1 fw-bold" style="font-size:11px;">(${item.rating}) • ${escapeHTML(item.records)}</span>
                        </div>
                        <div class="mt-auto pt-2 border-top d-flex align-items-center justify-content-between gap-2">
                            <div>
                                <div class="fw-800 text-success" style="font-size:12.5px;"><i class="fa-solid fa-credit-card me-1"></i> Buying in EMI Also Available</div>
                                <div class="text-muted" style="font-size:10.5px; font-weight:700;">${escapeHTML(item.years || '2018 – Till Date')} • Verified</div>
                            </div>
                            <span class="btn-clay btn-clay-soft py-1 px-3" style="font-size:11.5px; flex-shrink:0;">
                                View Card <i class="fa-solid fa-arrow-right"></i>
                            </span>
                        </div>
                    </div>
                </a>
            </div>
        `;
    }

    // Generate realistic, state/board-accurate masked sample rows with ALL 19 requested fields
    function generateSampleRows(item, count = 10) {
        const firstNames = ['Aarav', 'Ananya', 'Rohan', 'Diya', 'Ishaan', 'Meera', 'Karthik', 'Sneha', 'Aditya', 'Priya', 'Vivaan', 'Nandini'];
        const lastNames = ['Sharma', 'Nair', 'Mehta', 'Reddy', 'Kumar', 'Rao', 'Patel', 'Deshmukh', 'Iyer', 'Verma', 'Kulkarni', 'Gupta'];
        const fatherFirst = ['Rajesh', 'Sreejith', 'Vikram', 'Pradeep', 'Manoj', 'Suresh', 'Mahesh', 'Ramesh', 'Anil', 'Deepak', 'Ashok', 'Harish'];
        const streams = ['Science (PCM)', 'Science (PCB)', 'Commerce & Accounts', 'Computer Science', 'Engineering Aspirant', 'Medical Aspirant'];
        const years = ['2026', '2025', '2025', '2024', '2026', '2024', '2025', '2026', '2023', '2026'];

        const districts = item.districts && item.districts.length ? item.districts : ['Bengaluru Urban', 'Mysuru', 'Mumbai', 'Delhi'];
        const schools = item.schools && item.schools.length ? item.schools : ['Delhi Public School', 'National Public School', 'Kendriya Vidyalaya'];
        const domicile = item.state === 'All India' ? ['Karnataka', 'Maharashtra', 'Delhi NCR', 'Tamil Nadu', 'Telangana', 'Gujarat'] : [item.state];

        const rows = [];
        for (let i = 0; i < count; i++) {
            const fName = firstNames[i % firstNames.length];
            const lName = lastNames[(i * 3) % lastNames.length];
            const pName = fatherFirst[i % fatherFirst.length] + ' ' + lName;
            const fullName = `${fName} ${lName}`;
            const dist = districts[i % districts.length];
            const dom = domicile[i % domicile.length];
            const school = schools[i % schools.length];
            const yr = years[i % years.length];
            const stream = streams[i % streams.length];
            const boardClean = item.board.split('/')[0].trim();
            const pinBase = 560001 + (i * 13) + (dom.charCodeAt(0) % 9) * 10000;
            const gender = i % 2 === 0 ? 'Male' : 'Female';
            const day = String(10 + (i % 18)).padStart(2, '0');
            const mon = String(1 + (i % 9)).padStart(2, '0');
            const birthYear = 2006 + (i % 3);

            rows.push({
                applicationId: `TEC-${yr}-${String(40120 + i * 7)}`,
                course: item.course.split(',')[0].trim(),
                candidateName: fullName,
                studentName: fullName,
                boardName: boardClean,
                parentsNumber: `+91 98XXXXXX${String(10 + i).padStart(2, '0')} (${pName})`,
                emailId: `${fName.toLowerCase()}.${lName.toLowerCase()}XX@gmail.com`,
                gender: gender,
                dob: `${day}-${mon}-${birthYear}`,
                domicile: dom,
                mobile: `+91 99XXXXXX${String(40 + i).padStart(2, '0')}`,
                email: `parent.${lName.toLowerCase()}XX@yahoo.in`,
                degreeStream: stream,
                previousInstitution: school,
                previousPlace: dist,
                yearOfPassing: yr,
                address: `#${14 + i * 3}, ${i % 2 === 0 ? 'MG Road Cross' : 'Vidya Nagar'}, ${dist}`,
                district: dist,
                pincode: String(pinBase).slice(0, 6)
            });
        }
        return rows;
    }

    let sheetJsPromise = null;
    function ensureSheetJS() {
        if (typeof window.XLSX !== 'undefined') return Promise.resolve(true);
        if (sheetJsPromise) return sheetJsPromise;
        sheetJsPromise = new Promise((resolve) => {
            const s = document.createElement('script');
            s.src = 'https://cdn.sheetjs.com/xlsx-0.20.2/package/dist/xlsx.full.min.js';
            s.integrity = 'sha384-gx12pQMMYnabkTgbCHqqrT65RwDnXI/f/dU2H9JUmT0KUeiMF5bf+yroQBmX0Nuk';
            s.crossOrigin = 'anonymous';
            s.onload = () => resolve(typeof window.XLSX !== 'undefined');
            s.onerror = () => resolve(false);
            document.head.appendChild(s);
            setTimeout(() => resolve(typeof window.XLSX !== 'undefined'), 2500);
        });
        return sheetJsPromise;
    }

    // Download genuine Excel (.xlsx via lazy-loaded SheetJS, or instant .xls fallback)
    async function downloadSampleExcel(itemId) {
        const item = findDatabaseById(itemId);
        const rows = generateSampleRows(item, 15);
        const headers = DATABASE_FIELDS.map(f => f.label);
        const sheetRows = rows.map(r => DATABASE_FIELDS.map(f => r[f.key]));

        const safeName = `TheEduConsultant_${slugify(item.id)}_Sample`;

        await ensureSheetJS();
        if (typeof window.XLSX !== 'undefined') {
            const wb = window.XLSX.utils.book_new();
            const wsData = [headers, ...sheetRows];
            const ws = window.XLSX.utils.aoa_to_sheet(wsData);

            // Auto-size columns cleanly
            ws['!cols'] = headers.map(h => ({ wch: Math.max(h.length + 6, 20) }));
            window.XLSX.utils.book_append_sheet(wb, ws, 'Student Data Sample');

            const metaSheet = window.XLSX.utils.aoa_to_sheet([
                ['The Edu Consultant® — Official Sample Metadata', ''],
                ['Database Package', item.title],
                ['State / Region', item.state],
                ['Board / Category', item.board],
                ['Total Records Available', item.records],
                ['Years Covered', item.years],
                ['EMI Option', 'We provide buying in EMI also while purchasing data'],
                ['Get Full Verified Data', HELLOBOTZ_FORM_URL],
                ['Phone Support', '+91 88840 58241 / +91 97319 98555 / +91 80508 54448 / +91 80508 54449'],
                ['Email', 'enquiry@theeduconsultant.com'],
                ['Powered By', 'HelloBotz (HelloBotz.com / HelloBotz.in)'],
                ['Engineered By', 'ElavateX.com']
            ]);
            metaSheet['!cols'] = [{ wch: 32 }, { wch: 64 }];
            window.XLSX.utils.book_append_sheet(wb, metaSheet, 'EMI & Contact Info');

            window.XLSX.writeFile(wb, `${safeName}.xlsx`);
        } else {
            // Dependency-free Excel-readable XML/HTML table fallback (.xls)
            const tableHeader = headers.map(h => `<th style="background:#4c1d95;color:#fff;font-weight:bold;">${escapeHTML(h)}</th>`).join('');
            const tableBody = sheetRows.map(cols =>
                `<tr>${cols.map(val => `<td>${escapeHTML(val)}</td>`).join('')}</tr>`
            ).join('');

            const html = `
                <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
                <head><meta charset="UTF-8"/></head>
                <body>
                    <table border="1">
                        <thead><tr>${tableHeader}</tr></thead>
                        <tbody>${tableBody}</tbody>
                    </table>
                </body>
                </html>
            `;
            const blob = new Blob(['\ufeff', html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${safeName}.xls`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        if (window.EduCMS && typeof window.EduCMS.showToast === 'function') {
            window.EduCMS.showToast('Sample Downloaded!', `${item.title} sample Excel file is ready.`, 'success');
        }
    }

    function escapeHTML(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    window.EduDatabases = {
        BRAND_CREST_SVG,
        HELLOBOTZ_FORM_URL,
        DATABASE_FIELDS,
        BOARD_AND_EXAM_ITEMS,
        INDIAN_STATES_AND_UTS,
        STATE_ITEMS,
        ALL_DATABASES,
        findDatabaseById,
        renderBoxMockupHTML,
        renderDatabaseCard,
        generateSampleRows,
        downloadSampleExcel,
        escapeHTML
    };
})(window);
