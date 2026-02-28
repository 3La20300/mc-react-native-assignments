/**
 * colors.js - Consistent Color Palette for the To-Do List App
 *
 * This file defines all the colors used throughout the app.
 * Using a centralized color palette ensures visual consistency
 * and makes it easy to update the theme in one place.
 *
 * Color Palette:
 * - Primary:      #5B67CA  (Purple-Blue — main brand color)
 * - Primary Dark:  #4A55B0  (Darker shade for pressed states)
 * - Accent:       #43C0B4  (Teal — used for highlights / icons)
 * - Background:   #F0F3FF  (Light blue-white — app background)
 * - Card:         #FFFFFF  (White — goal item cards)
 * - Text Primary: #25335F  (Dark navy — headings & main text)
 * - Text Secondary:#8E99BC  (Muted blue-gray — subtitles/hints)
 * - Danger:       #E84C6A  (Coral-red — delete actions)
 * - Border:       #E2E6F5  (Soft border color)
 */

const Colors = {
  primary: '#5B67CA',       // Main brand color (buttons, header)
  primaryDark: '#4A55B0',   // Darker variant for pressed state
  accent: '#43C0B4',        // Teal accent for highlights
  background: '#F0F3FF',    // App background
  card: '#FFFFFF',          // Goal item card background
  textPrimary: '#25335F',   // Main text color
  textSecondary: '#8E99BC', // Subtitle / hint color
  danger: '#E84C6A',       // Delete button color
  border: '#E2E6F5',       // Subtle border color
  white: '#FFFFFF',        // Pure white
  inputBg: '#F7F8FC',      // Input field background
};

export default Colors;
