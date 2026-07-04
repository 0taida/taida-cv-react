import { useTranslation } from 'react-i18next';
import Icon from './Icon';

const ContactInfo = ({ contactData }) => {
  const { t } = useTranslation();

  const defaultContactData = {
    email: 'taida.dream@gmail.com',
    phone: '+967774126583',
    github: 'https://github.com/0taida',
    location: 'location'
  };

  const data = contactData || defaultContactData;

  return (
    <div className="sidebar-section">
      <div className="contact-info">
        <h3 className="animate-fade-in-up-custom">
          {t('contact')}
        </h3>
        <ul>
          <li className="animate-fade-in-delayed ">
            <Icon name="Mail" size="md" />
            <a
              href={`mailto:${data.email}`}
              dir="ltr"
              style={{ color: '#00aaff', textDecoration: 'none' }}
            >
              {data.shortEmail}
            </a>
          </li>
          <li className="animate-fade-in-delayed">
            <Icon name="Phone" size="md" />
            <a 
              href={`tel:${data.phone}`}
              dir="ltr" 
              style={{ color: '#00aaff', textDecoration: 'none' }}
            >
              {data.phone}
            </a>
          </li>
          <li className="animate-fade-in-delayed">
            <Icon name="Code2" size="md" />
            <a 
              href={data.github}
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ color: '#00aaff', textDecoration: 'none' }}
            >
              Github
            </a>
          </li>
          <li className="animate-fade-in-delayed">
            <Icon name="MapPin" size="md" />
            <span>{t(data.location)}</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ContactInfo;
