import { useResume } from '../../store';
import {
  BoldTheme,
  ClassicTheme,
  ElegantTheme,
  MinimalTheme,
  ModernTheme,
} from './themes';

/**
 * Renders the current theme with the resume data.
 * Theme swapping is instant — variables switch via className on the paper.
 */
export function Resume() {
  const { resume } = useResume();
  const props = { data: resume };
  switch (resume.theme) {
    case 'modern':
      return <div className="resume-page theme-modern"><ModernTheme {...props} /></div>;
    case 'classic':
      return <div className="resume-page theme-classic"><ClassicTheme {...props} /></div>;
    case 'minimal':
      return <div className="resume-page theme-minimal"><MinimalTheme {...props} /></div>;
    case 'bold':
      return <div className="resume-page theme-bold"><BoldTheme {...props} /></div>;
    case 'elegant':
      return <div className="resume-page theme-elegant"><ElegantTheme {...props} /></div>;
  }
}
