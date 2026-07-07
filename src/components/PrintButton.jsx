import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cvData } from '../data/cvData';
import Icon from './Icon';

const ACCENT_BLUE = '#2e5496';
const COMPANY_TEAL = '#1a7a6d';
const RULE_GREY = '#b8b8b8';
const SUB_BULLET_GREY = '#888888';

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

  function formatRichText(text) {
    if (!text) return '';
    return escapeHTML(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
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

  function getShortDescription(keyOrText, fallbackMax = 200) {
    if (!keyOrText) return '';
    const shortKey = `${keyOrText}-short`;
    if (tExists(shortKey)) return t(shortKey);
    if (tExists(keyOrText)) return truncateText(t(keyOrText), fallbackMax);
    return truncateText(String(keyOrText), fallbackMax);
  }

  function splitIntoBullets(text, maxBullets = 5) {
    if (!text) return [];
    const dashBullets = text
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.startsWith('-'))
      .map(s => s.replace(/^-\s*/, ''));
    if (dashBullets.length > 0) return dashBullets.slice(0, maxBullets);
    return text
      .split(/(?<=[.!?])\s+/)
      .map(s => s.trim())
      .filter(Boolean)
      .slice(0, maxBullets);
  }

  function getProjectBullets(descriptionKey, maxBullets = 5) {
    if (!descriptionKey) return [];
    if (tExists(descriptionKey)) {
      const bullets = splitIntoBullets(t(descriptionKey), maxBullets);
      if (bullets.length > 0) return bullets;
    }
    return splitIntoBullets(getShortDescription(descriptionKey, 220), maxBullets);
  }

  function buildSectionHeading(title) {
    return `<div class="section-heading"><span>${escapeHTML(title)}</span></div>`;
  }

  function buildPrintHTML() {
    const isArabic = i18n.language && i18n.language.toLowerCase().startsWith('ar');
    const dir = isArabic ? 'rtl' : 'ltr';
    const lang = isArabic ? 'ar' : 'en';

    const fullName = escapeHTML(t('full-name') || '');
    const docTitle = fullName ? `${fullName} CV` : 'CV';

    const githubUrl = cvData.contact.github || '';
    const githubDisplay = escapeHTML(githubUrl.replace(/^https?:\/\//, ''));
    const email = escapeHTML(cvData.contact.email);
    const phone = escapeHTML(cvData.contact.phone);
    const locationLabel = escapeHTML(t('location') || '');

    const contactParts = [
      githubUrl
        ? `<span class="contact-item"><a href="${escapeHTML(githubUrl)}">${githubDisplay}</a></span>`
        : `<span class="contact-item">${githubDisplay}</span>`,
      `<span class="contact-item"><a href="mailto:${email}">${email}</a></span>`,
      `<span class="contact-item" dir="ltr">${phone}</span>`,
      locationLabel
        ? `<span class="contact-item">${isArabic ? locationLabel : `Location: ${locationLabel}`}</span>`
        : ''
    ].filter(Boolean);

    const summaryText = formatRichText(t('passionate-developer') || '');

    const skillCategories = cvData.printSkillCategories || [];
    const skillsHTML = skillCategories.map(category => {
      const label = escapeHTML(t(category.labelKey) || category.labelKey);
      let skills = [];
      if (category.type === 'soft') {
        skills = (cvData.softSkills || []).map(key => t(key));
      } else if (category.field) {
        skills = cvData.technicalSkills[category.field] || [];
      }
      const list = escapeHTML(skills.join(', '));
      return `<div class="skills-line"><strong>${label}:</strong> ${list}</div>`;
    }).join('');

    const exp = cvData.experience || {};
    const expTitle = escapeHTML(t(exp.titleKey) || '');
    const expCompany = escapeHTML(t(exp.companyKey) || '');
    const expDate = escapeHTML(exp.dateRange || '');
    const expBullets = (exp.bullets || [])
      .map(bullet => `<li>${formatRichText(t(bullet.key) || '')}</li>`)
      .join('');

    const edu = cvData.education || {};
    const eduDegree = escapeHTML(t(edu.degreeKey) || '');
    const eduUniversity = escapeHTML(t(edu.universityKey) || '');
    const eduGpa = edu.gpa ? escapeHTML(String(edu.gpa)) : '';
    const gpaLabel = escapeHTML(t('gpa') || 'GPA');
    const eduDate = escapeHTML(edu.dateRange || '');

    const projects = (cvData.projects || []).slice(0, 5);
    const projectsHTML = projects.map(project => {
      const title = escapeHTML(t(project.title) || project.title);
      const techNames = (project.techBadges || []).map(tb => tb.name);
      const techLine = techNames.length
        ? `<em>${escapeHTML(techNames.join(' · '))}</em>`
        : '';
      const desc = getShortDescription(project.description, 220);
      const subBullets = getProjectBullets(project.description, 4)
        .map(line => `<li>${formatRichText(line)}</li>`)
        .join('');

      return `
        <div class="project-entry">
          <ul class="bullets project-bullets">
            <li class="project-title-item">
              <span class="project-title"><strong>${title}</strong></span>
              ${techLine ? `<span class="project-sep"> | </span>${techLine}` : ''}
              ${subBullets ? `<ul class="sub-bullets">${subBullets}</ul>` : ''}
            </li>
          </ul>
        </div>
      `;
    }).join('');

    const certifications = cvData.certifications || [];
    const certificationsHTML = certifications.length
      ? certifications.map(cert => {
          const name = escapeHTML(t(cert.nameKey) || cert.name || '');
          const linkLabel = escapeHTML(t(cert.linkLabelKey) || cert.linkLabel || 'Certification');
          const link = escapeHTML(cert.url || '#');
          return `<li>${name}: <a href="${link}">${linkLabel}</a></li>`;
        }).join('')
      : '';

    const languagesHTML = (cvData.languages || [])
      .map(langItem => {
        const name = escapeHTML(t(langItem.key));
        const proficiency = escapeHTML(
          langItem.proficiencyKey && tExists(langItem.proficiencyKey)
            ? t(langItem.proficiencyKey)
            : `${langItem.level}%`
        );
        return `<li><strong>${name}:</strong> ${proficiency}</li>`;
      })
      .join('');

    const styles = `
      @page { size: A4; margin: 8mm; }
      html, body {
        width: auto;
        max-width: 100%;
        margin: 0;
        padding: 0;
      }
      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
        font-family: Arial, Helvetica, Calibri, sans-serif;
        font-size: 10pt;
        line-height: 1.32;
        color: #000000;
        background: #ffffff;
      }
      * { box-sizing: border-box; }

      .page {
        width: 100%;
        min-height: auto;
        background: #ffffff;
        padding: 0;
      }

      .container {
        width: 100%;
        max-width: 100%;
        padding: 0;
      }

      .header {
        display: block;
        width: 100%;
        text-align: center;
        margin-bottom: 12pt;
      }

      .name {
        font-family: 'Times New Roman', Times, Georgia, serif;
        font-size: 22pt;
        font-weight: 700;
        margin: 0 0 5pt 0;
        color: #000000;
        letter-spacing: 0.2pt;
        text-align: center;
        width: 100%;
        white-space: normal;
        overflow-wrap: anywhere;
      }

      .contact {
        display: block;
        width: 100%;
        font-size: 9.5pt;
        line-height: 1.4;
        color: #000000;
        text-align: center;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      .contact-line {
        display: block;
        width: fit-content;
        max-width: 100%;
        margin: 0 auto;
        text-align: center;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
        unicode-bidi: plaintext;
      }

      .contact-item {
        display: inline;
        white-space: normal;
      }

      .contact a {
        color: ${ACCENT_BLUE};
        text-decoration: underline;
      }

      .contact .sep {
        display: inline-block;
        margin: 0 5pt;
        color: #000000;
        text-decoration: none;
      }

      .section {
        margin-bottom: 9pt;
      }

      .section-heading {
        display: flex;
        align-items: center;
        margin-bottom: 4pt;
      }

      .section-heading span {
        color: ${ACCENT_BLUE};
        font-weight: 700;
        font-size: 11pt;
        white-space: nowrap;
        margin-${isArabic ? 'left' : 'right'}: 8pt;
      }

      .section-heading::after {
        content: '';
        flex: 1;
        height: 0.6pt;
        background: ${RULE_GREY};
      }

      .summary p {
        margin: 0;
        text-align: justify;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      .skills-line {
        margin: 1.5pt 0;
        text-align: justify;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      .exp-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
        align-items: baseline;
        gap: 6pt;
        margin-bottom: 3pt;
      }

      .exp-title {
        font-weight: 700;
        justify-self: start;
        min-width: 0;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      .exp-company {
        font-style: italic;
        color: ${COMPANY_TEAL};
        text-align: center;
        justify-self: center;
        min-width: 0;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      .exp-date {
        justify-self: end;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      .edu-row {
        display: grid;
        grid-template-columns: ${edu.gpa ? 'minmax(0, 1.1fr) minmax(0, 1.2fr) auto auto' : 'minmax(0, 1.1fr) minmax(0, 1.2fr) auto'};
        align-items: baseline;
        gap: 8pt;
      }

      .edu-degree {
        font-weight: 700;
        font-style: italic;
        justify-self: start;
        min-width: 0;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      .edu-university {
        text-decoration: underline;
        text-align: center;
        justify-self: center;
        min-width: 0;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      .edu-gpa {
        font-weight: 700;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
        justify-self: end;
      }

      .edu-date {
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
        justify-self: end;
      }

      ul.bullets {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      ul.bullets > li {
        position: relative;
        padding-${isArabic ? 'right' : 'left'}: 11pt;
        margin-bottom: 2pt;
        text-align: justify;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      ul.bullets > li::before {
        content: '';
        position: absolute;
        ${isArabic ? 'right' : 'left'}: 0;
        top: 5pt;
        width: 4.5pt;
        height: 4.5pt;
        border-radius: 50%;
        background: ${ACCENT_BLUE};
      }

      ul.sub-bullets {
        list-style: none;
        padding: 0;
        margin: 2pt 0 0;
      }

      ul.sub-bullets > li {
        position: relative;
        padding-${isArabic ? 'right' : 'left'}: 10pt;
        margin-bottom: 1.5pt;
        text-align: justify;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      ul.sub-bullets > li::before {
        content: '–';
        position: absolute;
        ${isArabic ? 'right' : 'left'}: 0;
        top: 0;
        color: ${SUB_BULLET_GREY};
        font-weight: 400;
      }

      .project-entry {
        margin-bottom: 4pt;
      }

      .project-title-item::before {
        top: 4pt;
      }

      .project-title {
        font-weight: 700;
      }

      .project-sep {
        color: #000000;
      }

      .project-title-item em {
        font-style: italic;
      }

      .languages-inline {
        display: flex;
        flex-wrap: wrap;
        gap: 0;
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .languages-inline > li {
        position: relative;
        padding-${isArabic ? 'right' : 'left'}: 11pt;
        margin-${isArabic ? 'left' : 'right'}: 14pt;
      }

      .languages-inline > li::before {
        content: '';
        position: absolute;
        ${isArabic ? 'right' : 'left'}: 0;
        top: 5pt;
        width: 4.5pt;
        height: 4.5pt;
        border-radius: 50%;
        background: ${ACCENT_BLUE};
      }

      .certifications a {
        color: ${ACCENT_BLUE};
        text-decoration: underline;
      }

      [dir='rtl'] .exp-row,
      [dir='rtl'] .edu-row {
        direction: rtl;
      }

      [dir='rtl'] .header,
      [dir='rtl'] .name,
      [dir='rtl'] .contact,
      [dir='rtl'] .contact-line {
        text-align: center !important;
      }

      [dir='rtl'] .contact-line {
        direction: rtl;
      }

      @media print {
        html, body { width: auto; max-width: 100%; }
        .page { page-break-inside: avoid; break-inside: avoid; }
        .section { page-break-inside: avoid; break-inside: avoid; }
      }
    `;

    const certificationsSection = certificationsHTML
      ? `
        <div class="section certifications">
          ${buildSectionHeading(t('certifications') || 'Certifications')}
          <ul class="bullets">${certificationsHTML}</ul>
        </div>
      `
      : '';

    return `<!doctype html>
      <html lang="${lang}" dir="${dir}">
      <head>
        <meta charset="utf-8" />
        <title>${docTitle}</title>
        <style>${styles}</style>
      </head>
      <body>
        <div class="page">
          <div class="container">
            <div class="header">
              <h1 class="name">${fullName}</h1>
              <div class="contact">
                <span class="contact-line">${contactParts.join('<span class="sep">|</span>')}</span>
              </div>
            </div>

            <div class="section summary">
              ${buildSectionHeading(t('summary') || 'Summary')}
              <p>${summaryText}</p>
            </div>

            <div class="section skills">
              ${buildSectionHeading(t('skills') || 'Skills')}
              ${skillsHTML}
            </div>

            <div class="section experience">
              ${buildSectionHeading(t('professional-experience') || 'Professional Experience')}
              <div class="exp-row">
                <div class="exp-title">${expTitle}</div>
                <div class="exp-company">${expCompany}</div>
                <div class="exp-date">${expDate}</div>
              </div>
              <ul class="bullets">${expBullets}</ul>
            </div>

            <div class="section education">
              ${buildSectionHeading(t('education') || 'Education')}
              <div class="edu-row">
                <div class="edu-degree">${eduDegree}</div>
                <div class="edu-university">${eduUniversity}</div>
                ${eduGpa ? `<div class="edu-gpa">${gpaLabel}: ${eduGpa}</div>` : ''}
                <div class="edu-date">${eduDate}</div>
              </div>
            </div>

            <div class="section projects">
              ${buildSectionHeading(t('projects') || 'Projects')}
              ${projectsHTML}
            </div>

            ${certificationsSection}

            <div class="section languages-section">
              ${buildSectionHeading(t('languages') || 'Languages')}
              <ul class="languages-inline">${languagesHTML}</ul>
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

        const autoPrintHtml = html.replace(
          '</body>',
          `<script>(function(){
            function onReady(cb){ if(document.readyState==='complete'||document.readyState==='interactive'){ setTimeout(cb,0); } else { window.addEventListener('load', cb, { once: true }); } }
            onReady(function(){ setTimeout(function(){ try { window.focus(); window.print(); } catch(e) {} }, 300); });
          })();</script></body>`
        );

        printWindow.document.open();
        printWindow.document.write(autoPrintHtml);
        printWindow.document.close();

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
        try { document.body.removeChild(iframe); } catch (_) {}
        setIsGenerating(false);
      };

      let cleanupDone = false;
      const doCleanupOnce = () => {
        if (cleanupDone) return;
        cleanupDone = true;
        cleanup();
      };
      iframeWin.onafterprint = doCleanupOnce;

      setTimeout(() => {
        try {
          iframeWin.focus();
          iframeWin.print();
        } catch (_) {
          doCleanupOnce();
        }
      }, 50);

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
      <Icon name={isGenerating ? 'Loader2' : 'Printer'} size="md" spin={isGenerating} />
    </button>
  );
};

export default PrintButton;
