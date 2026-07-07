import { useTranslation } from 'react-i18next';
import Icon from './Icon';
import { cvData } from '../data/cvData';

const Experience = () => {
  const { t } = useTranslation();
  const exp = cvData.experience;

  return (
    <section className="section section-gradient section-hover-effect animate-section-2">
      <h2 className="section-title section-title-gradient section-title-underline">
        <Icon name="Briefcase" size="xl" />
        <span>{t('professional-experience')}</span>
      </h2>
      <div>
        <h3>{t(exp.titleKey)}</h3>
        <p>{t(exp.companyKey)}</p>
        <span className="experience-date">{exp.dateRange}</span>
        <ul className="experience-list">
          {exp.bullets.map((bullet) => (
            <li key={bullet.key}>{t(bullet.key)}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;
