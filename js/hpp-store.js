/**
 * Hoysala Prime Properties (HPP) - Realtime Cloud Firestore & Local Cache Store
 * Syncs Projects (Ongoing / Upcoming), Gallery Albums & Photos, and Contact Form Reports in real time.
 */
(function (window) {
    "use strict";

    const STORAGE_KEYS = {
        PROJECTS: "hpp_projects_v1",
        ALBUMS: "hpp_gallery_albums_v1",
        CONTACTS: "hpp_contact_reports_v1",
        TESTIMONIALS: "hpp_testimonials_v1",
        FB_CONFIG_OVERRIDE: "hpp_firebase_config_override"
    };

    const COLLECTIONS = {
        PROJECTS: "projects",
        ALBUMS: "gallery_albums",
        CONTACTS: "contact_reports",
        TESTIMONIALS: "testimonials"
    };

    const DEFAULT_PROJECTS = [
        {
            id: "green-enclave",
            category: "ongoing",
            title: "Hoysala Green Enclave",
            tag: "Ready for Registration",
            location: "Near Christ School, Vidhya Nagar, Hassan",
            description: "Premium DC-converted gated residential community in the prime urban hub of Hassan, featuring fully developed infrastructure and immediate registration.",
            image: "images/resource/project1-1.jpg",
            photos: [
                { id: "ge-p1", src: "images/resource/project1-1.jpg", caption: "Hoysala Green Enclave - Main Entrance & Layout" },
                { id: "ge-p2", src: "images/resource/project-h1-1.jpg", caption: "40ft Wide Asphalt Roads & Avenue Lighting" },
                { id: "ge-p3", src: "images/resource/about1-1.jpg", caption: "Developed Villa & Residential Plots" },
                { id: "ge-p4", src: "images/resource/wcu1-1.jpg", caption: "Gated Community Infrastructure & Park" }
            ],
            detailsUrl: "page-project-details.html",
            specs: [
                { label: "Plot Sizes", val: "30×40, 30×50, 40×60 & Commercial" },
                { label: "Approvals", val: "100% DC Converted & DTCP Approved" },
                { label: "Infrastructure", val: "Asphalt Roads & Drainage (UGD)" },
                { label: "Bank Financing", val: "Up to 80% Loan (SBI, HDFC, Canara)" }
            ],
            documents: [
                { name: "DC Conversion Order", desc: "Certified by Deputy Commissioner (Residential Conversion)", status: "Approved" },
                { name: "DTCP Approved Layout Plan", desc: "Statutory layout blueprint with 40ft & 30ft asphalt roads", status: "Sanctioned" },
                { name: "Clear Marketable Title Deed", desc: "Verified ownership history with legal advocate opinion", status: "100% Clear Title" },
                { name: "Nil Encumbrance Certificate (EC)", desc: "Up-to-date 30-year Form 15 Encumbrance Certificate", status: "Available" },
                { name: "Bank Sanction Approvals", desc: "Pre-approved housing loan tie-ups", status: "SBI / HDFC / Canara" },
                { name: "E-Khata Documentation", desc: "Ready for immediate deed registration & construction", status: "Ready" }
            ],
            createdAt: "2026-11-20T10:00:00.000Z"
        },
        {
            id: "prime-city",
            category: "ongoing",
            title: "Hoysala Prime City Layout",
            tag: "Gated Luxury Layout",
            location: "BM Road Growth Corridor, Hassan",
            description: "Strategically situated residential layout offering direct highway connectivity, landscaped avenues, 24/7 security, and exceptional capital appreciation.",
            image: "images/resource/project1-2.jpg",
            photos: [
                { id: "pc-p1", src: "images/resource/project1-2.jpg", caption: "Hoysala Prime City Layout - BM Road Frontage" },
                { id: "pc-p2", src: "images/resource/project-h1-2.jpg", caption: "Highway Connectivity & Commercial Plots" },
                { id: "pc-p3", src: "images/resource/project1-1.jpg", caption: "Underground Drainage & 24/7 Water Supply" }
            ],
            detailsUrl: "page-project-details.html",
            specs: [
                { label: "Plot Sizes", val: "30×40, 30×50, Custom Villa Plots" },
                { label: "Approvals", val: "DTCP Approved & Clear Marketable Title" },
                { label: "Amenities", val: "24/7 Water, Electricity & Avenue Parks" },
                { label: "Bank Financing", val: "Fast Loan Approval & Flexible EMI" }
            ],
            documents: [
                { name: "DTCP Final Approval Order", desc: "Statutory town planning sanctioned layout", status: "Approved" },
                { name: "DC Conversion Order", desc: "Full statutory residential land conversion", status: "Sanctioned" },
                { name: "Mother Deed & Chain Documents", desc: "Complete 30-year ownership verified record", status: "100% Clear Title" },
                { name: "Encumbrance Certificate (EC)", desc: "Nil encumbrance verification report", status: "Available" },
                { name: "Nationalized Bank Sanctions", desc: "Pre-approved for fast loan disbursements", status: "Approved" },
                { name: "Khata Documentation", desc: "Ready for immediate registry & transfer", status: "Ready" }
            ],
            createdAt: "2026-11-22T10:00:00.000Z"
        },
        {
            id: "serene-meadows",
            category: "ongoing",
            title: "Hoysala Serene Meadows",
            tag: "High-Growth Investment",
            location: "Ring Road Bypass, Hassan",
            description: "An exclusive residential sanctuary designed for peaceful family living, lush green surroundings, and maximum long-term investment value.",
            image: "images/resource/project1-3.jpg",
            photos: [
                { id: "sm-p1", src: "images/resource/project1-3.jpg", caption: "Hoysala Serene Meadows - Green Sanctuary" },
                { id: "sm-p2", src: "images/resource/project-h1-3.jpg", caption: "Tree-Lined Boulevards & Kids Play Zone" },
                { id: "sm-p3", src: "images/resource/about1-2.jpg", caption: "Peaceful Residential Living Environment" }
            ],
            detailsUrl: "page-project-details.html",
            specs: [
                { label: "Plot Sizes", val: "30×40, 30×50, 40×60 & Corner Sites" },
                { label: "Approvals", val: "100% DC Converted with Legal Opinion" },
                { label: "Amenities", val: "Tree-Lined Boulevards & Kids Play Zone" },
                { label: "Bank Financing", val: "Up to 80% Loan Assistance" }
            ],
            documents: [
                { name: "DC Conversion Certificate", desc: "Official Deputy Commissioner conversion order", status: "Approved" },
                { name: "Legal Title Opinion", desc: "Certified title report from Senior Property Advocate", status: "100% Clear Title" },
                { name: "Approved Master Layout Plan", desc: "Sanctioned layout with reserved parks & civic amenities", status: "Sanctioned" },
                { name: "Encumbrance Certificate (Form 15)", desc: "Free from all liabilities and litigation", status: "Available" },
                { name: "Bank Loan Tie-Ups", desc: "Low-interest plot and construction financing", status: "Approved" },
                { name: "Registration Clearance", desc: "Immediate khata transfer and registry assistance", status: "Ready" }
            ],
            createdAt: "2026-11-24T10:00:00.000Z"
        },
        {
            id: "emerald-park",
            category: "upcoming",
            title: "Hoysala Emerald Park",
            tag: "Upcoming Launch",
            location: "Belur Road Corridor, Hassan",
            description: "Thoughtfully planned eco-friendly plotted community featuring wide avenues, landscaped parks, and underground utilities near Belur Road.",
            image: "images/resource/project1-4.jpg",
            photos: [
                { id: "ep-p1", src: "images/resource/project1-4.jpg", caption: "Hoysala Emerald Park - Belur Road Master Plan" },
                { id: "ep-p2", src: "images/resource/project-h1-3.jpg", caption: "Proposed Eco-Friendly Avenue Parks" },
                { id: "ep-p3", src: "images/resource/wcu1-1.jpg", caption: "Planned Underground Utility Infrastructure" }
            ],
            detailsUrl: "page-project-details.html",
            specs: [
                { label: "Plot Sizes", val: "30×40, 30×50 & Corner Plots" },
                { label: "Status", val: "Pre-Launch / Approvals Under Process" },
                { label: "Infrastructure", val: "Planned 40ft Roads, UGD & Parks" },
                { label: "Booking", val: "Early-Bird Priority Registration Open" }
            ],
            documents: [
                { name: "Land Acquisition & Ownership Verification", desc: "Clear 30-year title scrutiny completed by senior advocate", status: "Verified" },
                { name: "DC Conversion Filing", desc: "Conversion application submitted & cleared for residential zone", status: "In Progress" },
                { name: "Preliminary Master Layout Plan", desc: "Draft layout blueprint available for pre-launch preview", status: "Draft Ready" }
            ],
            createdAt: "2026-12-01T10:00:00.000Z"
        },
        {
            id: "royal-avenue",
            category: "upcoming",
            title: "Hoysala Royal Avenue",
            tag: "Pre-Launch",
            location: "NH-75 Bengaluru Highway, Hassan",
            description: "Prime highway-facing residential and commercial villa plots designed for rapid capital growth and seamless connectivity to Bengaluru.",
            image: "images/resource/project-h1-1.jpg",
            photos: [
                { id: "ra-p1", src: "images/resource/project-h1-1.jpg", caption: "Hoysala Royal Avenue - NH-75 Highway Frontage" },
                { id: "ra-p2", src: "images/resource/project1-2.jpg", caption: "Commercial & Villa Plot Corridors" },
                { id: "ra-p3", src: "images/resource/about1-1.jpg", caption: "Modern Gated Community Entrance" }
            ],
            detailsUrl: "page-project-details.html",
            specs: [
                { label: "Plot Sizes", val: "30×40, 40×60 & Highway Commercial" },
                { label: "Status", val: "Pre-Launch Priority Allotment" },
                { label: "Infrastructure", val: "Highway Access, Avenue Lighting & UGD" },
                { label: "Booking", val: "Priority Interest Registration" }
            ],
            documents: [
                { name: "Mother Deed & Title Report", desc: "Complete ownership chain verified free of encumbrances", status: "100% Clear" },
                { name: "DTCP Layout Submission", desc: "Statutory town planning layout plan under final review", status: "In Progress" },
                { name: "Pre-Launch Brochure & Zone Map", desc: "Highway corridor growth forecast and plot sizing plan", status: "Available" }
            ],
            createdAt: "2026-12-02T10:00:00.000Z"
        },
        {
            id: "heritage-greens",
            category: "upcoming",
            title: "Hoysala Heritage Greens",
            tag: "Coming Soon",
            location: "Mysuru Road Extension, Hassan",
            description: "Expansive serene gated layout crafted for modern family homes with clubhouse amenities, 24/7 security, and clear statutory approvals.",
            image: "images/resource/project-h1-2.jpg",
            photos: [
                { id: "hg-p1", src: "images/resource/project-h1-2.jpg", caption: "Hoysala Heritage Greens - Mysuru Road Extension" },
                { id: "hg-p2", src: "images/resource/project1-3.jpg", caption: "Proposed Clubhouse & Landscaped Gardens" },
                { id: "hg-p3", src: "images/resource/project1-4.jpg", caption: "High-Growth Plotted Residential Zone" }
            ],
            detailsUrl: "page-project-details.html",
            specs: [
                { label: "Plot Sizes", val: "30×40, 30×50 & Villa Enclave Plots" },
                { label: "Status", val: "Upcoming Gated Development" },
                { label: "Infrastructure", val: "Clubhouse Zone, Parks & 24/7 Security" },
                { label: "Booking", val: "Pre-Launch Updates Open" }
            ],
            documents: [
                { name: "Title Scrutiny Certificate", desc: "Legal due diligence and agricultural-to-residential clearance", status: "Verified" },
                { name: "Survey & Boundary Demarcation", desc: "Official revenue survey sketch and layout alignment", status: "Completed" },
                { name: "Pre-Launch Expression of Interest", desc: "Reserve priority selection ahead of official launch", status: "Open" }
            ],
            createdAt: "2026-12-03T10:00:00.000Z"
        }
    ];

    const DEFAULT_ALBUMS = [
        {
            id: "album-green-enclave",
            name: "Hoysala Green Enclave",
            subtitle: "Vidhya Nagar, Hassan · Ready for Registration",
            description: "Site visuals showcasing wide asphalt avenues, gated entrance, and residential plot demarcation.",
            photos: [
                { id: "ph-ge-1", src: "images/resource/project1-1.jpg", caption: "Main Layout Elevation & Entrance" },
                { id: "ph-ge-2", src: "images/resource/project-h1-1.jpg", caption: "Developed Residential Avenue" },
                { id: "ph-ge-3", src: "images/resource/about1-1.jpg", caption: "Ready-to-Build Villa Plots" }
            ],
            createdAt: "2026-11-25T10:00:00.000Z"
        },
        {
            id: "album-prime-city",
            name: "Hoysala Prime City Layout",
            subtitle: "BM Road Growth Corridor, Hassan",
            description: "High-connectivity residential community photos featuring paved roads, utilities, and landscaped zones.",
            photos: [
                { id: "ph-pc-1", src: "images/resource/project1-2.jpg", caption: "Modern Layout Infrastructure" },
                { id: "ph-pc-2", src: "images/resource/project-h1-2.jpg", caption: "BM Road Corridor View" },
                { id: "ph-pc-3", src: "images/resource/wcu1-1.jpg", caption: "Civic Amenities & Green Park" }
            ],
            createdAt: "2026-11-26T10:00:00.000Z"
        },
        {
            id: "album-serene-meadows",
            name: "Hoysala Serene Meadows",
            subtitle: "Ring Road Bypass, Hassan",
            description: "Tree-lined boulevards, corner residential plots, and upcoming development landmarks.",
            photos: [
                { id: "ph-sm-1", src: "images/resource/project1-3.jpg", caption: "Serene Residential Zone" },
                { id: "ph-sm-2", src: "images/resource/project1-4.jpg", caption: "Upcoming Phase Expansion" },
                { id: "ph-sm-3", src: "images/resource/project-h1-3.jpg", caption: "Landscaped Boulevard & Streetlights" }
            ],
            createdAt: "2026-11-27T10:00:00.000Z"
        }
    ];

    const DEFAULT_CONTACTS = [
        {
            id: "INQ-1001",
            name: "Rajesh Gowda",
            email: "rajesh.gowda@example.com",
            phone: "+91 98450 11223",
            subject: "30x40 Plot Inquiry - Hoysala Green Enclave",
            message: "Looking for an east-facing 30x40 residential plot near Vidhya Nagar. Please share pricing and schedule a site visit this Saturday.",
            source: "Contact Page",
            status: "New",
            submittedAt: "2026-12-03T11:30:00.000Z"
        },
        {
            id: "INQ-1002",
            name: "Ananya Sharma",
            email: "ananya.s@example.com",
            phone: "+91 99001 44556",
            subject: "Bank Loan & DC Conversion Documents",
            message: "Interested in Hoysala Prime City Layout. Can you share SBI loan approval details and layout blueprint?",
            source: "Home Page",
            status: "Contacted",
            submittedAt: "2026-12-02T16:15:00.000Z"
        }
    ];

    const DEFAULT_TESTIMONIALS = [
        {
            id: "testi-tina-brown",
            name: "Raghavendra K",
            location: "Vidhya Nagar, Hassan",
            rating: 5,
            image: "images/resource/testi1-1.jpg",
            review: "Transparent documentation and smooth registration! Hoysala Prime Properties made our plot investment completely stress-free.",
            createdAt: "2026-12-01T10:00:00.000Z"
        },
        {
            id: "testi-joan-cooper",
            name: "Meenakshi Shetty",
            location: "BM Road, Hassan",
            rating: 5,
            image: "images/resource/testi1-2.jpg",
            review: "Clear titles, DC conversion papers verified upfront, and genuine guidance from site visit to registration. Highly trusted!",
            createdAt: "2026-12-02T10:00:00.000Z"
        },
        {
            id: "testi-david-smith",
            name: "Karthik Nair",
            location: "Bengaluru",
            rating: 5,
            image: "images/resource/testi1-3.jpg",
            review: "Invested in Hoysala Green Enclave after seeing their layout quality and legal clarity. Great long-term appreciation potential!",
            createdAt: "2026-12-03T10:00:00.000Z"
        }
    ];

    // Local Cache Utilities
    function safeRead(key, fallback) {
        try {
            const raw = window.localStorage.getItem(key);
            if (!raw) {
                const clone = JSON.parse(JSON.stringify(fallback));
                window.localStorage.setItem(key, JSON.stringify(clone));
                return clone;
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : JSON.parse(JSON.stringify(fallback));
        } catch (err) {
            return JSON.parse(JSON.stringify(fallback));
        }
    }

    function safeWrite(key, data) {
        try {
            window.localStorage.setItem(key, JSON.stringify(data));
            return { ok: true };
        } catch (err) {
            return {
                ok: false,
                error: "Browser local cache quota exceeded. Try fewer or smaller uploaded photos."
            };
        }
    }

    function slugify(str) {
        return String(str || "item")
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "") || "item";
    }

    function sortByDateDesc(list, field) {
        return list.slice().sort((a, b) => {
            const da = Date.parse(a[field] || a.createdAt || 0) || 0;
            const db = Date.parse(b[field] || b.createdAt || 0) || 0;
            return db - da;
        });
    }

    // Event Subscribers
    const subscribers = [];
    const statusListeners = [];

    function notifySubscribers(sourceTag) {
        subscribers.forEach(fn => {
            try { fn(sourceTag); } catch (e) {}
        });
        try {
            window.dispatchEvent(new CustomEvent("hpp-store-updated", { detail: { source: sourceTag } }));
        } catch (e) {}
    }

    // Firebase Firestore Engine
    let firestoreDb = null;
    let firebaseStatus = {
        mode: "local", // "local" | "connecting" | "connected" | "error"
        projectId: (window.HPP_FIREBASE_CONFIG && window.HPP_FIREBASE_CONFIG.projectId) || "hoysala-prime",
        message: "Firebase config pending (using local cache)"
    };
    let activeUnsubs = [];

    function updateFirebaseStatus(patch) {
        firebaseStatus = Object.assign({}, firebaseStatus, patch);
        statusListeners.forEach(fn => {
            try { fn(firebaseStatus); } catch (e) {}
        });
        try {
            window.dispatchEvent(new CustomEvent("hpp-firebase-status", { detail: firebaseStatus }));
        } catch (e) {}
    }

    function isConfigValid(cfg) {
        return Boolean(
            cfg &&
            cfg.apiKey &&
            cfg.projectId &&
            !String(cfg.apiKey).includes("YOUR_API_KEY") &&
            !String(cfg.appId || "").includes("YOUR_APP_ID")
        );
    }

    function cleanupListeners() {
        activeUnsubs.forEach(unsub => {
            try { if (typeof unsub === "function") unsub(); } catch (e) {}
        });
        activeUnsubs = [];
    }

    async function seedCollectionIfEmpty(collectionName, items) {
        if (!firestoreDb) return;
        const snap = await firestoreDb.collection(collectionName).limit(1).get();
        if (snap.empty && Array.isArray(items) && items.length) {
            const batch = firestoreDb.batch();
            items.forEach(item => {
                const ref = firestoreDb.collection(collectionName).doc(String(item.id));
                batch.set(ref, item);
            });
            await batch.commit();
        }
    }

    function initFirebaseRealtime(customConfig) {
        const cfg = customConfig || window.HPP_FIREBASE_CONFIG;
        if (!isConfigValid(cfg)) {
            updateFirebaseStatus({
                mode: "local",
                projectId: (cfg && cfg.projectId) || "hoysala-prime",
                message: "Add Firebase Web Config to sync live with Cloud Firestore"
            });
            return false;
        }

        if (typeof window.firebase === "undefined" || !window.firebase.firestore) {
            updateFirebaseStatus({
                mode: "error",
                projectId: cfg.projectId,
                message: "Firebase SDK scripts not loaded"
            });
            return false;
        }

        try {
            cleanupListeners();
            let app;
            const existing = (window.firebase.apps || []).find(a => a.name === "[DEFAULT]");
            if (existing) {
                app = existing;
            } else {
                app = window.firebase.initializeApp(cfg);
            }
            firestoreDb = app.firestore();
            updateFirebaseStatus({
                mode: "connecting",
                projectId: cfg.projectId,
                message: "Connecting to Cloud Firestore..."
            });

            // Listener 1: Projects (Ongoing & Upcoming)
            const unsubProjects = firestoreDb.collection(COLLECTIONS.PROJECTS).onSnapshot(
                async snapshot => {
                    if (snapshot.empty) {
                        try {
                            await seedCollectionIfEmpty(COLLECTIONS.PROJECTS, safeRead(STORAGE_KEYS.PROJECTS, DEFAULT_PROJECTS));
                            return;
                        } catch (seedErr) {
                            console.warn("Firestore project seed skipped:", seedErr);
                        }
                    }
                    const items = snapshot.docs.map(doc => Object.assign({ id: doc.id }, doc.data()));
                    if (items.length) {
                        safeWrite(STORAGE_KEYS.PROJECTS, sortByDateDesc(items, "createdAt"));
                    } else {
                        safeWrite(STORAGE_KEYS.PROJECTS, []);
                    }
                    updateFirebaseStatus({
                        mode: "connected",
                        projectId: cfg.projectId,
                        message: "Live Realtime Sync Active (" + cfg.projectId + ")"
                    });
                    notifySubscribers("projects");
                },
                err => {
                    console.error("Firestore projects listener error:", err);
                    updateFirebaseStatus({
                        mode: "error",
                        projectId: cfg.projectId,
                        message: err.code === "permission-denied"
                            ? "Permission Denied: Publish open/valid Firestore Rules in Firebase Console"
                            : (err.message || "Firestore connection error")
                    });
                }
            );

            // Listener 2: Gallery Albums
            const unsubAlbums = firestoreDb.collection(COLLECTIONS.ALBUMS).onSnapshot(
                async snapshot => {
                    if (snapshot.empty) {
                        try {
                            await seedCollectionIfEmpty(COLLECTIONS.ALBUMS, safeRead(STORAGE_KEYS.ALBUMS, DEFAULT_ALBUMS));
                            return;
                        } catch (seedErr) {}
                    }
                    const items = snapshot.docs.map(doc => Object.assign({ id: doc.id }, doc.data()));
                    safeWrite(STORAGE_KEYS.ALBUMS, sortByDateDesc(items, "createdAt"));
                    notifySubscribers("albums");
                },
                err => console.warn("Firestore albums listener error:", err)
            );

            // Listener 3: Contact Reports
            const unsubContacts = firestoreDb.collection(COLLECTIONS.CONTACTS).onSnapshot(
                async snapshot => {
                    if (snapshot.empty) {
                        try {
                            await seedCollectionIfEmpty(COLLECTIONS.CONTACTS, safeRead(STORAGE_KEYS.CONTACTS, DEFAULT_CONTACTS));
                            return;
                        } catch (seedErr) {}
                    }
                    const items = snapshot.docs.map(doc => Object.assign({ id: doc.id }, doc.data()));
                    safeWrite(STORAGE_KEYS.CONTACTS, sortByDateDesc(items, "submittedAt"));
                    notifySubscribers("contacts");
                },
                err => console.warn("Firestore contacts listener error:", err)
            );

            // Listener 4: Testimonials
            const unsubTestimonials = firestoreDb.collection(COLLECTIONS.TESTIMONIALS).onSnapshot(
                async snapshot => {
                    if (snapshot.empty) {
                        try {
                            await seedCollectionIfEmpty(COLLECTIONS.TESTIMONIALS, safeRead(STORAGE_KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS));
                            return;
                        } catch (seedErr) {}
                    }
                    const items = snapshot.docs.map(doc => Object.assign({ id: doc.id }, doc.data()));
                    safeWrite(STORAGE_KEYS.TESTIMONIALS, sortByDateDesc(items, "createdAt"));
                    notifySubscribers("testimonials");
                },
                err => console.warn("Firestore testimonials listener error:", err)
            );

            activeUnsubs.push(unsubProjects, unsubAlbums, unsubContacts, unsubTestimonials);
            return true;
        } catch (err) {
            console.error("Firebase init failed:", err);
            updateFirebaseStatus({
                mode: "error",
                projectId: (cfg && cfg.projectId) || "hoysala-prime",
                message: err.message || "Failed to initialize Firebase"
            });
            return false;
        }
    }

    async function setFirebaseConfigOverride(cfgObj) {
        if (!isConfigValid(cfgObj)) {
            return { ok: false, error: "Invalid Firebase Config. Ensure apiKey, projectId, and appId are provided." };
        }
        try {
            window.localStorage.setItem(STORAGE_KEYS.FB_CONFIG_OVERRIDE, JSON.stringify(cfgObj));
            window.HPP_FIREBASE_CONFIG = cfgObj;
            // Re-init if already initialized with a different config
            if (window.firebase && window.firebase.apps && window.firebase.apps.length) {
                try {
                    await window.firebase.app().delete();
                    firestoreDb = null;
                } catch (e) {}
            }
            const ok = initFirebaseRealtime(cfgObj);
            return ok ? { ok: true } : { ok: false, error: firebaseStatus.message };
        } catch (err) {
            return { ok: false, error: err.message };
        }
    }

    async function syncLocalToFirestore() {
        if (!firestoreDb) {
            return { ok: false, error: "Firebase is not connected yet." };
        }
        try {
            const projects = getProjects();
            const albums = getAlbums();
            const contacts = getContacts();
            const testimonials = getTestimonials();

            const batch = firestoreDb.batch();
            projects.forEach(p => batch.set(firestoreDb.collection(COLLECTIONS.PROJECTS).doc(String(p.id)), p));
            albums.forEach(a => batch.set(firestoreDb.collection(COLLECTIONS.ALBUMS).doc(String(a.id)), a));
            contacts.forEach(c => batch.set(firestoreDb.collection(COLLECTIONS.CONTACTS).doc(String(c.id)), c));
            testimonials.forEach(t => batch.set(firestoreDb.collection(COLLECTIONS.TESTIMONIALS).doc(String(t.id)), t));
            await batch.commit();
            return { ok: true };
        } catch (err) {
            return {
                ok: false,
                error: err.code === "permission-denied"
                    ? "Permission Denied by Firestore Rules. Please check Rules tab in Firebase Console."
                    : err.message
            };
        }
    }

    async function cloudSet(collectionName, docId, dataObj) {
        if (!firestoreDb) return { ok: true, cloud: false };
        const byteSize = new Blob([JSON.stringify(dataObj)]).size;
        if (byteSize > 950000) {
            return { ok: false, error: "Document size exceeds Firestore 1MB limit. Please remove a few photos or upload smaller images." };
        }
        try {
            await firestoreDb.collection(collectionName).doc(String(docId)).set(dataObj);
            return { ok: true, cloud: true };
        } catch (err) {
            return {
                ok: false,
                error: err.code === "permission-denied"
                    ? "Firestore Permission Denied: Please update your Firestore Security Rules in Firebase Console."
                    : ("Firestore save failed: " + err.message)
            };
        }
    }

    async function cloudDelete(collectionName, docId) {
        if (!firestoreDb) return { ok: true, cloud: false };
        try {
            await firestoreDb.collection(collectionName).doc(String(docId)).delete();
            return { ok: true, cloud: true };
        } catch (err) {
            return { ok: false, error: "Firestore delete failed: " + err.message };
        }
    }

    // Projects API
    function getProjects(category) {
        const list = safeRead(STORAGE_KEYS.PROJECTS, DEFAULT_PROJECTS).map(p => {
            if (!Array.isArray(p.photos) || !p.photos.length) {
                const def = DEFAULT_PROJECTS.find(d => d.id === p.id);
                p.photos = def && def.photos
                    ? JSON.parse(JSON.stringify(def.photos))
                    : [{ id: "cover-" + p.id, src: p.image || "images/resource/project1-1.jpg", caption: p.title }];
            }
            return p;
        });
        if (!category || category === "all") return list;
        return list.filter(p => p.category === category);
    }

    function getProjectById(id) {
        return getProjects().find(p => p.id === id) || null;
    }

    async function saveProject(projectInput) {
        const list = getProjects();
        const now = new Date().toISOString();
        const cleanTitle = (projectInput.title || "").trim();
        if (!cleanTitle) return { ok: false, error: "Project title is required." };

        const coverImg = projectInput.image || "images/resource/project1-1.jpg";
        const normalizedPhotos = Array.isArray(projectInput.photos) && projectInput.photos.length
            ? projectInput.photos.map((ph, i) => ({
                id: ph.id || ("ph-" + Date.now().toString(36) + "-" + i),
                src: ph.src,
                caption: (ph.caption || cleanTitle).trim()
            }))
            : [{ id: "cover-" + Date.now().toString(36), src: coverImg, caption: cleanTitle }];

        let targetProject;
        if (projectInput.id) {
            const idx = list.findIndex(p => p.id === projectInput.id);
            if (idx !== -1) {
                const updatedPhotos = Array.isArray(projectInput.photos) ? normalizedPhotos : list[idx].photos;
                list[idx] = Object.assign({}, list[idx], projectInput, {
                    photos: updatedPhotos,
                    updatedAt: now
                });
                targetProject = list[idx];
            }
        }

        if (!targetProject) {
            const newId = slugify(cleanTitle) + "-" + Date.now().toString(36).slice(-4);
            targetProject = {
                id: newId,
                category: projectInput.category === "upcoming" ? "upcoming" : "ongoing",
                title: cleanTitle,
                tag: (projectInput.tag || "New Launch").trim(),
                location: (projectInput.location || "Hassan, Karnataka").trim(),
                description: (projectInput.description || "").trim(),
                image: coverImg,
                photos: normalizedPhotos,
                detailsUrl: "page-project-details.html",
                specs: Array.isArray(projectInput.specs) && projectInput.specs.length ? projectInput.specs : [
                    { label: "Plot Sizes", val: "30×40, 30×50, 40×60" },
                    { label: "Approvals", val: "100% DC Converted & DTCP Approved" }
                ],
                documents: Array.isArray(projectInput.documents) && projectInput.documents.length ? projectInput.documents : [
                    { name: "DC Conversion Order", desc: "Certified residential land conversion", status: "Verified" },
                    { name: "Clear Marketable Title", desc: "Legal advocate verified title report", status: "100% Clear" }
                ],
                createdAt: now
            };
            list.unshift(targetProject);
        }

        const cloudRes = await cloudSet(COLLECTIONS.PROJECTS, targetProject.id, targetProject);
        if (!cloudRes.ok) return cloudRes;

        safeWrite(STORAGE_KEYS.PROJECTS, list);
        notifySubscribers("projects");
        return { ok: true, project: targetProject, cloud: cloudRes.cloud };
    }

    async function deleteProject(id) {
        const cloudRes = await cloudDelete(COLLECTIONS.PROJECTS, id);
        if (!cloudRes.ok) return cloudRes;

        const list = getProjects().filter(p => p.id !== id);
        safeWrite(STORAGE_KEYS.PROJECTS, list);
        notifySubscribers("projects");
        return { ok: true, cloud: cloudRes.cloud };
    }

    // Gallery Albums API
    function getAlbums() {
        return safeRead(STORAGE_KEYS.ALBUMS, DEFAULT_ALBUMS);
    }

    function getAlbumById(id) {
        return getAlbums().find(a => a.id === id) || null;
    }

    async function saveAlbum(albumInput) {
        const albums = getAlbums();
        const name = (albumInput.name || "").trim();
        if (!name) return { ok: false, error: "Album name is required." };

        let targetAlbum;
        if (albumInput.id) {
            const idx = albums.findIndex(a => a.id === albumInput.id);
            if (idx !== -1) {
                albums[idx].name = name;
                albums[idx].subtitle = (albumInput.subtitle || "").trim();
                albums[idx].description = (albumInput.description || "").trim();
                targetAlbum = albums[idx];
            }
        }

        if (!targetAlbum) {
            targetAlbum = {
                id: "album-" + slugify(name) + "-" + Date.now().toString(36).slice(-4),
                name: name,
                subtitle: (albumInput.subtitle || "Hoysala Prime Properties").trim(),
                description: (albumInput.description || "").trim(),
                photos: Array.isArray(albumInput.photos) ? albumInput.photos : [],
                createdAt: new Date().toISOString()
            };
            albums.unshift(targetAlbum);
        }

        const cloudRes = await cloudSet(COLLECTIONS.ALBUMS, targetAlbum.id, targetAlbum);
        if (!cloudRes.ok) return cloudRes;

        safeWrite(STORAGE_KEYS.ALBUMS, albums);
        notifySubscribers("albums");
        return { ok: true, album: targetAlbum, cloud: cloudRes.cloud };
    }

    async function deleteAlbum(albumId) {
        const cloudRes = await cloudDelete(COLLECTIONS.ALBUMS, albumId);
        if (!cloudRes.ok) return cloudRes;

        const albums = getAlbums().filter(a => a.id !== albumId);
        safeWrite(STORAGE_KEYS.ALBUMS, albums);
        notifySubscribers("albums");
        return { ok: true, cloud: cloudRes.cloud };
    }

    async function addPhotoToAlbum(albumId, photoObj) {
        const albums = getAlbums();
        const idx = albums.findIndex(a => a.id === albumId);
        if (idx === -1) return { ok: false, error: "Selected album not found." };
        if (!photoObj || !photoObj.src) return { ok: false, error: "Photo image is required." };

        const newPhoto = {
            id: "ph-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
            src: photoObj.src,
            caption: (photoObj.caption || albums[idx].name).trim(),
            addedAt: new Date().toISOString()
        };

        albums[idx].photos = albums[idx].photos || [];
        albums[idx].photos.unshift(newPhoto);

        const cloudRes = await cloudSet(COLLECTIONS.ALBUMS, albums[idx].id, albums[idx]);
        if (!cloudRes.ok) return cloudRes;

        safeWrite(STORAGE_KEYS.ALBUMS, albums);
        notifySubscribers("albums");
        return { ok: true, photo: newPhoto, album: albums[idx], cloud: cloudRes.cloud };
    }

    async function deletePhotoFromAlbum(albumId, photoId) {
        const albums = getAlbums();
        const idx = albums.findIndex(a => a.id === albumId);
        if (idx === -1) return { ok: false, error: "Album not found." };

        albums[idx].photos = (albums[idx].photos || []).filter(ph => ph.id !== photoId);

        const cloudRes = await cloudSet(COLLECTIONS.ALBUMS, albums[idx].id, albums[idx]);
        if (!cloudRes.ok) return cloudRes;

        safeWrite(STORAGE_KEYS.ALBUMS, albums);
        notifySubscribers("albums");
        return { ok: true, cloud: cloudRes.cloud };
    }

    // Contact Reports API
    function getContacts() {
        return safeRead(STORAGE_KEYS.CONTACTS, DEFAULT_CONTACTS);
    }

    async function addContact(contactInput) {
        const list = getContacts();
        const newEntry = {
            id: "INQ-" + (1001 + list.length + Math.floor(Math.random() * 90)) + "-" + Date.now().toString(36).slice(-2).toUpperCase(),
            name: (contactInput.name || "Visitor").trim(),
            email: (contactInput.email || "").trim(),
            phone: (contactInput.phone || "").trim(),
            city: (contactInput.city || "").trim(),
            propertyType: (contactInput.propertyType || "").trim(),
            plotSize: (contactInput.plotSize || "").trim(),
            budget: (contactInput.budget || "").trim(),
            subject: (contactInput.subject || "General Inquiry").trim(),
            message: (contactInput.message || "").trim(),
            source: contactInput.source || "Website Form",
            status: "New",
            submittedAt: new Date().toISOString()
        };

        const cloudRes = await cloudSet(COLLECTIONS.CONTACTS, newEntry.id, newEntry);
        if (!cloudRes.ok) return cloudRes;

        list.unshift(newEntry);
        safeWrite(STORAGE_KEYS.CONTACTS, list);
        notifySubscribers("contacts");
        return { ok: true, entry: newEntry, cloud: cloudRes.cloud };
    }

    async function updateContactStatus(id, status) {
        const list = getContacts();
        const idx = list.findIndex(c => c.id === id);
        if (idx === -1) return { ok: false, error: "Inquiry not found." };
        list[idx].status = status;

        const cloudRes = await cloudSet(COLLECTIONS.CONTACTS, id, list[idx]);
        if (!cloudRes.ok) return cloudRes;

        safeWrite(STORAGE_KEYS.CONTACTS, list);
        notifySubscribers("contacts");
        return { ok: true, cloud: cloudRes.cloud };
    }

    async function deleteContact(id) {
        const cloudRes = await cloudDelete(COLLECTIONS.CONTACTS, id);
        if (!cloudRes.ok) return cloudRes;

        const list = getContacts().filter(c => c.id !== id);
        safeWrite(STORAGE_KEYS.CONTACTS, list);
        notifySubscribers("contacts");
        return { ok: true, cloud: cloudRes.cloud };
    }

    // Testimonials API (130-char max review, 1-5 star ratings)
    function getTestimonials() {
        return sortByDateDesc(safeRead(STORAGE_KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS), "createdAt");
    }

    function getTestimonialById(id) {
        return getTestimonials().find(t => t.id === id) || null;
    }

    async function saveTestimonial(input) {
        const cleanName = (input.name || "").trim();
        const cleanLocation = (input.location || "").trim();
        const cleanReview = (input.review || "").trim();
        const parsedRating = Math.max(1, Math.min(5, parseInt(input.rating, 10) || 5));

        if (!cleanName) return { ok: false, error: "Customer name is required." };
        if (!cleanLocation) return { ok: false, error: "Location is required." };
        if (!cleanReview) return { ok: false, error: "Review text is required." };
        if (cleanReview.length > 130) {
            return { ok: false, error: "Review must be 130 characters or less (currently " + cleanReview.length + ")." };
        }

        const list = getTestimonials();
        const now = new Date().toISOString();
        const idx = input.id ? list.findIndex(t => t.id === input.id) : -1;

        let item;
        if (idx >= 0) {
            item = Object.assign({}, list[idx], {
                name: cleanName,
                location: cleanLocation,
                rating: parsedRating,
                review: cleanReview.slice(0, 130),
                image: input.image || list[idx].image || "images/resource/testi1-1.jpg",
                updatedAt: now
            });
            list[idx] = item;
        } else {
            const newId = "testi-" + slugify(cleanName) + "-" + Date.now().toString(36).slice(-4);
            item = {
                id: newId,
                name: cleanName,
                location: cleanLocation,
                rating: parsedRating,
                review: cleanReview.slice(0, 130),
                image: input.image || "images/resource/testi1-1.jpg",
                createdAt: now
            };
            list.unshift(item);
        }

        const cloudRes = await cloudSet(COLLECTIONS.TESTIMONIALS, item.id, item);
        if (!cloudRes.ok) return cloudRes;

        const res = safeWrite(STORAGE_KEYS.TESTIMONIALS, list);
        if (!res.ok) return res;
        notifySubscribers("testimonials");
        return { ok: true, testimonial: item, cloud: cloudRes.cloud };
    }

    async function deleteTestimonial(id) {
        const cloudRes = await cloudDelete(COLLECTIONS.TESTIMONIALS, id);
        if (!cloudRes.ok) return cloudRes;

        const list = getTestimonials().filter(t => t.id !== id);
        safeWrite(STORAGE_KEYS.TESTIMONIALS, list);
        notifySubscribers("testimonials");
        return { ok: true, cloud: cloudRes.cloud };
    }

    async function resetAllToDefaults() {
        safeWrite(STORAGE_KEYS.PROJECTS, DEFAULT_PROJECTS);
        safeWrite(STORAGE_KEYS.ALBUMS, DEFAULT_ALBUMS);
        safeWrite(STORAGE_KEYS.CONTACTS, DEFAULT_CONTACTS);
        safeWrite(STORAGE_KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS);
        if (firestoreDb) {
            await syncLocalToFirestore();
        }
        notifySubscribers("reset");
    }

    // Image Compressor Utility (keeps photos compact so multiple photos fit well inside Firestore 1MB doc limit)
    function compressImageFile(file, maxWidth, quality) {
        maxWidth = maxWidth || 850;
        quality = quality || 0.72;
        return new Promise((resolve, reject) => {
            if (!file || !file.type || !file.type.startsWith("image/")) {
                reject(new Error("Please choose a valid image file."));
                return;
            }
            const reader = new FileReader();
            reader.onload = function (e) {
                const img = new Image();
                img.onload = function () {
                    let w = img.width;
                    let h = img.height;
                    if (w > maxWidth) {
                        h = Math.round((h * maxWidth) / w);
                        w = maxWidth;
                    }
                    const canvas = document.createElement("canvas");
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext("2d");
                    ctx.drawImage(img, 0, 0, w, h);
                    resolve(canvas.toDataURL("image/jpeg", quality));
                };
                img.onerror = function () {
                    reject(new Error("Could not process image file."));
                };
                img.src = e.target.result;
            };
            reader.onerror = function () {
                reject(new Error("Could not read image file."));
            };
            reader.readAsDataURL(file);
        });
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function renderProjectCards(containerId, category) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const projects = getProjects(category);
        if (!projects.length) {
            container.innerHTML = `
                <div class="col-12 text-center py-5">
                    <div class="p-4 bg-white rounded-4 border" style="max-width: 520px; margin: 0 auto;">
                        <i class="fa-solid fa-building mb-2" style="font-size: 32px; color: #dfbb42;"></i>
                        <h4 class="h5 fw-bold mb-2">No ${category === "upcoming" ? "Upcoming" : "Ongoing"} Projects Added Yet</h4>
                        <p class="text-muted mb-0" style="font-size: 14px;">New projects added from the Admin Dashboard will appear here automatically.</p>
                    </div>
                </div>
            `;
            return;
        }

        container.innerHTML = projects.map((p, idx) => {
            const delay = ((idx % 3) + 1) * 0.1;
            const waPrefix = p.category === "upcoming" ? "upcoming " : "";
            const waText = encodeURIComponent(`Hello Hoysala Prime Properties, I would like to book a site visit for ${waPrefix}${p.title}.`);
            const detailLink = `page-project-details.html?id=${encodeURIComponent(p.id)}`;
            const photoCount = (p.photos && p.photos.length) ? p.photos.length : 1;
            return `
                <div class="col-lg-4 col-md-6 col-12">
                    <div class="hpp-project-card wow fadeInUp" data-wow-delay="${delay.toFixed(1)}s">
                        <a href="${detailLink}" class="hpp-project-thumb d-block">
                            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}">
                            <div class="hpp-project-tag">${escapeHtml(p.tag)}</div>
                            <div class="hpp-project-photo-badge"><i class="fa-solid fa-images"></i> ${photoCount} Photo${photoCount === 1 ? "" : "s"}</div>
                        </a>
                        <div class="hpp-project-body">
                            <div class="hpp-project-location">
                                <i class="fa-solid fa-location-dot"></i>
                                <span>${escapeHtml(p.location)}</span>
                            </div>
                            <div class="hpp-project-title">
                                <a href="${detailLink}">${escapeHtml(p.title)}</a>
                            </div>
                            <div class="hpp-project-desc">
                                ${escapeHtml(p.description)}
                            </div>
                            <div class="hpp-project-actions">
                                <a href="${detailLink}" class="hpp-btn-details">
                                    <span>View Project Details</span>
                                    <i class="fa-solid fa-arrow-right"></i>
                                </a>
                                <a href="https://wa.me/917899697494?text=${waText}" target="_blank" class="hpp-btn-visit">
                                    <i class="fa-solid fa-calendar-check"></i>
                                    <span>Book Site Visit</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }

    function subscribe(fn) {
        if (typeof fn === "function") subscribers.push(fn);
    }

    function onFirebaseStatusChange(fn) {
        if (typeof fn === "function") {
            statusListeners.push(fn);
            fn(firebaseStatus);
        }
    }

    function getFirebaseStatus() {
        return firebaseStatus;
    }

    // Auto-start Firebase Realtime Listeners if config is present
    initFirebaseRealtime();

    window.HPPStore = {
        getProjects: getProjects,
        getProjectById: getProjectById,
        saveProject: saveProject,
        deleteProject: deleteProject,
        getAlbums: getAlbums,
        getAlbumById: getAlbumById,
        saveAlbum: saveAlbum,
        deleteAlbum: deleteAlbum,
        addPhotoToAlbum: addPhotoToAlbum,
        deletePhotoFromAlbum: deletePhotoFromAlbum,
        getContacts: getContacts,
        addContact: addContact,
        updateContactStatus: updateContactStatus,
        deleteContact: deleteContact,
        getTestimonials: getTestimonials,
        getTestimonialById: getTestimonialById,
        saveTestimonial: saveTestimonial,
        deleteTestimonial: deleteTestimonial,
        resetAllToDefaults: resetAllToDefaults,
        compressImageFile: compressImageFile,
        escapeHtml: escapeHtml,
        renderProjectCards: renderProjectCards,
        subscribe: subscribe,
        onFirebaseStatusChange: onFirebaseStatusChange,
        getFirebaseStatus: getFirebaseStatus,
        setFirebaseConfigOverride: setFirebaseConfigOverride,
        syncLocalToFirestore: syncLocalToFirestore
    };
})(window);
