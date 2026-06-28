import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cvData } from '../data/cvData';

const PrintButton = () => {
  const { t, i18n } = useTranslation();
  const [isGenerating, setIsGenerating] = useState(false);

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function truncateText(text, maxChars = 160) {
    if (!text) return '';
    const normalized = String(text).replace(/\s+/g, ' ').trim();
    if (normalized.length <= maxChars) return normalized;
    const slice = normalized.slice(0, maxChars);
    const lastBreak = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf(' '));
    const cut = lastBreak > 60 ? slice.slice(0, lastBreak) : slice;
    return cut.replace(/[\s.,;:]+$/, '') + '…';
  }

  function tExists(key) {
    if (!key) return false;
    const v = t(key);
    return Boolean(v) && v !== key;
  }

  function getShortDescription(keyOrText, fallbackMax = 160) {
    if (!keyOrText) return '';
    const shortKey = `${keyOrText}-short`;
    if (tExists(shortKey)) return t(shortKey);
    if (tExists(keyOrText)) return truncateText(t(keyOrText), fallbackMax);
    return truncateText(String(keyOrText), fallbackMax);
  }

  function buildPrintHTML() {
    const isArabic = i18n.language && i18n.language.toLowerCase().startsWith('ar');
    const dir = isArabic ? 'rtl' : 'ltr';
    const lang = isArabic ? 'ar' : 'en';

    const githubDisplay = (cvData.contact.github || '').replace(/^https?:\/\//, '');

    // Sidebar Data
    const softSkillsHTML = (cvData.softSkills || []).map(key => `
      <div class="skill-item">
        <div class="skill-dot"></div>
        <span>${escapeHTML(t(key))}</span>
      </div>
    `).join('');

    const languagesHTML = (cvData.languages || []).map(l => `
      <div class="lang-item">
        <div class="lang-info">
          <span>${escapeHTML(t(l.key))}</span>
          <span>${l.level}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${l.level}%"></div>
        </div>
      </div>
    `).join('');

    // Main Content Data
    const technicalSkillsHTML = [
      { labelKey: 'frontend-development', skills: cvData.technicalSkills.frontend },
      { labelKey: 'backend-development', skills: cvData.technicalSkills.backend },
      { labelKey: 'tools-development', skills: cvData.technicalSkills.tools }
    ].map(cat => `
      <div class="skill-cat">
        <div class="skill-cat-title">${escapeHTML(t(cat.labelKey))}</div>
        <div class="skill-list">${escapeHTML(cat.skills.join(', '))}</div>
      </div>
    `).join('');

    const projectsHTML = (cvData.projects || []).slice(0, 3).map(project => {
      const techNames = (project.techBadges || []).map(tb => tb.name).join(', ');
      return `
      <div class="project-item">
        <div class="item-header">
          <div class="item-title">${escapeHTML(t(project.title))}</div>
          <div class="tech-stack">${escapeHTML(techNames)}</div>
        </div>
        <div class="item-desc">${escapeHTML(getShortDescription(project.description, 180))}</div>
      </div>
    `;
    }).join('');

    const experienceLines = [
      t('doing'),
      t('react-next-features'),
      t('collaborated-platform'),
      t('enhanced-ui')
    ].filter(Boolean).map(s => escapeHTML(s).replace(/\.+$/, '')).join('. ') + '.';

    const styles = `
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap');
      @import url('https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;700&family=Amiri:ital,wght@0,400;0,700;1,400&display=swap');

      @page { size: A4; margin: 0; }
      html, body { width: 210mm; height: 297mm; margin: 0; padding: 0; }
      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
        font-family: 'Poppins', sans-serif;
        background-color: #ffffff;
      }
      * { box-sizing: border-box; }

      .page {
        width: 210mm;
        height: 297mm;
        background: #ffffff;
        color: #333;
        overflow: hidden;
        display: flex;
        flex-direction: ${isArabic ? 'row-reverse' : 'row'};
      }

      /* Sidebar Styles */
      .sidebar {
        width: 75mm;
        height: 297mm;
        background-color: #112240;
        color: #ffffff;
        padding: 12mm 8mm;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .profile-img {
        width: 45mm;
        height: 45mm;
        border-radius: 50%;
        border: 1.5mm solid #00aaff;
        margin-bottom: 8mm;
        object-fit: cover;
        background-color: #fff;
      }
      .sidebar-section {
        width: 100%;
        margin-bottom: 6mm;
      }
      .sidebar-title {
        font-size: 13pt;
        font-weight: 700;
        color: #00aaff;
        border-bottom: 1px solid rgba(0, 170, 255, 0.3);
        padding-bottom: 3pt;
        margin-bottom: 8pt;
        text-transform: uppercase;
        letter-spacing: 0.5pt;
      }
      .contact-item {
        display: flex;
        align-items: center;
        gap: 10pt;
        margin-bottom: 8pt;
        font-size: 9pt;
      }
      .contact-item i {
        color: #00aaff;
        width: 14pt;
        text-align: center;
        font-size: 11pt;
      }
      .contact-item span, .contact-item a {
        color: #e0e0e0;
        text-decoration: none;
      }
      .skill-item {
        display: flex;
        align-items: center;
        gap: 8pt;
        margin-bottom: 5pt;
        font-size: 9.5pt;
        color: #e0e0e0;
      }
      .skill-dot {
        width: 4pt;
        height: 4pt;
        background-color: #00aaff;
        border-radius: 50%;
      }
      .lang-item {
        margin-bottom: 10pt;
      }
      .lang-info {
        display: flex;
        justify-content: space-between;
        font-size: 9pt;
        margin-bottom: 4pt;
        color: #e0e0e0;
      }
      .progress-bar {
        height: 4pt;
        background-color: #1a2a47;
        border-radius: 2pt;
        overflow: hidden;
      }
      .progress-fill {
        height: 100%;
        background-color: #00aaff;
      }

      /* Main Content Styles */
      .main-content {
        flex: 1;
        padding: 10mm 12mm;
        height: 297mm;
        display: flex;
        flex-direction: column;
      }
      .header {
        margin-bottom: 6mm;
      }
      .name {
        font-size: 32pt;
        font-weight: 700;
        color: #112240;
        margin: 0;
        line-height: 1;
      }
      .professional-title {
        font-size: 16pt;
        color: #00aaff;
        font-weight: 400;
        margin-top: 4pt;
      }
      .section {
        margin-bottom: 5mm;
      }
      .section-title {
        font-size: 15pt;
        font-weight: 700;
        color: #112240;
        border-bottom: 2pt solid #00aaff;
        padding-bottom: 2pt;
        margin-bottom: 6pt;
        display: flex;
        align-items: center;
        gap: 8pt;
        text-transform: uppercase;
      }
      .section-title i {
        color: #00aaff;
        font-size: 13pt;
      }
      .summary-text {
        font-size: 10.5pt;
        line-height: 1.5;
        text-align: justify;
        color: #444;
      }
      .experience-item, .project-item {
        margin-bottom: 8pt;
      }
      .item-header {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-bottom: 3pt;
      }
      .item-title {
        font-weight: 700;
        font-size: 11.5pt;
        color: #112240;
      }
      .item-subtitle {
        font-style: italic;
        font-size: 10pt;
        color: #666;
      }
      .item-desc {
        font-size: 10pt;
        line-height: 1.4;
        text-align: justify;
        color: #444;
      }
      .tech-stack {
        font-size: 9pt;
        color: #00aaff;
        font-weight: 600;
      }
      .skills-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12pt;
      }
      .skill-cat-title {
        font-weight: 700;
        font-size: 10.5pt;
        margin-bottom: 3pt;
        color: #112240;
      }
      .skill-list {
        font-size: 10pt;
        color: #444;
        line-height: 1.4;
      }

      [dir='rtl'] {
        font-family: 'Noto Naskh Arabic', serif;
      }
      [dir='rtl'] .sidebar-title, [dir='rtl'] .section-title {
        text-align: right;
        flex-direction: row-reverse;
      }
      [dir='rtl'] .contact-item, [dir='rtl'] .skill-item {
        flex-direction: row-reverse;
      }
      [dir='rtl'] .item-header {
        flex-direction: row-reverse;
      }
      [dir='rtl'] .name, [dir='rtl'] .professional-title {
        text-align: right;
      }
    `;

    return `<!doctype html>
      <html lang="${lang}" dir="${dir}">
      <head>
        <meta charset="utf-8" />
        <title>${escapeHTML(t('full-name'))} - CV</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
        <style>${styles}</style>
      </head>
      <body>
        <div class="page">
          <div class="sidebar">
            <img src="/face.png" class="profile-img" alt="Profile">

            <div class="sidebar-section">
              <div class="sidebar-title">${escapeHTML(t('contact'))}</div>
              <div class="contact-item">
                <i class="fas fa-envelope"></i>
                <a href="mailto:${cvData.contact.email}">${escapeHTML(cvData.contact.email)}</a>
              </div>
              <div class="contact-item">
                <i class="fas fa-phone"></i>
                <span dir="ltr">${escapeHTML(cvData.contact.phone)}</span>
              </div>
              <div class="contact-item">
                <i class="fab fa-github"></i>
                <span>${escapeHTML(githubDisplay)}</span>
              </div>
              <div class="contact-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>${escapeHTML(t('location'))}</span>
              </div>
            </div>

            <div class="sidebar-section">
              <div class="sidebar-title">${escapeHTML(t('soft-skills'))}</div>
              ${softSkillsHTML}
            </div>

            <div class="sidebar-section">
              <div class="sidebar-title">${escapeHTML(t('languages'))}</div>
              ${languagesHTML}
            </div>
          </div>

          <div class="main-content">
            <div class="header">
              <h1 class="name">${escapeHTML(t('full-name'))}</h1>
              <div class="professional-title">${escapeHTML(t('fullStackDeveloper'))}</div>
            </div>

            <div class="section">
              <div class="section-title"><i class="fas fa-user"></i> ${escapeHTML(t('professional-summary'))}</div>
              <div class="summary-text">${escapeHTML(t('passionate-developer'))}</div>
            </div>

            <div class="section">
              <div class="section-title"><i class="fas fa-laptop-code"></i> ${escapeHTML(t('technical-skills'))}</div>
              <div class="skills-grid">
                ${technicalSkillsHTML}
              </div>
            </div>

            <div class="section">
              <div class="section-title"><i class="fas fa-briefcase"></i> ${escapeHTML(t('experience'))}</div>
              <div class="experience-item">
                <div class="item-header">
                  <div class="item-title">${escapeHTML(t('software-developer'))}</div>
                  <div class="item-subtitle">2023 - ${escapeHTML(t('present'))}</div>
                </div>
                <div class="item-desc">${experienceLines}</div>
              </div>
            </div>

            <div class="section">
              <div class="section-title"><i class="fas fa-project-diagram"></i> ${escapeHTML(t('projects'))}</div>
              ${projectsHTML}
            </div>

            <div class="section">
              <div class="section-title"><i class="fas fa-graduation-cap"></i> ${escapeHTML(t('education'))}</div>
              <div class="experience-item">
                <div class="item-header">
                  <div class="item-title">${escapeHTML(t('university-name'))}</div>
                  <div class="item-subtitle">2023</div>
                </div>
                <div class="item-desc">${escapeHTML(t('name-of-university'))}</div>
              </div>
            </div>
          </div>
        </div>
      </body>
      </html>`;
  }

  const handlePrint = async () => {
    if (isGenerating) return;
    setIsGenerating(true);

    try {
      const html = buildPrintHTML();
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');

      if (isMobile) {
        const printWindow = window.open('', '_blank');
        if (!printWindow) throw new Error('Popup blocked');

        // Inject auto-print script into the HTML to print from the child window on load
        const autoPrintHtml = html.replace(
          '</body>',
          `<script>(function(){
            function onReady(cb){ if(document.readyState==='complete'||document.readyState==='interactive'){ setTimeout(cb,0); } else { window.addEventListener('load', cb, { once: true }); } }
            onReady(function(){ setTimeout(function(){ try { window.focus(); window.print(); } catch(e) {} }, 300); });
            // Do not auto-close; let the user close after printing to avoid mobile browser issues
          })();</script></body>`
        );

        printWindow.document.open();
        printWindow.document.write(autoPrintHtml);
        printWindow.document.close();

        // Release UI state shortly after opening the print window
        setTimeout(() => setIsGenerating(false), 500);
        return;
      }

      const iframe = document.createElement('iframe');
      iframe.setAttribute('title', 'cv-print-frame');
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '210mm';
      iframe.style.height = '297mm';
      iframe.style.opacity = '0';
      iframe.style.pointerEvents = 'none';
      iframe.style.zIndex = '-1';
      document.body.appendChild(iframe);

      const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
      iframeDoc.open();
      iframeDoc.write(html);
      iframeDoc.close();

      await new Promise(resolve => setTimeout(resolve, 150));

      const iframeWin = iframe.contentWindow;
      const cleanup = () => {
        try { document.body.removeChild(iframe); } catch (e) { console.error(e); }
        setIsGenerating(false);
      };

      // Attempt reliable cleanup after printing
      let cleanupDone = false;
      const doCleanupOnce = () => {
        if (cleanupDone) return; cleanupDone = true; cleanup();
      };
      iframeWin.onafterprint = doCleanupOnce;

      // Some browsers need a small delay before print
      setTimeout(() => {
        try {
          iframeWin.focus();
          iframeWin.print();
        } catch (e) {
          console.error(e);
          doCleanupOnce();
        }
      }, 50);

      // Fallback cleanup if afterprint does not fire
      setTimeout(doCleanupOnce, 3000);
    } catch (error) {
      console.error('Print failed:', error);
      setIsGenerating(false);
      alert(t('pdf-error', 'Failed to generate PDF. Please try again.'));
    }
  };

  return (
    <button
      onClick={handlePrint}
      className={`print-button theme-toggle-button ${isGenerating ? 'generating' : ''}`}
      title={t('print-cv', 'Print CV')}
      disabled={isGenerating}
    >
      <i className={`fas ${isGenerating ? 'fa-spinner fa-spin' : 'fa-print'}`}></i>
    </button>
  );
};

export default PrintButton;


