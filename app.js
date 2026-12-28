(function () {
  "use strict";

  const STORAGE_KEY = "transcheck_required_docs_v1";

  const ICONS = {
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>`,
    stamp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20h14"></path><path d="M19 16H5a2 2 0 0 1 2-2h2V9a3 3 0 0 1 6 0v5h2a2 2 0 0 1 2 2Z"></path></svg>`,
    scale: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"></path><path d="M5 7h14"></path><path d="m2 15 3-8 3 8a3 3 0 0 1-6 0Z"></path><path d="m16 15 3-8 3 8a3 3 0 0 1-6 0Z"></path><path d="M8 21h8"></path></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`
  };

  const PROCESSES = [
    {
      id: "certified",
      name: "Certified Translation",
      short: "Certified",
      icon: "shield",
      tagline: "Most common option",
      badges: [
        { label: "Most Popular", cls: "badge-blue" },
        { label: "USCIS / UKVI / Universities", cls: "badge-emerald" }
      ],
      description:
        "Standard official translation accompanied by a signed Certificate of Translation Accuracy. Ideal for immigration, passport, and university applications.",
      turnaround: "2–3 business days",
      startingPrice: "From $25 / page",
      confirmation: "Certificate of Accuracy",
      delivery: "Signed PDF + optional print",
      groups: [
        {
          title: "Essential Supporting Documents",
          subtitle: "You need these ready before we can start translating.",
          items: [
            {
              id: "cert-src",
              title: "Clear scan of the original document (front side)",
              desc: "Upload a sharp colour scan or high-resolution photo showing the entire page.",
              required: true,
              why: "The translator must read every word, seal, date, and reference number accurately to certify the copy."
            },
            {
              id: "cert-back",
              title: "Back side of the document (if it contains notes or stamps)",
              desc: "Include reverse pages with amendments, grading scales, or registrar signatures.",
              required: true,
              why: "Missing reverse-side endorsements is one of the top reasons immigration offices reject a translation."
            },
            {
              id: "cert-lang",
              title: "Target language & destination country details",
              desc: "Confirm whether you need US English, UK English, French, German, etc.",
              required: true,
              why: "Date formats and official terms vary slightly between countries (e.g., DD/MM/YYYY vs MM/DD/YYYY)."
            }
          ]
        },
        {
          title: "Identity & Spelling Reference",
          subtitle: "Helps avoid name mismatches across official records.",
          items: [
            {
              id: "cert-passport",
              title: "Passport name spelling reference",
              desc: "Share the exact Latin-script spelling of all names as printed on your passport.",
              required: true,
              why: "Embassies compare names letter-by-letter across your birth certificate, diploma, and passport."
            },
            {
              id: "cert-namechange",
              title: "Previous name-change note (if applicable)",
              desc: "Mention maiden names or legal name changes that differ from current ID.",
              required: false,
              why: "Prevents confusion if a document was issued before a marriage or legal name update."
            }
          ]
        },
        {
          title: "Optional Add-Ons",
          subtitle: "Include only if your receiving agency requested them.",
          items: [
            {
              id: "cert-apostille",
              title: "Attached Apostille or endorsement page",
              desc: "Scan any attached stamp sheet so it can be translated alongside your record.",
              required: false,
              why: "If the Apostille itself is in a foreign language, reviewers often ask for it to be translated too."
            },
            {
              id: "cert-instructions",
              title: "Written instructions from the receiving office",
              desc: "Upload a screenshot or checklist sent by your university, employer, or embassy.",
              required: false,
              why: "Lets our team match any special phrasing or reference number format required."
            }
          ]
        }
      ]
    },
    {
      id: "notarised",
      name: "Notarised Translation",
      short: "Notarised",
      icon: "stamp",
      tagline: "Courts & affidavits",
      badges: [
        { label: "Notary Seal Included", cls: "badge-indigo" },
        { label: "Official Confirmation", cls: "badge-amber" }
      ],
      description:
        "Translator's signed affidavit witnessed and stamped by a licensed notary public. Commonly requested for courts, banks, licensing boards, and legal filings.",
      turnaround: "3–4 business days",
      startingPrice: "From $40 / page",
      confirmation: "Notary Public Affidavit",
      delivery: "Signed PDF + courier option",
      groups: [
        {
          title: "Essential Supporting Documents",
          subtitle: "Required for notary verification and affidavit preparation.",
          items: [
            {
              id: "not-src",
              title: "Complete scan of every page (including annexes)",
              desc: "Upload all pages in original order — do not omit footnotes or signature blocks.",
              required: true,
              why: "A notary affidavit certifies the complete document package as submitted."
            },
            {
              id: "not-id",
              title: "Copy of applicant's government photo ID",
              desc: "Passport or national ID card showing full legal name and date of birth.",
              required: true,
              why: "Used to confirm exact identity details listed in the notarised cover sheet."
            },
            {
              id: "not-agency",
              title: "Name of the receiving court or authority",
              desc: "Specify where the notarised translation will be filed.",
              required: true,
              why: "Helps format the notary jurat/affidavit block according to local legal standards."
            }
          ]
        },
        {
          title: "Delivery & Verification Details",
          subtitle: "Confirm how you need to present the sealed copy.",
          items: [
            {
              id: "not-address",
              title: "Mailing address (if wet-ink hard copy is required)",
              desc: "Provide a complete shipping address and phone number for courier delivery.",
              required: false,
              why: "Some courts only accept physical originals with an embossed notary seal."
            },
            {
              id: "not-copies",
              title: "Number of sealed hard copies needed",
              desc: "Indicate if you need extra duplicates for multiple agencies.",
              required: false,
              why: "Ordering extra sealed copies together is faster and avoids a second notary visit."
            }
          ]
        }
      ]
    },
    {
      id: "sworn",
      name: "Sworn Translation",
      short: "Sworn",
      icon: "scale",
      tagline: "EU & civil-law rules",
      badges: [
        { label: "Court-Appointed Translator", cls: "badge-teal" },
        { label: "Germany / France / Spain", cls: "badge-slate" }
      ],
      description:
        "Performed by an officially sworn/accredited translator authorised by courts or ministries. Typically required for Germany, France, Spain, and the Netherlands.",
      turnaround: "3–5 business days",
      startingPrice: "From $45 / doc",
      confirmation: "Sworn Translator Stamp",
      delivery: "Stamped PDF + physical dispatch",
      groups: [
        {
          title: "Essential Supporting Documents",
          subtitle: "Mandatory items for sworn translator certification.",
          items: [
            {
              id: "sworn-src",
              title: "High-resolution colour scan of the original certificate",
              desc: "Must clearly show all government seals, registry codes, and signatures.",
              required: true,
              why: "Sworn translators must confirm whether the source is an original, certified copy, or plain photocopy."
            },
            {
              id: "sworn-type",
              title: "Declaration of source document type",
              desc: "Confirm if you are providing an original record, certified extract, or printout.",
              required: true,
              why: "Sworn statements legally note what exact document form was presented for translation."
            },
            {
              id: "sworn-dest",
              title: "Target country & municipality/court name",
              desc: "For example: Berlin Bürgeramt, French Prefecture, or Spanish Consulate.",
              required: true,
              why: "Ensures your translation is signed by a translator registered for that jurisdiction."
            }
          ]
        },
        {
          title: "Supporting Legal References",
          subtitle: "Helps speed up approval by local registrars.",
          items: [
            {
              id: "sworn-passport",
              title: "Passport biodata page (name spelling check)",
              desc: "Confirms exact transliteration for non-Latin scripts.",
              required: true,
              why: "Prevents spelling discrepancies in European civil registry entries."
            },
            {
              id: "sworn-apostille",
              title: "Hague Apostille certificate (if already issued)",
              desc: "Include a clear scan so the Apostille details are referenced properly.",
              required: false,
              why: "Many European offices ask for both the main record and its Apostille to be sworn-translated."
            }
          ]
        }
      ]
    },
    {
      id: "apostille",
      name: "Apostille & Legalisation Prep",
      short: "Apostille Prep",
      icon: "globe",
      tagline: "International use",
      badges: [
        { label: "Hague & Non-Hague", cls: "badge-teal" },
        { label: "Embassy Attestation", cls: "badge-amber" }
      ],
      description:
        "Document preparation and verification guidance for Hague Apostille stamps or non-Hague embassy/consular legalisation (e.g., UAE, Qatar).",
      turnaround: "4–7 business days",
      startingPrice: "From $45 / doc",
      confirmation: "Apostille / Embassy Stamp",
      delivery: "Hard copy + digital scan",
      groups: [
        {
          title: "Essential Supporting Documents",
          subtitle: "Required before submitting for Apostille or embassy attestation.",
          items: [
            {
              id: "apo-orig",
              title: "Original government-issued document",
              desc: "Must bear an original registrar signature or official embossed seal.",
              required: true,
              why: "Foreign ministries and embassies cannot legalise unverified plain photocopies."
            },
            {
              id: "apo-country",
              title: "Issuing country & destination country confirmed",
              desc: "Identify both where the document was issued and where it will be used.",
              required: true,
              why: "Determines whether you follow the Hague Apostille route or full embassy legalisation."
            },
            {
              id: "apo-auth",
              title: "Signed Letter of Authorisation (if using a representative)",
              desc: "Required if a courier or agent submits your original document in person.",
              required: true,
              why: "Government offices ask for written permission before releasing legalised records."
            }
          ]
        },
        {
          title: "Additional Verification Items",
          subtitle: "Check with the destination embassy if these apply.",
          items: [
            {
              id: "apo-id",
              title: "Clear copy of holder's passport",
              desc: "Often requested by embassies during attestation intake.",
              required: false,
              why: "Helps verify ownership of the personal certificate being legalised."
            },
            {
              id: "apo-prev",
              title: "Proof of prior local notary/state verification",
              desc: "Include any county clerk or state department stamp already obtained.",
              required: false,
              why: "Prevents duplicate steps in the multi-stage legalisation chain."
            }
          ]
        }
      ]
    },
    {
      id: "express",
      name: "Express 24-Hour Translation",
      short: "24h Express",
      icon: "bolt",
      tagline: "Urgent deadlines",
      badges: [
        { label: "Priority Queue", cls: "badge-amber" },
        { label: "Delivered in 24 hrs", cls: "badge-emerald" }
      ],
      description:
        "Fast-track certified translation assigned immediately to a senior translator for urgent visa interviews, court dates, or admission deadlines.",
      turnaround: "Within 24 hours",
      startingPrice: "+$18 express fee",
      confirmation: "Signed PDF Certificate",
      delivery: "Digital priority delivery",
      groups: [
        {
          title: "Essential Supporting Documents",
          subtitle: "Submit complete files right away so we can start immediately.",
          items: [
            {
              id: "exp-src",
              title: "Complete, legible scan of every page (single PDF preferred)",
              desc: "Double-check all corners and seals before uploading to avoid delay.",
              required: true,
              why: "Clarifying blurry scans adds hours and can push delivery past the 24-hour window."
            },
            {
              id: "exp-deadline",
              title: "Exact submission deadline & time zone",
              desc: "Let us know the hour you need the certified PDF in your inbox.",
              required: true,
              why: "Helps our project manager prioritise QA review ahead of your appointment."
            },
            {
              id: "exp-passport",
              title: "Exact name spelling confirmation",
              desc: "Provide Latin-script spellings up front to skip back-and-forth emails.",
              required: true,
              why: "Eliminates revision delays so your first draft is ready to submit."
            }
          ]
        },
        {
          title: "Optional Speed Boosters",
          subtitle: "Recommended for smooth same-day approval.",
          items: [
            {
              id: "exp-contact",
              title: "Direct email / phone for quick clarification",
              desc: "Stay reachable in case a handwritten stamp needs confirmation.",
              required: false,
              why: "Fast replies keep your express translation strictly on schedule."
            },
            {
              id: "exp-glossary",
              title: "Previous translation sample (if available)",
              desc: "Attach earlier certified copies so terminology stays consistent.",
              required: false,
              why: "Ensures names and titles match files you already submitted."
            }
          ]
        }
      ]
    }
  ];

  let state = {
    activeProcessId: PROCESSES[0].id,
    filter: "all",
    checked: loadCheckedState(),
    expandedWhy: new Set()
  };

  const els = {
    processStrip: document.getElementById("processStrip"),
    processBadges: document.getElementById("processBadges"),
    processTitle: document.getElementById("processTitle"),
    processDesc: document.getElementById("processDesc"),
    readinessBadge: document.getElementById("readinessBadge"),
    readinessPct: document.getElementById("readinessPct"),
    essentialCountText: document.getElementById("essentialCountText"),
    progressFill: document.getElementById("progressFill"),
    filterRow: document.getElementById("filterRow"),
    checklistGroups: document.getElementById("checklistGroups"),
    sideProcessName: document.getElementById("sideProcessName"),
    sideMetaGrid: document.getElementById("sideMetaGrid"),
    reqReadyNum: document.getElementById("reqReadyNum"),
    optReadyNum: document.getElementById("optReadyNum"),
    proceedBtn: document.getElementById("proceedBtn"),
    proceedHint: document.getElementById("proceedHint"),
    resetProcessBtn: document.getElementById("resetProcessBtn"),
    copyBtn: document.getElementById("copyBtn"),
    printBtn: document.getElementById("printBtn"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  function loadCheckedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCheckedState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.checked));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 3200);
  }

  function getActiveProcess() {
    return PROCESSES.find((p) => p.id === state.activeProcessId) || PROCESSES[0];
  }

  function getAllItems(proc) {
    return proc.groups.flatMap((g) => g.items);
  }

  function isItemChecked(id) {
    return Boolean(state.checked[id]);
  }

  function renderProcessStrip() {
    els.processStrip.innerHTML = PROCESSES.map((p) => {
      const items = getAllItems(p).filter((i) => i.required);
      const done = items.filter((i) => isItemChecked(i.id)).length;
      return `
        <button type="button" class="process-tab ${p.id === state.activeProcessId ? "active" : ""}" data-process-id="${escapeHtml(p.id)}">
          <span class="process-tab-icon" aria-hidden="true">${ICONS[p.icon]}</span>
          <strong>${escapeHtml(p.short)}</strong>
          <span>${done}/${items.length} required ready</span>
        </button>`;
    }).join("");
  }

  function renderStats(proc) {
    const all = getAllItems(proc);
    const reqItems = all.filter((i) => i.required);
    const optItems = all.filter((i) => !i.required);
    const reqDone = reqItems.filter((i) => isItemChecked(i.id)).length;
    const optDone = optItems.filter((i) => isItemChecked(i.id)).length;
    const pct = reqItems.length ? Math.round((reqDone / reqItems.length) * 100) : 100;

    els.readinessPct.textContent = `${pct}%`;
    els.readinessBadge.classList.toggle("complete", pct === 100);
    els.progressFill.style.width = `${pct}%`;
    els.essentialCountText.textContent = `${reqDone} of ${reqItems.length} essential items ready`;

    els.reqReadyNum.textContent = `${reqDone} / ${reqItems.length}`;
    els.optReadyNum.textContent = `${optDone} / ${optItems.length}`;

    if (pct === 100) {
      els.proceedHint.textContent = "All required documents are ticked — you are ready to upload!";
    } else {
      const left = reqItems.length - reqDone;
      els.proceedHint.textContent = `${left} required item${left === 1 ? "" : "s"} remaining before upload.`;
    }
  }

  function renderActiveProcess() {
    const proc = getActiveProcess();

    els.processBadges.innerHTML = proc.badges
      .map((b) => `<span class="badge ${b.cls}">${escapeHtml(b.label)}</span>`)
      .join("");
    els.processTitle.textContent = proc.name;
    els.processDesc.textContent = proc.description;

    els.sideProcessName.textContent = proc.name;
    els.sideMetaGrid.innerHTML = `
      <div class="meta-row"><span>Turnaround</span><strong>${escapeHtml(proc.turnaround)}</strong></div>
      <div class="meta-row"><span>Pricing</span><strong>${escapeHtml(proc.startingPrice)}</strong></div>
      <div class="meta-row"><span>Confirmation</span><strong>${escapeHtml(proc.confirmation)}</strong></div>
      <div class="meta-row"><span>Delivery</span><strong>${escapeHtml(proc.delivery)}</strong></div>
    `;

    // Filter chips state
    els.filterRow.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.filter === state.filter);
    });

    // Groups
    let totalShown = 0;
    const html = proc.groups
      .map((group) => {
        const filtered = group.items.filter((item) => {
          const checked = isItemChecked(item.id);
          if (state.filter === "required") return item.required;
          if (state.filter === "pending") return !checked;
          if (state.filter === "done") return checked;
          return true;
        });

        if (!filtered.length) return "";
        totalShown += filtered.length;
        const doneInGroup = group.items.filter((i) => isItemChecked(i.id)).length;

        return `
          <div class="group-card">
            <div class="group-header">
              <div>
                <h3>${escapeHtml(group.title)}</h3>
                <p>${escapeHtml(group.subtitle)}</p>
              </div>
              <span class="group-count">${doneInGroup} / ${group.items.length}</span>
            </div>
            <ul class="item-list">
              ${filtered
                .map((item) => {
                  const checked = isItemChecked(item.id);
                  const expanded = state.expandedWhy.has(item.id);
                  return `
                    <li class="doc-item ${checked ? "checked" : ""}">
                      <div class="doc-item-row">
                        <input type="checkbox" id="chk-${escapeHtml(item.id)}" data-item-id="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
                        <div class="doc-item-body">
                          <div class="doc-item-title-row">
                            <label class="doc-item-title" for="chk-${escapeHtml(item.id)}">${escapeHtml(item.title)}</label>
                            <span class="req-pill ${item.required ? "must" : "opt"}">${item.required ? "Required" : "Optional"}</span>
                          </div>
                          <p class="doc-item-desc">${escapeHtml(item.desc)}</p>
                          <button type="button" class="why-btn" data-why-id="${escapeHtml(item.id)}">
                            ${expanded ? "Hide reason ↑" : "Why is this needed? ↓"}
                          </button>
                          ${expanded ? `<p class="why-note">${escapeHtml(item.why)}</p>` : ""}
                        </div>
                      </div>
                    </li>`;
                })
                .join("")}
            </ul>
          </div>`;
      })
      .join("");

    els.checklistGroups.innerHTML =
      totalShown > 0
        ? html
        : `<div class="empty-filter">No items match this filter yet. Try switching back to <strong>All items</strong>.</div>`;

    renderStats(proc);
    renderProcessStrip();
  }

  function bindEvents() {
    els.processStrip.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-process-id]");
      if (!btn) return;
      state.activeProcessId = btn.dataset.processId;
      state.filter = "all";
      renderActiveProcess();
    });

    els.filterRow.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-filter]");
      if (!chip) return;
      state.filter = chip.dataset.filter;
      renderActiveProcess();
    });

    els.checklistGroups.addEventListener("change", (e) => {
      const input = e.target;
      if (input.type !== "checkbox") return;
      const id = input.dataset.itemId;
      state.checked[id] = input.checked;
      saveCheckedState();
      renderActiveProcess();
    });

    els.checklistGroups.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-why-id]");
      if (!btn) return;
      const id = btn.dataset.whyId;
      if (state.expandedWhy.has(id)) {
        state.expandedWhy.delete(id);
      } else {
        state.expandedWhy.add(id);
      }
      renderActiveProcess();
    });

    els.resetProcessBtn.addEventListener("click", () => {
      const proc = getActiveProcess();
      getAllItems(proc).forEach((item) => {
        delete state.checked[item.id];
      });
      saveCheckedState();
      renderActiveProcess();
      showToast(`Reset checklist for ${proc.name}.`);
    });

    els.proceedBtn.addEventListener("click", () => {
      const proc = getActiveProcess();
      const reqItems = getAllItems(proc).filter((i) => i.required);
      const remaining = reqItems.filter((i) => !isItemChecked(i.id)).length;
      if (remaining > 0) {
        showToast(`You still have ${remaining} required item${remaining === 1 ? "" : "s"} to prepare.`);
      } else {
        showToast(`All required documents ready for ${proc.name}!`);
      }
    });

    els.copyBtn.addEventListener("click", () => {
      const proc = getActiveProcess();
      const lines = [
        `Transcheck Required Documents — ${proc.name}`,
        `Turnaround: ${proc.turnaround} | ${proc.startingPrice}`,
        ""
      ];
      proc.groups.forEach((g) => {
        lines.push(`${g.title}:`);
        g.items.forEach((item) => {
          const mark = isItemChecked(item.id) ? "x" : " ";
          const tag = item.required ? "Required" : "Optional";
          lines.push(`- [${mark}] ${item.title} (${tag})`);
        });
        lines.push("");
      });

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(lines.join("\n"))
          .then(() => showToast(`Copied ${proc.name} checklist.`))
          .catch(() => showToast("Use Print Checklist to save a copy."));
      } else {
        showToast("Use Print Checklist to save a copy.");
      }
    });

    els.printBtn.addEventListener("click", () => window.print());
  }

  renderActiveProcess();
  bindEvents();
})();
