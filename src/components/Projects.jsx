import { useTranslation } from 'react-i18next';
import Icon from './Icon';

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
        { name: 'Prisma', icon: 'Database' }
      ]
    },
    {
      title: 'rai-platform',
      description: 'rai-platform-desc',
      link: 'https://raiplatform.net/',
      linkIcon: 'ExternalLink',
      techBadges: [
        { name: 'Vue.js', icon: 'Layers' },
        { name: 'Django', icon: 'Code2' }
      ]
    },
    {
      title: 'madarat-alafiq',
      description: 'madarat-alafiq-desc',
      link: 'https://madartaalafiq.com/',
      linkIcon: 'ExternalLink',
      techBadges: [
        { name: 'Next.js', icon: 'Atom' }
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
            <p>{t(project.description)}</p>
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
