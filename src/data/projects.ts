import type { LabProject, Project } from '@/types/content'

/**
 * Projetos em destaque. A ordem define a posição no grid bento da página /projects
 * (ver `bento` em `components/projects/ProjectCards.tsx`). O item com `featured: true`
 * é o card grande e também aparece na prévia da home.
 */
export const projects: Project[] = [
  {
    id: 'rag',
    icon: 'bot',
    featured: true,
    tags: ['Python', 'LLM', 'RAG', 'Prompt engineering', 'Jupyter'],
    status: 'done',
    repo: 'https://github.com/lukinhapdm/rag-llm-chatbot-saude',
  },
  {
    id: 'goapp',
    icon: 'server',
    tags: ['Go', 'PostgreSQL', 'Docker'],
    status: 'wip',
    // TODO: adicionar `repo` quando o repositório for publicado
  },
  {
    id: 'buffet',
    icon: 'shopping',
    tags: ['Python', 'GUI'],
    status: 'done',
  },
  {
    id: 'agendei',
    icon: 'calendar',
    tags: ['React', 'Angular', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Turborepo'],
    status: 'done',
    repo: 'https://github.com/lukinhapdm/agendei-react-angular',
    url: 'https://agendei-react-angular.vercel.app',
    gallery: [
      {
        src: '/projects/agendei/booking.webp',
        key: 'booking',
        address: 'agendei-react-angular.vercel.app/b/barbearia-demo',
      },
      {
        src: '/projects/agendei/appointments.webp',
        key: 'appointments',
        address: 'agendei-react-angular.vercel.app/meus-agendamentos',
      },
      {
        src: '/projects/agendei/dashboard.webp',
        key: 'dashboard',
        address: 'agendei-react-angular-admin.vercel.app/dashboard',
      },
      {
        src: '/projects/agendei/agenda.webp',
        key: 'agenda',
        address: 'agendei-react-angular-admin.vercel.app/agenda',
      },
    ],
  },
  {
    id: 'nodeblog',
    icon: 'newspaper',
    tags: ['Node.js', 'Express', 'MongoDB', 'Passport', 'Handlebars'],
    status: 'done',
    repo: 'https://github.com/lukinhapdm/nodejs-learning/tree/main/ProjetoBlog',
    gallery: [
      { src: '/projects/nodeblog/home.webp', key: 'home', address: 'localhost:8081/' },
      {
        src: '/projects/nodeblog/postagem.webp',
        key: 'post',
        address: 'localhost:8081/postagem',
      },
      { src: '/projects/nodeblog/admin.webp', key: 'admin', address: 'localhost:8081/admin' },
      {
        src: '/projects/nodeblog/admin-postagens.webp',
        key: 'adminPosts',
        address: 'localhost:8081/admin/postagens',
      },
    ],
  },
  {
    id: 'gecko',
    icon: 'briefcase',
    tags: ['WordPress', 'Elementor', 'Google Tag Manager'],
    status: 'ongoing',
    showcase: [
      { id: 'glas', url: 'https://glasagencia.com.br/', image: '/projects/glas/home.webp' },
    ],
  },
]

/** Cards do Laboratório, na ordem de exibição. Descrições em `projects.lab.items.<id>`. */
export const labProjects: LabProject[] = [
  {
    id: 'cplusplus-learning',
    name: 'cplusplus-learning',
    language: 'C++',
    repo: 'https://github.com/lukinhapdm/cplusplus-learning',
  },
  {
    id: 'nodejs-learning',
    name: 'nodejs-learning',
    language: 'JavaScript',
    repo: 'https://github.com/lukinhapdm/nodejs-learning',
  },
  {
    id: 'python-learning',
    name: 'python-learning',
    language: 'Python',
    repo: 'https://github.com/lukinhapdm/python-learning',
  },
  {
    id: 'rest-api-learning',
    name: 'rest-api-learning',
    language: 'HTML',
    repo: 'https://github.com/lukinhapdm/rest-api-learning',
  },
  {
    id: 'go-learning',
    name: 'go-learning',
    language: 'Go',
    repo: 'https://github.com/lukinhapdm/go-learning',
  },
]
