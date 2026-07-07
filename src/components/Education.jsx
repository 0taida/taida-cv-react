import { useTranslation } from 'react-i18next';
import Icon from './Icon';
import { cvData } from '../data/cvData';

const Education = () => {
  const { t } = useTranslation();
  const education = cvData.education;

  return (
    <section className="section section-gradient section-hover-effect animate-section-5">
      <h2 className="section-title section-title-gradient section-title-underline">
        <Icon name="GraduationCap" size="xl" />
        <span>{t('education')}</span>
      </h2>
      <div>
        <h3>{t(education.degreeKey)}</h3>
        <p>{t(education.universityKey)}</p>
        <span className="experience-date">{education.dateRange}</span>
        <p>{t('gpa')}: {education.gpa}</p>
      </div>
    </section>
  );
};

export default Education;
