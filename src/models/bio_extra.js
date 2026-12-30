// Extra Biology (5) and Anatomy (5) procedural 3D particle models.
import { line, tube, TAU } from '../lib/sampling.js';
import { sphere, capsule, blob, pathTube, dots } from '../lib/shapes.js';
import { G } from './engines.js';

// ============================================================ BIOLOGY (5)
function plantCell() {
  const wall = [line([-140, -110, -80], [140, -110, -80], 100), line([-140, 110, -80], [140, 110, -80], 100), line([-140, -110, 80], [140, -110, 80], 100), line([-140, 110, 80], [140, 110, 80], 100), ...sphere([0, 0, 0], 150, 800)];
  const vacuole = blob([-20, 10, 0], [85, 65, 55], 700, 1);
  const nucleus = sphere([70, -30, 20], 40, 500);
  const chloro = [...capsule([-80, -60, 40], [-40, -60, 40], 18, 250), ...capsule([40, 65, -35], [80, 65, -35], 18, 250), ...capsule([-70, 55, -40], [-30, 55, -40], 18, 250)];
  return [
    G('Cell wall', [0.3, 0.9, 0.45], [0, 0, 160], 0, wall, { info: 'rigid cellulose wall giving plant cells structure' }),
    G('Central vacuole', [0.35, 0.75, 1.0], [-140, 20, 0], 0.1, vacuole, { info: 'stores water and maintains turgor pressure' }),
    G('Nucleus', [0.95, 0.5, 0.85], [140, -40, 0], 0.2, nucleus, { info: 'contains genetic DNA and coordinates cell activity' }),
    G('Chloroplasts', [0.2, 1.0, 0.3], [-60, -120, 0], 0.25, chloro, { info: 'converts sunlight into chemical energy via photosynthesis' }),
  ];
}

function neuron() {
  const soma = sphere([-120, 0, 0], 48, 700);
  const dendrites = [line([-150, 30, 0], [-210, 75, 25], 120), line([-150, -30, 0], [-210, -70, -20], 120), line([-135, 40, -25], [-185, 95, -50], 120), line([-135, -40, 25], [-185, -90, 50], 120)];
  const axon = pathTube([[-75, 0, 0], [0, 5, 0], [80, -5, 0], [160, 0, 0]], 10, 500);
  const myelin = [...capsule([-55, 2, 0], [-20, 4, 0], 20, 250), ...capsule([5, 3, 0], [45, -2, 0], 20, 250), ...capsule([70, -4, 0], [110, -2, 0], 20, 250)];
  const terminals = [line([160, 0, 0], [215, 45, 20], 120), line([160, 0, 0], [215, -45, -20], 120), ...dots([[215, 45, 20], [215, -45, -20]], 10, 120)];
  return [
    G('Cell body (Soma)', [0.95, 0.75, 0.3], [-140, 0, 0], 0, soma, { info: 'integrates incoming signals and houses the nucleus' }),
    G('Dendrites', [0.4, 0.85, 1.0], [-210, 0, 0], 0.1, dendrites, { info: 'branched receivers that pick up signals from other neurons' }),
    G('Axon', [1.0, 0.9, 0.5], [0, -90, 0], 0.15, axon, { info: 'long cable carrying electrical action potentials' }),
    G('Myelin sheath', [0.85, 0.95, 1.0], [30, 100, 0], 0.2, myelin, { info: 'insulating lipid layer that speeds up nerve impulses' }),
    G('Synaptic terminals', [1.0, 0.45, 0.6], [190, 0, 0], 0.25, terminals, { info: 'releases neurotransmitters across the synapse' }),
  ];
}

function mitochondrion() {
  const outer = capsule([-130, 0, 0], [130, 0, 0], 75, 900);
  const cristae = [pathTube([[-95, -40, 0], [-95, 40, 0], [-55, 40, 0], [-55, -40, 0], [-15, -40, 0], [-15, 40, 0], [25, 40, 0], [25, -40, 0], [65, -40, 0], [65, 40, 0], [95, 40, 0]], 8, 700)];
  const matrix = blob([0, 0, 0], [100, 40, 40], 450, 2);
  return [
    G('Outer membrane', [1.0, 0.55, 0.25], [0, 130, 0], 0, outer, { info: 'smooth protective boundary with porin channels' }),
    G('Cristae folds', [1.0, 0.85, 0.3], [0, -120, 0], 0.15, cristae, { info: 'folded inner membrane maximizing ATP production area' }),
    G('Matrix', [0.9, 0.35, 0.45], [0, 0, 130], 0.25, matrix, { info: 'interior space where the Krebs cycle runs' }),
  ];
}

