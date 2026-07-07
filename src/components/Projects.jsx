import { useTranslation } from 'react-i18next';
import Icon from './Icon';

const renderProjectDescription = (description, t) => {
  const text = t(description);
  const bullets = text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('-'))
    .map((line) => line.replace(/^-\s*/, ''));

  if (bullets.length > 0) {
    return (
      <ul className="project-description-list">
        {bullets.map((bullet, index) => (
          <li key={index}>{bullet}</li>
        ))}
      </ul>
    );
  }

  return <p>{text}</p>;
};

const Projects = ({ projects }) => {
  const { t } = useTranslation();

  const defaultProjects = [
    {
      title: 'maraqi-families',
      description: 'maraqi-families-desc',
      link: 'https://maraqi.cloud/',
      linkIcon: 'ExternalLink',
      techBadges: [
        { name: 'Next.js', icon: 'Atom' },
        { name: 'TypeScript', icon: 'FileCode2' },
        { name: 'Prisma', icon: 'Database' },
        { name: 'PostgreSQL', icon: 'Database' },
        { name: 'Tailwind CSS', icon: 'Layers' },
        { name: 'ImageKit', icon: 'Image' },
        { name: 'JWT', icon: 'Shield' }
      ]
    },
    {
      title: 'rai-platform',
      description: 'rai-platform-desc',
      link: 'https://raiplatform.net/',
      linkIcon: 'ExternalLink',
      techBadges: [
        { name: 'Django', icon: 'Code2' },
        // { name: 'DRF', icon: 'Code2' },
        { name: 'Vue 3', icon: 'Layers' },
        { name: 'MySQL', icon: 'Database' },
        { name: 'Gemini AI', icon: 'Sparkles' },
        { name: 'Vite', icon: 'Zap' },
        // { name: 'Pinia', icon: 'Box' },
        { name: 'Tailwind CSS', icon: 'Layers' }
      ]
    },
    {
      title: 'madarat-alafiq',
      description: 'madarat-alafiq-desc',
      link: 'https://madartaalafiq.com/',
      linkIcon: 'ExternalLink',
      techBadges: [
        { name: 'Next.js', icon: 'Atom' },
        { name: 'TypeScript', icon: 'FileCode2' },
        { name: 'Tailwind CSS', icon: 'Layers' },
        { name: 'next-intl', icon: 'Globe' },
        { name: 'GSAP', icon: 'Zap' },
        { name: 'Motion', icon: 'Sparkles' }
      ]
    }
  ];

  const projectsList = projects || defaultProjects;

  return (
    <section className="section section-gradient section-hover-effect animate-section-4">
      <h2 className="section-title section-title-gradient section-title-underline">
        <Icon name="GitBranch" size="xl" />
        <span>{t('projects')}</span>
      </h2>

      {projectsList.map((project, index) => (
        <div key={index}>
          <div>
            <div className="project-header">
              {project.link && (
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link-button"
                >
                  <Icon name={project.linkIcon} size="sm" />
                </a>
              )}
              <h3>{t(project.title)}</h3>
              {project.techBadges.map((tech, techIndex) => (
                <span key={techIndex} className="tech-badge">
                  <Icon name={tech.icon} size="sm" />
                  {tech.name}
                </span>
              ))}
            </div>
            {renderProjectDescription(project.description, t)}
          </div>
          
          {index < projectsList.length - 1 && (
            <div className="project-divider"></div>
          )}
        </div>
      ))}
    </section>
  );
};

export default Projects;
