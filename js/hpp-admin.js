/**
 * Hoysala Prime Properties (HPP) - Admin Dashboard Controller
 */
(function () {
    "use strict";

    if (!window.HPPStore) {
        console.error("HPPStore is required for Admin Dashboard.");
        return;
    }

    const Store = window.HPPStore;
    const esc = Store.escapeHtml;

    let activeView = "overview";
    let selectedAlbumId = null;
    let uploadedProjectImageDataUrl = "";
    let editingProjectPhotos = [];
    let uploadedTestiImageDataUrl = "";

    // DOM Elements
    const sidebar = document.getElementById("hpp-admin-sidebar");
    const mobileToggle = document.getElementById("hpp-mobile-toggle");
    const topbarTitle = document.getElementById("topbar-title");
    const topbarSubtitle = document.getElementById("topbar-subtitle");

    const VIEW_META = {
        overview: {
            title: "Dashboard Overview",
            subtitle: "Manage projects, gallery albums & customer contact reports"
        },
        ongoing: {
            title: "Ongoing Projects",
            subtitle: "Add, edit, or update ongoing projects shown on the live website"
        },
        upcoming: {
            title: "Upcoming Projects",
            subtitle: "Manage pre-launch and upcoming projects pipeline"
        },
        gallery: {
            title: "Gallery & Albums",
            subtitle: "Create albums and upload particular photos to each album"
        },
        contacts: {
            title: "Contact Reports",
            subtitle: "Customer inquiries submitted from Home & Contact forms"
        },
        testimonials: {
            title: "Customer Testimonials",
            subtitle: "Manage reviews, 5-star ratings, customer photos & locations (max 130 chars)"
        }
    };

    function showToast(msg) {
        const toast = document.getElementById("hpp-toast");
        const toastMsg = document.getElementById("hpp-toast-msg");
        if (!toast || !toastMsg) return;
        toastMsg.textContent = msg;
        toast.classList.add("show");
        setTimeout(() => {
            toast.classList.remove("show");
        }, 2800);
    }

    function switchView(viewName) {
        if (!VIEW_META[viewName]) return;
        activeView = viewName;

        document.querySelectorAll(".hpp-admin-nav-btn[data-view]").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.view === viewName);
        });

        document.querySelectorAll(".hpp-admin-view").forEach(sec => {
            sec.classList.toggle("active", sec.id === "view-" + viewName);
        });

        topbarTitle.textContent = VIEW_META[viewName].title;
        topbarSubtitle.textContent = VIEW_META[viewName].subtitle;

        if (sidebar && sidebar.classList.contains("open")) {
            sidebar.classList.remove("open");
        }

        renderAll();
    }

    // Format ISO Date
    function formatDate(iso) {
        if (!iso) return "-";
        try {
            const d = new Date(iso);
            return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) +
                " · " + d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
        } catch (e) {
            return iso;
        }
    }

    // Update KPI Counts & Sidebar Badges
    function updateCounters() {
        const ongoing = Store.getProjects("ongoing");
        const upcoming = Store.getProjects("upcoming");
        const albums = Store.getAlbums();
        const contacts = Store.getContacts();
        const testimonials = Store.getTestimonials ? Store.getTestimonials() : [];
        const newContacts = contacts.filter(c => c.status === "New");
        const totalPhotos = albums.reduce((sum, a) => sum + ((a.photos && a.photos.length) || 0), 0);

        document.getElementById("nav-count-ongoing").textContent = ongoing.length;
        document.getElementById("nav-count-upcoming").textContent = upcoming.length;
        document.getElementById("nav-count-albums").textContent = albums.length;
        document.getElementById("nav-count-contacts").textContent = newContacts.length || contacts.length;
        const navTesti = document.getElementById("nav-count-testimonials");
        if (navTesti) navTesti.textContent = testimonials.length;

        document.getElementById("kpi-ongoing").textContent = ongoing.length;
        document.getElementById("kpi-upcoming").textContent = upcoming.length;
        document.getElementById("kpi-albums").textContent = albums.length;
        document.getElementById("kpi-photos-count").textContent = totalPhotos;
        document.getElementById("kpi-contacts").textContent = contacts.length;
        document.getElementById("kpi-contacts-new").textContent = newContacts.length;
    }

    // Render Ongoing & Upcoming Project Cards in Admin
    function renderProjectsGrid(category, containerId) {
        const grid = document.getElementById(containerId);
        if (!grid) return;

        const projects = Store.getProjects(category);
        if (!projects.length) {
            grid.innerHTML = `<div class="text-muted py-4">No ${esc(category)} projects found. Click "Add New Project" to create one.</div>`;
            return;
        }

        grid.innerHTML = projects.map(p => {
            const phCount = (p.photos && p.photos.length) ? p.photos.length : 1;
            return `
            <div class="hpp-adm-proj-card">
                <div class="hpp-adm-proj-img">
                    <img src="${esc(p.image)}" alt="${esc(p.title)}" />
                    <span class="hpp-adm-proj-badge">${esc(p.tag)}</span>
                    <span class="hpp-adm-cat-pill ${p.category}">${p.category === "ongoing" ? "Ongoing" : "Upcoming"}</span>
                </div>
                <div class="hpp-adm-proj-body">
                    <h4>${esc(p.title)}</h4>
                    <div class="hpp-adm-proj-loc">
                        <i class="fa-solid fa-location-dot"></i>
                        <span>${esc(p.location)}</span>
                    </div>
                    <div class="small fw-semibold mb-2" style="color: #b8911c;">
                        <i class="fa-solid fa-images me-1"></i> ${phCount} Slider Photo${phCount === 1 ? "" : "s"}
                    </div>
                    <div class="hpp-adm-proj-desc">${esc(p.description)}</div>
                    <div class="hpp-adm-proj-actions">
                        <button type="button" class="btn-edit-proj" data-id="${esc(p.id)}">
                            <i class="fa-solid fa-pen"></i> Edit
                        </button>
                        <button type="button" class="btn-move-proj" data-id="${esc(p.id)}" title="Switch between Ongoing & Upcoming">
                            <i class="fa-solid fa-arrow-right-arrow-left"></i> ${p.category === "ongoing" ? "Upcoming" : "Ongoing"}
                        </button>
                        <a href="page-project-details.html?id=${esc(p.id)}" target="_blank" class="btn btn-sm btn-outline-dark d-inline-flex align-items-center justify-content-center" title="View Project Details Page" style="font-size: 12px;">
                            <i class="fa-solid fa-eye"></i>
                        </a>
                        <button type="button" class="btn-del btn-del-proj" data-id="${esc(p.id)}">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `; }).join("");
    }

    // Render Albums & Photos Workspace
    function renderGalleryWorkspace() {
        const albums = Store.getAlbums();
        const listEl = document.getElementById("admin-albums-list");
        const titleEl = document.getElementById("selected-album-title");
        const subEl = document.getElementById("selected-album-subtitle");
        const delAlbumBtn = document.getElementById("btn-delete-selected-album");
        const photosGrid = document.getElementById("admin-album-photos-grid");
        const addBox = document.getElementById("add-photo-to-album-box");

        if (!albums.length) {
            selectedAlbumId = null;
            listEl.innerHTML = `<div class="text-muted small py-3 text-center">No albums yet. Click "New Album" to create one.</div>`;
            titleEl.innerHTML = `<i class="fa-solid fa-images"></i> No Album Selected`;
            subEl.textContent = "Create an album to start adding photos.";
            delAlbumBtn.style.display = "none";
            addBox.style.display = "none";
            photosGrid.innerHTML = "";
            return;
        }

        if (!selectedAlbumId || !albums.some(a => a.id === selectedAlbumId)) {
            selectedAlbumId = albums[0].id;
        }

        listEl.innerHTML = albums.map(alb => {
            const cover = (alb.photos && alb.photos.length) ? alb.photos[0].src : "images/resource/project1-1.jpg";
            const count = (alb.photos && alb.photos.length) || 0;
            const isActive = alb.id === selectedAlbumId;
            return `
                <div class="hpp-album-list-item ${isActive ? "active" : ""}" data-album-id="${esc(alb.id)}">
                    <div class="d-flex align-items-center gap-3 overflow-hidden">
                        <img src="${esc(cover)}" class="hpp-album-thumb-mini" alt="${esc(alb.name)}" />
                        <div class="overflow-hidden">
                            <div class="fw-bold text-truncate" style="font-size: 14px;">${esc(alb.name)}</div>
                            <div class="text-truncate" style="font-size: 12px; opacity: 0.75;">${count} Photo${count === 1 ? "" : "s"}</div>
                        </div>
                    </div>
                    <i class="fa-solid fa-chevron-right small"></i>
                </div>
            `;
        }).join("");

        const activeAlbum = albums.find(a => a.id === selectedAlbumId);
        if (!activeAlbum) return;

        titleEl.innerHTML = `<i class="fa-solid fa-images"></i> ${esc(activeAlbum.name)}`;
        subEl.textContent = activeAlbum.subtitle || activeAlbum.description || "Manage photos inside this album";
        delAlbumBtn.style.display = "inline-flex";
        addBox.style.display = "block";

        const photos = activeAlbum.photos || [];
        if (!photos.length) {
            photosGrid.innerHTML = `<div class="col-12 text-center text-muted py-4">No photos in this album yet. Upload photos above!</div>`;
            return;
        }

        photosGrid.innerHTML = photos.map(ph => `
            <div class="hpp-album-photo-card">
                <img src="${esc(ph.src)}" alt="${esc(ph.caption)}" />
                <div class="hpp-album-photo-meta">
                    <span class="hpp-album-photo-caption" title="${esc(ph.caption)}">${esc(ph.caption)}</span>
                    <button type="button" class="btn btn-sm btn-outline-danger py-0 px-2 btn-del-album-photo" data-photo-id="${esc(ph.id)}" title="Remove photo">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join("");
    }

    // Render Contact Reports Tables
    function renderContactReports() {
        const allContacts = Store.getContacts();
        const searchVal = (document.getElementById("contact-search-input")?.value || "").toLowerCase().trim();
        const statusFilter = document.getElementById("contact-status-filter")?.value || "all";

        // Overview recent 5 rows
        const ovBody = document.getElementById("overview-contacts-tbody");
        if (ovBody) {
            const top5 = allContacts.slice(0, 5);
            ovBody.innerHTML = top5.length ? top5.map(c => `
                <tr>
                    <td><span class="fw-bold">${esc(c.id)}</span></td>
                    <td><div class="fw-semibold">${esc(c.name)}</div><div class="small text-muted">${formatDate(c.submittedAt)}</div></td>
                    <td><div>${esc(c.phone || "-")}</div><div class="small text-muted">${esc(c.email || "-")}</div></td>
                    <td>${esc(c.subject)}</td>
                    <td><span class="badge bg-light text-dark border">${esc(c.source)}</span></td>
                    <td>
                        <select class="hpp-status-select status-${esc(c.status)} contact-status-change" data-id="${esc(c.id)}">
                            <option value="New" ${c.status === "New" ? "selected" : ""}>New</option>
                            <option value="Contacted" ${c.status === "Contacted" ? "selected" : ""}>Contacted</option>
                            <option value="Closed" ${c.status === "Closed" ? "selected" : ""}>Closed</option>
                        </select>
                    </td>
                </tr>
            `).join("") : `<tr><td colspan="6" class="text-center text-muted py-4">No inquiries yet.</td></tr>`;
        }

        // Full Contact Reports Table
        const tbody = document.getElementById("contacts-report-tbody");
        if (!tbody) return;

        const filtered = allContacts.filter(c => {
            const matchesStatus = statusFilter === "all" || c.status === statusFilter;
            const hay = `${c.id} ${c.name} ${c.phone} ${c.email} ${c.subject} ${c.message}`.toLowerCase();
            const matchesSearch = !searchVal || hay.includes(searchVal);
            return matchesStatus && matchesSearch;
        });

        if (!filtered.length) {
            tbody.innerHTML = `<tr><td colspan="9" class="text-center text-muted py-4">No matching contact inquiries found.</td></tr>`;
            return;
        }

        tbody.innerHTML = filtered.map(c => {
            const cleanPhone = String(c.phone || "").replace(/[^0-9]/g, "");
            const waUrl = cleanPhone ? `https://wa.me/${cleanPhone.length === 10 ? "91" + cleanPhone : cleanPhone}?text=${encodeURIComponent("Hello " + c.name + ", thank you for contacting Hoysala Prime Properties regarding: " + c.subject)}` : "#";
            const metaTags = [c.propertyType, c.plotSize, c.budget, c.city].filter(Boolean).map(v => esc(v)).join(" &bull; ");
            return `
                <tr>
                    <td>
                        <div class="fw-bold">${esc(c.id)}</div>
                        <div class="small text-muted">${formatDate(c.submittedAt)}</div>
                    </td>
                    <td class="fw-semibold">${esc(c.name)}</td>
                    <td>${c.phone ? `<a href="tel:${esc(c.phone)}" class="text-decoration-none fw-semibold text-dark">${esc(c.phone)}</a>` : "-"}</td>
                    <td>${c.email ? `<a href="mailto:${esc(c.email)}" class="text-decoration-none text-muted">${esc(c.email)}</a>` : "-"}</td>
                    <td>
                        <div class="fw-semibold">${esc(c.subject)}</div>
                        ${metaTags ? `<div class="small text-muted mt-1">${metaTags}</div>` : ""}
                    </td>
                    <td><div class="hpp-msg-preview" title="${esc(c.message)}">${esc(c.message)}</div></td>
                    <td><span class="badge bg-light text-dark border">${esc(c.source)}</span></td>
                    <td>
                        <select class="hpp-status-select status-${esc(c.status)} contact-status-change" data-id="${esc(c.id)}">
                            <option value="New" ${c.status === "New" ? "selected" : ""}>New</option>
                            <option value="Contacted" ${c.status === "Contacted" ? "selected" : ""}>Contacted</option>
                            <option value="Closed" ${c.status === "Closed" ? "selected" : ""}>Closed</option>
                        </select>
                    </td>
                    <td>
                        <div class="d-flex gap-1">
                            <button type="button" class="btn btn-sm btn-outline-dark btn-view-contact" data-id="${esc(c.id)}" title="View Full Message">
                                <i class="fa-solid fa-eye"></i>
                            </button>
                            ${cleanPhone ? `<a href="${waUrl}" target="_blank" class="btn btn-sm btn-outline-success" title="Reply on WhatsApp"><i class="fab fa-whatsapp"></i></a>` : ""}
                            <button type="button" class="btn btn-sm btn-outline-danger btn-del-contact" data-id="${esc(c.id)}" title="Delete Inquiry">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join("");
    }

    function renderTestimonialsGrid() {
        const grid = document.getElementById("testimonials-admin-grid");
        if (!grid || !Store.getTestimonials) return;
        const list = Store.getTestimonials();
        if (!list.length) {
            grid.innerHTML = `<div class="col-12 text-center py-5 text-muted">No customer testimonials yet. Click "Add Testimonial" above to publish one!</div>`;
            return;
        }
        grid.innerHTML = list.map(t => {
            const rating = Math.max(1, Math.min(5, parseInt(t.rating, 10) || 5));
            const starsHtml = Array.from({ length: 5 }, (_, i) =>
                i < rating
                    ? `<i class="fa-solid fa-star" style="color: #dfbb42;"></i>`
                    : `<i class="fa-regular fa-star" style="color: #cbd5e1;"></i>`
            ).join(" ");
            return `
                <div class="hpp-admin-proj-card">
                    <div class="p-3 d-flex align-items-center gap-3 border-bottom bg-light">
                        <img src="${esc(t.image || "images/resource/testi1-1.jpg")}" alt="${esc(t.name)}" style="width: 64px; height: 64px; object-fit: cover; border-radius: 14px; border: 2px solid #dfbb42;" />
                        <div class="flex-grow-1 min-w-0">
                            <div class="fw-bold text-dark text-truncate">${esc(t.name)}</div>
                            <div class="small text-muted text-truncate"><i class="fa-solid fa-location-dot me-1" style="color: #dfbb42;"></i>${esc(t.location)}</div>
                            <div class="mt-1" style="font-size: 13px;">${starsHtml} <span class="ms-1 small text-muted">(${rating}/5)</span></div>
                        </div>
                    </div>
                    <div class="hpp-admin-proj-body">
                        <p class="small text-dark mb-2" style="line-height: 1.55;">&ldquo;${esc(t.review)}&rdquo;</p>
                        <div class="small text-muted mb-3">${(t.review || "").length} / 130 characters</div>
                        <div class="d-flex gap-2 justify-content-end pt-2 border-top">
                            <button type="button" class="hpp-btn-outline py-1 px-3 btn-edit-testi" data-id="${esc(t.id)}" style="font-size: 12.5px;">
                                <i class="fa-solid fa-pen"></i> Edit
                            </button>
                            <button type="button" class="hpp-btn-outline text-danger py-1 px-3 btn-del-testi" data-id="${esc(t.id)}" style="font-size: 12.5px;">
                                <i class="fa-solid fa-trash"></i> Delete
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }

    function renderAll() {
        updateCounters();
        renderProjectsGrid("ongoing", "ongoing-projects-grid");
        renderProjectsGrid("upcoming", "upcoming-projects-grid");
        renderGalleryWorkspace();
        renderContactReports();
        renderTestimonialsGrid();
    }

    // Modal Helpers
    function openModal(id) {
        const el = document.getElementById(id);
        if (el) el.classList.add("active");
    }

    function closeModal(id) {
        const el = document.getElementById(id);
        if (el) el.classList.remove("active");
    }

    function renderModalProjectPhotos() {
        const listEl = document.getElementById("proj-gallery-preview-list");
        if (!listEl) return;
        if (!editingProjectPhotos.length) {
            listEl.innerHTML = `<span class="small text-muted">No extra slider photos added yet (cover photo will be used automatically if none added).</span>`;
            return;
        }
        listEl.innerHTML = editingProjectPhotos.map((ph, idx) => `
            <div class="position-relative border rounded-3 overflow-hidden bg-white" style="width: 96px; height: 74px;" title="${esc(ph.caption)}">
                <img src="${esc(ph.src)}" alt="${esc(ph.caption)}" style="width: 100%; height: 100%; object-fit: cover;" />
                <button type="button" class="btn btn-sm btn-danger position-absolute top-0 end-0 p-0 btn-remove-proj-slide" data-idx="${idx}" style="width: 20px; height: 20px; line-height: 18px; font-size: 12px; border-radius: 0 0 0 6px;">&times;</button>
            </div>
        `).join("");
    }

    function openProjectModal(projectId, defaultCategory) {
        const form = document.getElementById("form-project");
        form.reset();
        uploadedProjectImageDataUrl = "";
        editingProjectPhotos = [];
        document.getElementById("proj-id").value = "";

        if (projectId) {
            const p = Store.getProjectById(projectId);
            if (!p) return;
            document.getElementById("modal-project-heading").textContent = "Edit Project";
            document.getElementById("proj-id").value = p.id;
            document.getElementById("proj-category").value = p.category;
            document.getElementById("proj-tag").value = p.tag;
            document.getElementById("proj-title").value = p.title;
            document.getElementById("proj-location").value = p.location;
            document.getElementById("proj-description").value = p.description;
            document.getElementById("proj-image-preview").src = p.image;
            editingProjectPhotos = Array.isArray(p.photos) ? JSON.parse(JSON.stringify(p.photos)) : [];

            const presetEl = document.getElementById("proj-image-preset");
            if (Array.from(presetEl.options).some(o => o.value === p.image)) {
                presetEl.value = p.image;
            } else {
                uploadedProjectImageDataUrl = p.image;
            }

            if (p.specs && p.specs.length >= 4) {
                document.getElementById("proj-spec-sizes").value = p.specs[0].val || "";
                document.getElementById("proj-spec-approvals").value = p.specs[1].val || "";
                document.getElementById("proj-spec-infra").value = p.specs[2].val || "";
                document.getElementById("proj-spec-bank").value = p.specs[3].val || "";
            }
            if (p.documents && p.documents.length) {
                document.getElementById("proj-docs-text").value = p.documents
                    .map(d => `${d.name} | ${d.desc} | ${d.status}`)
                    .join("\n");
            }
        } else {
            document.getElementById("modal-project-heading").textContent =
                defaultCategory === "upcoming" ? "Add Upcoming Project" : "Add New Project";
            if (defaultCategory) {
                document.getElementById("proj-category").value = defaultCategory;
                document.getElementById("proj-tag").value =
                    defaultCategory === "upcoming" ? "Upcoming Launch" : "Ready for Registration";
            }
            document.getElementById("proj-image-preview").src = document.getElementById("proj-image-preset").value;
        }

        renderModalProjectPhotos();
        openModal("modal-project");
    }

    // Event Bindings
    document.querySelectorAll(".hpp-admin-nav-btn[data-view]").forEach(btn => {
        btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.querySelectorAll("[data-switch-view]").forEach(btn => {
        btn.addEventListener("click", () => switchView(btn.dataset.switchView));
    });

    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener("click", () => sidebar.classList.toggle("open"));
    }

    document.querySelectorAll("[data-close-modal]").forEach(btn => {
        btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".hpp-modal-backdrop").forEach(bd => {
        bd.addEventListener("click", function (e) {
            if (e.target === bd) bd.classList.remove("active");
        });
    });

    // Quick Buttons
    document.getElementById("quick-add-project-btn").addEventListener("click", () => {
        const cat = activeView === "upcoming" ? "upcoming" : "ongoing";
        openProjectModal(null, cat);
    });

    document.querySelectorAll(".btn-add-project-cat").forEach(btn => {
        btn.addEventListener("click", () => openProjectModal(null, btn.dataset.cat));
    });

    document.getElementById("quick-add-album-btn").addEventListener("click", () => openModal("modal-album"));
    document.getElementById("btn-open-album-modal").addEventListener("click", () => openModal("modal-album"));

    // Project Image File / Preset Preview
    document.getElementById("proj-image-preset").addEventListener("change", function () {
        uploadedProjectImageDataUrl = "";
        document.getElementById("proj-image-preview").src = this.value;
    });

    document.getElementById("proj-image-file").addEventListener("change", async function () {
        const file = this.files && this.files[0];
        if (!file) return;
        try {
            const compressed = await Store.compressImageFile(file, 1000, 0.78);
            uploadedProjectImageDataUrl = compressed;
            document.getElementById("proj-image-preview").src = compressed;
        } catch (err) {
            alert(err.message);
        }
    });

    // Add Multiple Carousel Photos Inside Project Modal
    document.getElementById("btn-upload-proj-photos").addEventListener("click", async function () {
        const filesInput = document.getElementById("proj-gallery-files");
        const captionInput = document.getElementById("proj-gallery-caption");
        const projTitle = (document.getElementById("proj-title").value || "Project Photo").trim();
        const files = filesInput.files;
        if (!files || !files.length) {
            alert("Select one or more image files first.");
            return;
        }
        for (let i = 0; i < files.length; i++) {
            try {
                const compressed = await Store.compressImageFile(files[i], 1000, 0.76);
                const cap = (captionInput.value || "").trim() || files[i].name.replace(/\.[^/.]+$/, "") || projTitle;
                editingProjectPhotos.push({
                    id: "slide-" + Date.now().toString(36) + "-" + i,
                    src: compressed,
                    caption: cap
                });
            } catch (err) {
                alert(err.message);
            }
        }
        filesInput.value = "";
        captionInput.value = "";
        renderModalProjectPhotos();
    });

    document.getElementById("btn-add-proj-preset-photo").addEventListener("click", function () {
        const presetSel = document.getElementById("proj-gallery-preset");
        const captionInput = document.getElementById("proj-gallery-caption");
        if (!presetSel.value) {
            alert("Choose a preset slide image first.");
            return;
        }
        const cap = (captionInput.value || "").trim() || presetSel.options[presetSel.selectedIndex].text;
        editingProjectPhotos.push({
            id: "slide-" + Date.now().toString(36),
            src: presetSel.value,
            caption: cap
        });
        presetSel.value = "";
        captionInput.value = "";
        renderModalProjectPhotos();
    });

    document.addEventListener("click", function (e) {
        const rmSlideBtn = e.target.closest(".btn-remove-proj-slide");
        if (rmSlideBtn) {
            const idx = parseInt(rmSlideBtn.dataset.idx, 10);
            if (!isNaN(idx)) {
                editingProjectPhotos.splice(idx, 1);
                renderModalProjectPhotos();
            }
        }
    });

    // Save Project Form Submit
    document.getElementById("form-project").addEventListener("submit", async function (e) {
        e.preventDefault();
        const docsLines = (document.getElementById("proj-docs-text").value || "")
            .split(/\r?\n/)
            .map(l => l.trim())
            .filter(Boolean)
            .map(line => {
                const parts = line.split("|").map(s => s.trim());
                return {
                    name: parts[0] || "Verified Document",
                    desc: parts[1] || "Certified project record",
                    status: parts[2] || "Verified"
                };
            });

        const coverImg = uploadedProjectImageDataUrl || document.getElementById("proj-image-preset").value;
        const projTitleVal = document.getElementById("proj-title").value;
        const finalPhotos = editingProjectPhotos.length
            ? editingProjectPhotos
            : [{ id: "cover-" + Date.now().toString(36), src: coverImg, caption: projTitleVal }];

        const payload = {
            id: document.getElementById("proj-id").value || undefined,
            category: document.getElementById("proj-category").value,
            tag: document.getElementById("proj-tag").value,
            title: projTitleVal,
            location: document.getElementById("proj-location").value,
            description: document.getElementById("proj-description").value,
            image: coverImg,
            photos: finalPhotos,
            specs: [
                { label: "Plot Sizes", val: document.getElementById("proj-spec-sizes").value || "30×40, 30×50" },
                { label: "Approvals", val: document.getElementById("proj-spec-approvals").value || "100% DC Converted" },
                { label: "Infrastructure", val: document.getElementById("proj-spec-infra").value || "Asphalt Roads & UGD" },
                { label: "Bank Financing", val: document.getElementById("proj-spec-bank").value || "Up to 80% Loan" }
            ],
            documents: docsLines
        };

        const submitBtn = this.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        try {
            const res = await Store.saveProject(payload);
            if (!res || !res.ok) {
                alert((res && res.error) || "Could not save project.");
                return;
            }
            closeModal("modal-project");
            showToast(res.cloud ? "Project saved to Firebase! Live website updated." : "Project saved locally! Live website updated.");
            switchView(payload.category);
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });

    // Delegated Actions (Projects, Albums, Contacts)
    document.addEventListener("click", async function (e) {
        const editBtn = e.target.closest(".btn-edit-proj");
        if (editBtn) {
            openProjectModal(editBtn.dataset.id);
            return;
        }

        const moveBtn = e.target.closest(".btn-move-proj");
        if (moveBtn) {
            const p = Store.getProjectById(moveBtn.dataset.id);
            if (p) {
                const nextCat = p.category === "ongoing" ? "upcoming" : "ongoing";
                const res = await Store.saveProject({ id: p.id, title: p.title, category: nextCat });
                if (!res || !res.ok) {
                    alert((res && res.error) || "Could not move project.");
                    return;
                }
                showToast(`Moved "${p.title}" to ${nextCat === "ongoing" ? "Ongoing" : "Upcoming"} Projects.`);
                renderAll();
            }
            return;
        }

        const delProjBtn = e.target.closest(".btn-del-proj");
        if (delProjBtn) {
            if (confirm("Remove this project from the website?")) {
                const res = await Store.deleteProject(delProjBtn.dataset.id);
                if (!res || !res.ok) {
                    alert((res && res.error) || "Could not delete project.");
                    return;
                }
                showToast(res.cloud ? "Project deleted from Firebase." : "Project deleted.");
                renderAll();
            }
            return;
        }

        const albumItem = e.target.closest(".hpp-album-list-item");
        if (albumItem) {
            selectedAlbumId = albumItem.dataset.albumId;
            renderGalleryWorkspace();
            return;
        }

        const delPhotoBtn = e.target.closest(".btn-del-album-photo");
        if (delPhotoBtn && selectedAlbumId) {
            const res = await Store.deletePhotoFromAlbum(selectedAlbumId, delPhotoBtn.dataset.photoId);
            if (!res || !res.ok) {
                alert((res && res.error) || "Could not delete photo.");
                return;
            }
            showToast("Photo removed from album.");
            renderAll();
            return;
        }

        const viewContactBtn = e.target.closest(".btn-view-contact");
        if (viewContactBtn) {
            const c = Store.getContacts().find(item => item.id === viewContactBtn.dataset.id);
            if (!c) return;
            const cleanPhone = String(c.phone || "").replace(/[^0-9]/g, "");
            const waUrl = cleanPhone ? `https://wa.me/${cleanPhone.length === 10 ? "91" + cleanPhone : cleanPhone}?text=${encodeURIComponent("Hello " + c.name + ", thank you for contacting Hoysala Prime Properties.")}` : "";
            document.getElementById("contact-detail-body").innerHTML = `
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <div>
                        <span class="badge bg-dark text-warning">${esc(c.id)}</span>
                        <span class="small text-muted ms-2">${formatDate(c.submittedAt)}</span>
                    </div>
                    <span class="badge bg-light text-dark border">${esc(c.source)}</span>
                </div>
                <div class="mb-2"><strong>Name:</strong> ${esc(c.name)}</div>
                <div class="mb-2"><strong>Phone:</strong> ${esc(c.phone || "-")}</div>
                <div class="mb-2"><strong>Email:</strong> ${esc(c.email || "-")}</div>
                ${c.city ? `<div class="mb-2"><strong>City / Location:</strong> ${esc(c.city)}</div>` : ""}
                ${c.propertyType ? `<div class="mb-2"><strong>Property Type:</strong> ${esc(c.propertyType)}</div>` : ""}
                ${c.plotSize ? `<div class="mb-2"><strong>Preferred Plot Size:</strong> ${esc(c.plotSize)}</div>` : ""}
                ${c.budget ? `<div class="mb-2"><strong>Budget Range:</strong> ${esc(c.budget)}</div>` : ""}
                <div class="mb-3"><strong>Subject:</strong> ${esc(c.subject)}</div>
                <div class="p-3 rounded-3 border bg-light mb-3">
                    <div class="small fw-bold text-muted mb-1">CUSTOMER MESSAGE</div>
                    <div style="white-space: pre-wrap; font-size: 14px;">${esc(c.message)}</div>
                </div>
                <div class="d-flex gap-2 justify-content-end">
                    ${waUrl ? `<a href="${waUrl}" target="_blank" class="hpp-btn-gold"><i class="fab fa-whatsapp"></i> Reply via WhatsApp</a>` : ""}
                    ${c.phone ? `<a href="tel:${esc(c.phone)}" class="hpp-btn-dark"><i class="fa-solid fa-phone"></i> Call Customer</a>` : ""}
                </div>
            `;
            openModal("modal-contact-detail");
            return;
        }

        const delContactBtn = e.target.closest(".btn-del-contact");
        if (delContactBtn) {
            if (confirm("Delete this customer inquiry from report?")) {
                const res = await Store.deleteContact(delContactBtn.dataset.id);
                if (!res || !res.ok) {
                    alert((res && res.error) || "Could not delete inquiry.");
                    return;
                }
                showToast("Inquiry deleted.");
                renderAll();
            }
            return;
        }

        const editTestiBtn = e.target.closest(".btn-edit-testi");
        if (editTestiBtn) {
            openTestimonialModal(editTestiBtn.dataset.id);
            return;
        }

        const delTestiBtn = e.target.closest(".btn-del-testi");
        if (delTestiBtn) {
            if (confirm("Delete this customer testimonial?")) {
                const res = await Store.deleteTestimonial(delTestiBtn.dataset.id);
                if (!res || !res.ok) {
                    alert((res && res.error) || "Could not delete testimonial.");
                    return;
                }
                showToast(res.cloud ? "Testimonial deleted from Firebase." : "Testimonial deleted.");
                renderAll();
            }
        }
    });

    // Status Dropdown Update
    document.addEventListener("change", async function (e) {
        const statusSel = e.target.closest(".contact-status-change");
        if (statusSel) {
            const res = await Store.updateContactStatus(statusSel.dataset.id, statusSel.value);
            if (!res || !res.ok) {
                alert((res && res.error) || "Could not update status.");
                return;
            }
            showToast(`Status updated to "${statusSel.value}".`);
            renderAll();
        }
    });

    // Create Album Form
    document.getElementById("form-album").addEventListener("submit", async function (e) {
        e.preventDefault();
        const submitBtn = this.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        try {
            const res = await Store.saveAlbum({
                name: document.getElementById("album-name").value,
                subtitle: document.getElementById("album-subtitle").value,
                description: document.getElementById("album-desc").value
            });
            if (!res || !res.ok) {
                alert((res && res.error) || "Could not create album.");
                return;
            }
            selectedAlbumId = res.album.id;
            this.reset();
            closeModal("modal-album");
            showToast(`Album "${res.album.name}" created!`);
            switchView("gallery");
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });

    // Delete Selected Album
    document.getElementById("btn-delete-selected-album").addEventListener("click", async function () {
        if (!selectedAlbumId) return;
        if (confirm("Delete this entire album and all its photos?")) {
            const res = await Store.deleteAlbum(selectedAlbumId);
            if (!res || !res.ok) {
                alert((res && res.error) || "Could not delete album.");
                return;
            }
            selectedAlbumId = null;
            showToast("Album deleted.");
            renderAll();
        }
    });

    // Upload Multiple Photos to Selected Album
    document.getElementById("btn-upload-album-photos").addEventListener("click", async function () {
        if (!selectedAlbumId) {
            alert("Please select or create an album first.");
            return;
        }
        const fileInput = document.getElementById("album-photo-files");
        const captionInput = document.getElementById("album-photo-caption");
        const files = fileInput.files;
        if (!files || !files.length) {
            alert("Please select one or more image files to upload.");
            return;
        }

        let addedCount = 0;
        for (let i = 0; i < files.length; i++) {
            try {
                const compressed = await Store.compressImageFile(files[i], 850, 0.72);
                const cap = captionInput.value.trim() || files[i].name.replace(/\.[^/.]+$/, "");
                const res = await Store.addPhotoToAlbum(selectedAlbumId, { src: compressed, caption: cap });
                if (!res || !res.ok) {
                    alert((res && res.error) || "Could not upload photo.");
                    break;
                }
                addedCount++;
            } catch (err) {
                alert(err.message);
            }
        }

        fileInput.value = "";
        captionInput.value = "";
        if (addedCount > 0) {
            showToast(`${addedCount} photo(s) added to album!`);
            renderAll();
        }
    });

    // Quick-add Preset Photo to Selected Album
    document.getElementById("btn-add-preset-photo").addEventListener("click", async function () {
        if (!selectedAlbumId) return;
        const presetSel = document.getElementById("album-preset-photo");
        const captionInput = document.getElementById("album-photo-caption");
        if (!presetSel.value) {
            alert("Choose a preset image first.");
            return;
        }
        const cap = captionInput.value.trim() || presetSel.options[presetSel.selectedIndex].text;
        const res = await Store.addPhotoToAlbum(selectedAlbumId, { src: presetSel.value, caption: cap });
        if (res && res.ok) {
            presetSel.value = "";
            captionInput.value = "";
            showToast("Photo added to album!");
            renderAll();
        } else if (res && res.error) {
            alert(res.error);
        }
    });

    // Testimonial Modal Helpers & Events
    function setTestiStarRatingUI(ratingVal) {
        const rating = Math.max(1, Math.min(5, parseInt(ratingVal, 10) || 5));
        const input = document.getElementById("testi-rating");
        const label = document.getElementById("testi-rating-label");
        if (input) input.value = String(rating);
        if (label) label.textContent = rating + " / 5 Stars";
        document.querySelectorAll("#testi-rating-stars .hpp-star-pick-btn").forEach(btn => {
            const starNum = parseInt(btn.dataset.star, 10);
            const icon = btn.querySelector("i");
            if (!icon) return;
            if (starNum <= rating) {
                icon.className = "fa-solid fa-star fs-5";
                icon.style.color = "#dfbb42";
            } else {
                icon.className = "fa-regular fa-star fs-5";
                icon.style.color = "#cbd5e1";
            }
        });
    }

    function updateTestiCharCounter() {
        const revEl = document.getElementById("testi-review");
        const countEl = document.getElementById("testi-char-count");
        if (!revEl || !countEl) return;
        const len = revEl.value.length;
        countEl.textContent = len + " / 130";
        countEl.className = len >= 130 ? "badge bg-danger text-white" : "badge bg-dark text-warning";
    }

    function openTestimonialModal(editId) {
        const form = document.getElementById("form-testimonial");
        if (!form) return;
        form.reset();
        uploadedTestiImageDataUrl = "";
        document.getElementById("testi-id").value = "";
        const existing = editId && Store.getTestimonialById ? Store.getTestimonialById(editId) : null;
        if (existing) {
            document.getElementById("modal-testimonial-heading").textContent = "Edit Customer Testimonial";
            document.getElementById("testi-id").value = existing.id;
            document.getElementById("testi-name").value = existing.name || "";
            document.getElementById("testi-location").value = existing.location || "";
            document.getElementById("testi-review").value = (existing.review || "").slice(0, 130);
            const imgSrc = existing.image || "images/resource/testi1-1.jpg";
            document.getElementById("testi-image-preview").src = imgSrc;
            if (!imgSrc.startsWith("data:")) {
                document.getElementById("testi-image-preset").value = imgSrc;
            }
            uploadedTestiImageDataUrl = imgSrc.startsWith("data:") ? imgSrc : "";
            setTestiStarRatingUI(existing.rating || 5);
        } else {
            document.getElementById("modal-testimonial-heading").textContent = "Add Customer Testimonial";
            document.getElementById("testi-image-preview").src = "images/resource/testi1-1.jpg";
            document.getElementById("testi-image-preset").value = "images/resource/testi1-1.jpg";
            setTestiStarRatingUI(5);
        }
        updateTestiCharCounter();
        openModal("modal-testimonial");
    }

    const openTestiBtn = document.getElementById("btn-open-testimonial-modal");
    if (openTestiBtn) {
        openTestiBtn.addEventListener("click", function () {
            openTestimonialModal();
        });
    }

    const testiFileEl = document.getElementById("testi-image-file");
    if (testiFileEl) {
        testiFileEl.addEventListener("change", async function () {
            const file = this.files && this.files[0];
            if (!file) return;
            try {
                const compressed = await Store.compressImageFile(file, 500, 0.75);
                uploadedTestiImageDataUrl = compressed;
                document.getElementById("testi-image-preview").src = compressed;
            } catch (err) {
                alert(err.message);
            }
        });
    }

    const testiPresetEl = document.getElementById("testi-image-preset");
    if (testiPresetEl) {
        testiPresetEl.addEventListener("change", function () {
            uploadedTestiImageDataUrl = "";
            document.getElementById("testi-image-preview").src = this.value;
        });
    }

    const testiStarsWrap = document.getElementById("testi-rating-stars");
    if (testiStarsWrap) {
        testiStarsWrap.addEventListener("click", function (e) {
            const starBtn = e.target.closest(".hpp-star-pick-btn");
            if (starBtn) {
                setTestiStarRatingUI(starBtn.dataset.star);
            }
        });
    }

    const testiReviewEl = document.getElementById("testi-review");
    if (testiReviewEl) {
        testiReviewEl.addEventListener("input", updateTestiCharCounter);
    }

    const testiForm = document.getElementById("form-testimonial");
    if (testiForm) {
        testiForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            const reviewText = (document.getElementById("testi-review").value || "").trim();
            if (reviewText.length > 130) {
                alert("Review must be 130 characters or less.");
                return;
            }
            const imgSrc = uploadedTestiImageDataUrl || document.getElementById("testi-image-preset").value || "images/resource/testi1-1.jpg";
            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = true;
            try {
                const res = await Store.saveTestimonial({
                    id: document.getElementById("testi-id").value || undefined,
                    name: document.getElementById("testi-name").value,
                    location: document.getElementById("testi-location").value,
                    rating: parseInt(document.getElementById("testi-rating").value, 10) || 5,
                    review: reviewText,
                    image: imgSrc
                });
                if (!res || !res.ok) {
                    alert((res && res.error) || "Could not save testimonial.");
                    return;
                }
                closeModal("modal-testimonial");
                showToast(res.cloud ? "Testimonial saved to Firebase!" : "Testimonial saved!");
                switchView("testimonials");
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }

    // Search & Status Filter for Contact Reports
    document.getElementById("contact-search-input").addEventListener("input", renderContactReports);
    document.getElementById("contact-status-filter").addEventListener("change", renderContactReports);

    // Export Contact Reports to CSV
    document.getElementById("btn-export-contacts").addEventListener("click", function () {
        const contacts = Store.getContacts();
        if (!contacts.length) {
            alert("No contact inquiries to export.");
            return;
        }
        const headers = ["ID", "Date", "Name", "Phone", "Email", "City", "Property Type", "Plot Size", "Budget", "Subject", "Message", "Source", "Status"];
        const rows = contacts.map(c => [
            c.id,
            c.submittedAt,
            c.name,
            c.phone,
            c.email,
            c.city || "",
            c.propertyType || "",
            c.plotSize || "",
            c.budget || "",
            c.subject,
            c.message,
            c.source,
            c.status
        ].map(v => `"${String(v || "").replace(/"/g, '""')}"`).join(","));

        const csv = [headers.join(","), ...rows].join("\r\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "hpp-contact-reports.csv";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("Contact report exported as CSV!");
    });

    // Reset Demo Data
    document.getElementById("btn-reset-demo").addEventListener("click", async function () {
        if (confirm("Reset all projects, gallery albums, and contact reports to default sample data?")) {
            const res = await Store.resetAllToDefaults();
            if (!res || !res.ok) {
                alert((res && res.error) || "Could not reset data.");
                return;
            }
            selectedAlbumId = null;
            showToast("All data reset to defaults.");
            renderAll();
        }
    });

    // Firebase Status UI & Setup Modal
    function updateFirebaseStatusUI(st) {
        const btn = document.getElementById("btn-firebase-status");
        const label = document.getElementById("firebase-status-label");
        const banner = document.getElementById("firebase-modal-status-banner");
        const modalText = document.getElementById("firebase-modal-status-text");
        if (!st || !btn || !label) return;

        if (st.mode === "connected") {
            btn.style.borderColor = "#10b981";
            btn.style.color = "#065f46";
            btn.style.background = "rgba(16, 185, 129, 0.12)";
            label.textContent = "Live: " + (st.projectId || "Firebase");
            if (banner) banner.className = "alert alert-success py-2 px-3 small mb-3";
        } else if (st.mode === "connecting") {
            btn.style.borderColor = "#f59e0b";
            btn.style.color = "#92400e";
            btn.style.background = "rgba(245, 158, 11, 0.12)";
            label.textContent = "Connecting Firebase...";
            if (banner) banner.className = "alert alert-info py-2 px-3 small mb-3";
        } else if (st.mode === "error") {
            btn.style.borderColor = "#ef4444";
            btn.style.color = "#991b1b";
            btn.style.background = "rgba(239, 68, 68, 0.12)";
            label.textContent = "Firebase Rules / Error";
            if (banner) banner.className = "alert alert-danger py-2 px-3 small mb-3";
        } else {
            btn.style.borderColor = "";
            btn.style.color = "";
            btn.style.background = "";
            label.textContent = "Connect Firebase";
            if (banner) banner.className = "alert alert-warning py-2 px-3 small mb-3";
        }
        if (modalText) modalText.textContent = st.message || st.mode;
    }

    function parseFirebaseConfigText(raw) {
        const txt = String(raw || "").trim();
        if (!txt) return null;
        try {
            const parsed = JSON.parse(txt);
            if (parsed && parsed.apiKey && parsed.projectId) return parsed;
        } catch (e) {
            // Try extracting JS object fields from pasted firebaseConfig snippet
        }
        const cfg = {};
        const keys = ["apiKey", "authDomain", "projectId", "storageBucket", "messagingSenderId", "appId", "measurementId"];
        keys.forEach(function (k) {
            const re = new RegExp(k + "\\s*:\\s*[\"']([^\"']+)[\"']");
            const m = txt.match(re);
            if (m && m[1]) cfg[k] = m[1].trim();
        });
        return (cfg.apiKey && cfg.projectId) ? cfg : null;
    }

    const fbBtn = document.getElementById("btn-firebase-status");
    if (fbBtn) {
        fbBtn.addEventListener("click", function () {
            const cfg = window.HPP_FIREBASE_CONFIG || {};
            const input = document.getElementById("firebase-config-input");
            if (input && !input.value.trim() && cfg.apiKey && cfg.apiKey !== "PASTE_YOUR_API_KEY_HERE") {
                input.value = JSON.stringify(cfg, null, 2);
            }
            if (Store.getFirebaseStatus) updateFirebaseStatusUI(Store.getFirebaseStatus());
            openModal("modal-firebase");
        });
    }

    const fbForm = document.getElementById("form-firebase-config");
    if (fbForm) {
        fbForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            const parsed = parseFirebaseConfigText(document.getElementById("firebase-config-input").value);
            if (!parsed) {
                alert("Could not find apiKey and projectId in your pasted config. Please paste the full firebaseConfig object from Firebase Console.");
                return;
            }
            const res = await Store.setFirebaseConfigOverride(parsed);
            if (!res || !res.ok) {
                alert((res && res.error) || "Failed to connect to Firebase.");
                return;
            }
            showToast("Connected to Firebase (" + parsed.projectId + ")!");
            renderAll();
        });
    }

    const fbSyncBtn = document.getElementById("btn-firebase-sync-now");
    if (fbSyncBtn) {
        fbSyncBtn.addEventListener("click", async function () {
            fbSyncBtn.disabled = true;
            try {
                const res = await Store.syncLocalToFirestore();
                if (!res || !res.ok) {
                    alert((res && res.error) || "Sync failed.");
                    return;
                }
                showToast("All local projects, albums & reports pushed to Firestore!");
            } finally {
                fbSyncBtn.disabled = false;
            }
        });
    }

    if (Store.onFirebaseStatusChange) {
        Store.onFirebaseStatusChange(updateFirebaseStatusUI);
    }
    if (Store.subscribe) {
        Store.subscribe(renderAll);
    }

    // Listen for changes from other open tabs (e.g., submitting Contact Form in another tab)
    window.addEventListener("storage", renderAll);

    // Initial Render
    renderAll();
})();
