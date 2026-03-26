import { EntranceGate } from './sections/EntranceGate';
import { OrientationHall } from './sections/OrientationHall';
import { CuratorsNote } from './sections/CuratorsNote';
import { ThreeLenses } from './sections/ThreeLenses';
import { ExhibitionHall } from './sections/ExhibitionHall';
import { ToolsOfTheStudio } from './sections/ToolsOfTheStudio';
import { JourneyCorridor } from './sections/JourneyCorridor';
import { Milestones } from './sections/Milestones';
import { ArchiveDocument } from './sections/ArchiveDocument';
import { Guestbook } from './sections/Guestbook';
import { Exit } from './sections/Exit';

export const SECTIONS = [
  { id: 'entrance', component: EntranceGate },
  { id: 'orientation', component: OrientationHall },
  { id: 'note', component: CuratorsNote },
  { id: 'lenses', component: ThreeLenses },
  { id: 'exhibits', component: ExhibitionHall },
  { id: 'studio', component: ToolsOfTheStudio },
  { id: 'corridor', component: JourneyCorridor },
  { id: 'milestones', component: Milestones },
  { id: 'archive-document', component: ArchiveDocument },
  { id: 'guestbook', component: Guestbook },
  { id: 'exit', component: Exit },
];