function chloroplast() {
  const outer = blob([0, 0, 0], [155, 85, 85], 850, 3);
  const grana = [
    ...capsule([-70, -35, 0], [-70, 35, 0], 22, 300),
    ...capsule([0, -35, 20], [0, 35, 20], 22, 300),
    ...capsule([70, -35, -15], [70, 35, -15], 22, 300),
  ];
  const stroma = line([-70, 0, 0], [70, 0, -15], 250);
  return [
    G('Double membrane', [0.25, 0.85, 0.45], [0, 130, 0], 0, outer, { info: 'encloses the chloroplast and regulates transport' }),
    G('Thylakoid grana', [0.4, 1.0, 0.35], [0, -120, 0], 0.15, grana, { info: 'stacked chlorophyll discs where light reactions occur' }),
    G('Stroma', [0.6, 0.95, 0.7], [140, 0, 0], 0.25, stroma, { info: 'fluid-filled space where the Calvin cycle builds sugars' }),
  ];
}

function bacteriophage() {
  const head = sphere([0, 110, 0], 65, 700);
  const dnaCore = pathTube([[0, 145, 0], [20, 120, 20], [-20, 95, -20], [0, 75, 0]], 7, 300);
  const sheath = capsule([0, 45, 0], [0, -65, 0], 18, 500);
  const fibers = [];
  for (let i = 0; i < 6; i++) {
    const a = (TAU * i) / 6;
    const kx = 75 * Math.cos(a), kz = 75 * Math.sin(a);
    fibers.push(line([0, -65, 0], [kx, -95, kz], 100), line([kx, -95, kz], [kx * 1.4, -165, kz * 1.4], 100));
  }
  return [
    G('Capsid head', [0.45, 0.85, 1.0], [0, 140, 0], 0, head, { info: 'icosahedral protein shell protecting viral DNA' }),
    G('Viral DNA', [1.0, 0.4, 0.6], [120, 110, 0], 0.15, dnaCore, { info: 'genetic payload injected into the host bacterium' }),
    G('Contractile sheath', [0.85, 0.9, 0.45], [-120, 0, 0], 0.2, sheath, { info: 'spring-like tube that drives the needle through cell walls' }),
    G('Tail fibers', [0.6, 1.0, 0.75], [0, -140, 0], 0.25, fibers, { info: 'sensory legs that lock onto bacterial surface receptors' }),
  ];
}

// ============================================================ ANATOMY (5)
function liver() {
  const rightLobe = blob([45, 10, 0], [105, 80, 70], 900, 4);
  const leftLobe = blob([-85, 25, 10], [65, 50, 45], 500, 5);
  const gallbladder = sphere([25, -65, 45], 28, 350);
  const portal = pathTube([[0, -110, -10], [0, -30, 0], [45, 15, 0]], 11, 300);
  return [
    G('Right lobe', [0.78, 0.25, 0.25], [130, 20, 0], 0, rightLobe, { info: 'largest lobe: filters blood and produces bile' }),
    G('Left lobe', [0.88, 0.35, 0.32], [-130, 30, 0], 0.1, leftLobe, { info: 'smaller wedge-shaped lobe sitting over the stomach' }),
    G('Gallbladder', [0.35, 0.85, 0.45], [50, -130, 40], 0.2, gallbladder, { info: 'stores and concentrates bile for fat digestion' }),
    G('Portal vein', [0.45, 0.65, 1.0], [0, -130, -40], 0.25, portal, { info: 'delivers nutrient-rich blood from the digestive tract' }),
  ];
}

function stomach() {
  const fundus = sphere([-45, 85, 0], 55, 500);
  const body = blob([0, 0, 0], [75, 85, 55], 800, 6);
  const pylorus = capsule([35, -65, 0], [115, -45, 0], 28, 400);
  const esoph = capsule([-65, 130, 0], [-55, 190, 0], 18, 250);
  return [
    G('Fundus', [0.95, 0.55, 0.55], [-120, 100, 0], 0, fundus, { info: 'upper dome that collects gases and food' }),
    G('Gastric body', [0.9, 0.4, 0.45], [-110, -10, 0], 0.1, body, { info: 'main chamber churning food with hydrochloric acid' }),
    G('Pylorus', [1.0, 0.65, 0.45], [130, -70, 0], 0.2, pylorus, { info: 'muscular valve metering chyme into the small intestine' }),
    G('Esophagus', [0.95, 0.75, 0.75], [-60, 170, 0], 0.25, esoph, { info: 'muscular tube carrying food down from the throat' }),
  ];
}

function pancreas() {
  const head = blob([-95, -25, 0], [50, 60, 40], 550, 7);
  const body = capsule([-55, 0, 0], [65, 25, 0], 34, 600);
  const tail = capsule([65, 25, 0], [140, 50, -15], 22, 350);
  const duct = pathTube([[-95, -25, 15], [0, 10, 15], [130, 45, 0]], 7, 300);
  return [
    G('Pancreatic head', [0.95, 0.78, 0.35], [-140, -40, 0], 0, head, { info: 'nestles in the duodenum and secretes digestive enzymes' }),
    G('Body', [1.0, 0.85, 0.45], [0, 110, 0], 0.1, body, { info: 'contains islets of Langerhans producing insulin' }),
    G('Tail', [0.9, 0.7, 0.3], [140, 60, 0], 0.2, tail, { info: 'tapered end extending toward the spleen' }),
    G('Pancreatic duct', [0.4, 0.9, 1.0], [0, -110, 0], 0.25, duct, { info: 'carries enzyme-rich pancreatic juice to the intestine' }),
  ];
}

