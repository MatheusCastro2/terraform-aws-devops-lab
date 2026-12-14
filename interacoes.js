import { createElement, createRoot, useState } from './assets/react-runtime.js';

const areas = [
  {
    id: 'cloud',
    label: 'Cloud',
    title: 'Infraestrutura na AWS',
    description: 'Operação de servidores Linux, armazenamento e DNS em ambientes de produção.',
    tools: [['ec2', 'EC2'], ['s3', 'S3'], ['route53', 'Route 53'], ['linux', 'Linux']],
    href: '#certificacoes',
    linkText: 'Ver certificações',
  },
  {
    id: 'automacao',
    label: 'Automação',
    title: 'Pipelines e scripts',
    description: 'Automação de rotinas de infraestrutura, da coleta de métricas à restauração de bancos PostgreSQL.',
    tools: [['azuredevops', 'Azure DevOps'], ['terraform', 'Terraform'], ['bash', 'Bash'], ['python', 'Python'], ['sql', 'SQL']],
    href: '#habilidades',
    linkText: 'Ver habilidades',
  },
  {
    id: 'observabilidade',
    label: 'Observabilidade',
    title: 'Métricas, logs e alertas',
    description: 'Monitoramento de servidores e PostgreSQL, com métricas de recursos e desempenho de consultas.',
    tools: [['grafana', 'Grafana'], ['zabbix', 'Zabbix'], ['prometheus', 'Prometheus'], ['postgresql', 'PostgreSQL']],
    href: '#projetos',
    linkText: 'Ver projetos',
  },
];

const stages = [
  {
    id: 'postgresql',
    label: 'PostgreSQL',
    description: 'A cada 30 segundos, um script consulta o banco e grava as métricas em um arquivo .prom.',
  },
  {
    id: 'node-exporter',
    label: 'Node Exporter',
    description: 'Lê o arquivo .prom e expõe as métricas no endpoint do servidor.',
  },
  {
    id: 'prometheus',
    label: 'Prometheus',
    description: 'Consulta o endpoint do Node Exporter e armazena as séries temporais.',
  },
  {
    id: 'grafana',
    label: 'Grafana',
    description: 'Consulta o Prometheus para visualizar disponibilidade, conexões, locks e uso de cache.',
  },
];

function OptionButton({ option, selected, controls, onSelect }) {
  return createElement('button', {
    type: 'button',
    className: 'option-button',
    'aria-pressed': selected === option,
    'aria-controls': controls,
    onClick: () => onSelect(option),
  }, option.label);
}

function FocusExplorer() {
  const [area, setArea] = useState(areas[0]);

  return createElement('div', null,
    createElement('div', { className: 'focus-options', role: 'group', 'aria-label': 'Escolher área' },
      areas.map(option => createElement(OptionButton, {
        key: option.id,
        option,
        selected: area,
        controls: 'focus-content',
        onSelect: setArea,
      })),
    ),
    createElement('div', { className: 'focus-content', id: 'focus-content', 'aria-live': 'polite' },
      createElement('div', { className: 'option-content', key: area.id },
        createElement('h2', null, area.title),
        createElement('p', null, area.description),
        createElement('ul', { className: 'tech-list focus-stack', role: 'list', 'aria-label': 'Tecnologias' },
          area.tools.map(([icon, name]) => createElement('li', { key: icon },
            createElement('img', {
              className: 'tech-icon',
              src: `assets/tecnologias/${icon}.svg`,
              alt: '',
              width: 18,
              height: 18,
            }),
            name,
          )),
        ),
      ),
    ),
    createElement('a', { className: 'focus-link', href: area.href },
      area.linkText,
      createElement('span', { 'aria-hidden': true }, '↗'),
    ),
  );
}

function PipelineExplorer() {
  const [stage, setStage] = useState(stages[0]);

  return createElement('div', { className: 'pipeline-explorer' },
    createElement('ol', { className: 'pipeline', 'aria-label': 'Fluxo das métricas do PostgreSQL' },
      stages.map(option => createElement('li', { key: option.id },
        createElement(OptionButton, {
          option,
          selected: stage,
          controls: 'pipeline-description',
          onSelect: setStage,
        }),
      )),
    ),
    createElement('p', { className: 'pipeline-description', id: 'pipeline-description', 'aria-live': 'polite' },
      createElement('span', { className: 'option-content', key: stage.id }, stage.description),
    ),
  );
}

createRoot(document.getElementById('focus-explorer')).render(createElement(FocusExplorer));
createRoot(document.getElementById('pipeline-explorer')).render(createElement(PipelineExplorer));
