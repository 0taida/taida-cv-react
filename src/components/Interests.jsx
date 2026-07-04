import { useTranslation } from 'react-i18next';
import Icon from './Icon';

const Interests = () => {
  const { t } = useTranslation();

  return (
    <section className="section section-gradient section-hover-effect animate-section-5">
      <h2 className="section-title section-title-gradient section-title-underline">
        <Icon name="Star" size="xl" />
        <span>{t('interests')}</span>
      </h2>
      <p>
        {t('enthusiastic-exploring')}
      </p>
    </section>
  );
};

export default Interests;