function thyroid() {
  const trachea = capsule([0, -120, -25], [0, 120, -25], 28, 600);
  const rightLobe = blob([55, 0, 15], [38, 65, 32], 550, 8);
  const leftLobe = blob([-55, 0, 15], [38, 65, 32], 550, 9);
  const isthmus = capsule([-35, -10, 25], [35, -10, 25], 18, 250);
  return [
    G('Right lobe', [0.95, 0.5, 0.6], [130, 0, 0], 0, rightLobe, { info: 'produces T3 and T4 hormones regulating metabolism' }),
    G('Left lobe', [0.95, 0.5, 0.6], [-130, 0, 0], 0.1, leftLobe, { info: 'butterfly-wing lobe wrapping the windpipe' }),
    G('Isthmus', [1.0, 0.65, 0.7], [0, -110, 80], 0.15, isthmus, { info: 'central bridge connecting the two thyroid lobes' }),
    G('Trachea', [0.65, 0.85, 1.0], [0, 120, -90], 0.25, trachea, { info: 'cartilage-ringed windpipe behind the thyroid' }),
  ];
}

function spleen() {
  const capsuleMesh = blob([0, 0, 0], [95, 65, 50], 850, 10);
  const redPulp = blob([15, 0, 0], [65, 45, 32], 500, 11);
  const whitePulp = dots([[-35, 15, 10], [-10, -20, 15], [25, 20, -10], [45, -10, 5]], 12, 350);
  const artery = pathTube([[-130, -20, 0], [-40, -5, 0], [20, 0, 0]], 10, 250);
  return [
    G('Splenic capsule', [0.65, 0.25, 0.45], [0, 120, 0], 0, capsuleMesh, { info: 'fibrous outer shell protecting the spleen' }),
    G('Red pulp', [0.9, 0.28, 0.35], [120, 0, 0], 0.15, redPulp, { info: 'filters out old red blood cells and recycles iron' }),
    G('White pulp', [0.85, 0.95, 1.0], [0, -120, 0], 0.2, whitePulp, { info: 'lymphatic tissue packed with immune T and B cells' }),
    G('Splenic artery', [1.0, 0.4, 0.4], [-130, -30, 0], 0.25, artery, { info: 'delivers oxygenated blood into the spleen' }),
  ];
}

export const BIOLOGY_EXTRA = [
  { name: 'Plant Cell', groups: plantCell, color: [0.3, 0.95, 0.45], tilt: 16, viewYaw: 0.4, fact: 'Cellulose wall · chloroplasts · central vacuole' },
  { name: 'Neuron', groups: neuron, color: [0.95, 0.8, 0.35], tilt: 12, viewYaw: 0.35, fact: '86 billion in the brain · signals up to 120 m/s' },
  { name: 'Mitochondrion', groups: mitochondrion, color: [1.0, 0.6, 0.25], tilt: 18, viewYaw: 0.45, fact: 'Powerhouse of the cell · produces ATP energy' },
  { name: 'Chloroplast', groups: chloroplast, color: [0.3, 0.95, 0.4], tilt: 15, viewYaw: 0.4, fact: 'Captures sunlight · splits water · builds glucose' },
  { name: 'Bacteriophage', groups: bacteriophage, color: [0.45, 0.85, 1.0], tilt: 10, viewYaw: 0.5, fact: 'Viral nanomachine · infects bacteria with DNA' },
];

export const ANATOMY_EXTRA = [
  { name: 'Liver', groups: liver, color: [0.82, 0.3, 0.3], tilt: 14, viewYaw: 0.35, fact: '500+ metabolic functions · regenerates tissue' },
  { name: 'Stomach', groups: stomach, color: [0.95, 0.48, 0.48], tilt: 12, viewYaw: 0.3, fact: 'pH 1.5–2.0 acid · digests proteins & kills microbes' },
  { name: 'Pancreas', groups: pancreas, color: [0.95, 0.8, 0.38], tilt: 14, viewYaw: 0.35, fact: 'Produces insulin & digestive enzymes' },
  { name: 'Thyroid Gland', groups: thyroid, color: [0.95, 0.52, 0.62], tilt: 10, viewYaw: 0.25, fact: 'Butterfly-shaped gland · controls metabolism' },
  { name: 'Spleen', groups: spleen, color: [0.75, 0.28, 0.42], tilt: 15, viewYaw: 0.4, fact: 'Filters blood · stores platelets & immune cells' },
];
