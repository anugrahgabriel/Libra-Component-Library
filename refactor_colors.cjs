const fs = require('fs');
const path = require('path');

// Primitive tokens
const primitives = {
  grey: {
    25: "#FAFAFA", 50: "#F4F4F5", 100: "#E4E4E7", 200: "#D4D4D8", 300: "#A1A1AA",
    400: "#71717A", 500: "#52525B", 600: "#3F3F46", 700: "#27272A", 800: "#18181B", 900: "#0F0F10"
  },
  orange: {
    25: "#FFF5EF", 50: "#FFE9DD", 100: "#FFD2B8", 200: "#FFB07A", 300: "#FF8C47",
    400: "#F36F1F", 500: "#FF6839", // Updated AI color to user preference
    600: "#C24F02", 700: "#9A3E02", 800: "#6E2C01"
  },
  blue: {
    25: "#F0F6FF", 50: "#E0EDFF", 100: "#BDD7FF", 200: "#8DB8FF", 300: "#5A96FF",
    400: "#3A7FFF", 500: "#0268E0", 600: "#0152B4", 700: "#013E8A", 800: "#002B66"
  },
  flamingo: {
    25: "#FFF1F5", 50: "#FFE4EC", 100: "#FFC9D9", 200: "#FF9FBD", 300: "#FF73A3",
    400: "#FF4D91", 500: "#F43F8C", 600: "#DB2777", 700: "#BE185D", 800: "#831843"
  },
  cerulean: {
    25: "#ECFAFF", 50: "#D6F4FF", 100: "#AEE9F7", 200: "#6FD5EA", 300: "#2FC1DC",
    400: "#0297BE", 500: "#037797", 600: "#025F79", 700: "#01485C", 800: "#013343"
  },
  emerald: {
    25: "#ECFDF5", 50: "#D1FAE5", 100: "#A7F3D0", 200: "#6EE7B7", 300: "#34D399",
    400: "#10B981", 500: "#059F68", 600: "#047857", 700: "#065F46", 800: "#064E3B"
  },
  purple: {
    25: "#F5F3FF", 50: "#EDE9FE", 100: "#DDD6FE", 200: "#C4B5FD", 300: "#A78BFA",
    400: "#8B5CF6", 500: "#7C3AED", 600: "#6D28D9", 700: "#5B21B6", 800: "#3B0764"
  },
  green: {
    25: "#F0FDF4", 50: "#DCFCE7", 100: "#BBF7D0", 200: "#86EFAC", 300: "#4ADE80",
    400: "#22C55E", 500: "#16A34A", 600: "#15803D", 700: "#166534", 800: "#14532D"
  },
  red: {
    25: "#FEF2F2", 50: "#FEE2E2", 100: "#FECACA", 200: "#FCA5A5", 300: "#F87171",
    400: "#EF4444", 500: "#DC2626", 600: "#B91C1C", 700: "#991B1B", 800: "#7F1D1D"
  },
  yellow: {
    25: "#FFFBEB", 50: "#FEF7C3", 100: "#FEED8A", 200: "#FDE047", 300: "#FACC15",
    400: "#EAB308", 500: "#CA8A04", 600: "#A16207", 700: "#854D0E", 800: "#713F12"
  }
};

const hexToRgb = (hex) => {
  if (!hex) return null;
  hex = hex.replace(/^#/, '');
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
  if (hex.length === 8) hex = hex.substring(0, 6); // ignore alpha for distance matching
  const num = parseInt(hex, 16);
  return { r: num >> 16, g: (num >> 8) & 255, b: num & 255 };
};

const colorDistance = (c1, c2) => {
  const rmean = (c1.r + c2.r) / 2;
  const r = c1.r - c2.r;
  const g = c1.g - c2.g;
  const b = c1.b - c2.b;
  const weightR = 2 + rmean / 256;
  const weightG = 4.0;
  const weightB = 2 + (255 - rmean) / 256;
  return Math.sqrt(weightR * r * r + weightG * g * g + weightB * b * b);
};

// Flatten to flat map 
const allTokens = [];
Object.entries(primitives).forEach(([family, shades]) => {
  Object.entries(shades).forEach(([shade, hex]) => {
    allTokens.push({
      name: `--${family}-${shade}`,
      hex: hex.toUpperCase(),
      rgb: hexToRgb(hex)
    });
  });
});

const getClosestToken = (hex) => {
  const targetRgb = hexToRgb(hex);
  if (!targetRgb) return null;
  
  if (hex.toLowerCase() === '#ffffff') return { name: '--white', hex: '#FFFFFF' };
  if (hex.toLowerCase() === '#000000') return { name: '--black', hex: '#000000' };

  let minDistance = Infinity;
  let closest = null;
  for (const token of allTokens) {
    const d = colorDistance(targetRgb, token.rgb);
    if (d < minDistance) {
      minDistance = d;
      closest = token;
    }
  }
  return closest;
};

// Scalable Structural Rules
const determineSemanticName = (hexValue, propertyContext, isLightMode) => {
  const hex = hexValue.substring(0,7).toUpperCase();
  const token = getClosestToken(hex);
  if (!token) return hexValue;
  
  const hParts = token.name.split('-');
  const hue = hParts[1];
  const shade = parseInt(hParts[2]) || 0;
  
  if (hue !== 'grey' && hue !== 'white' && hue !== 'black') {
      return `var(${token.name})`; // Mapped Accents
  }

  let isBackground = propertyContext.includes('background') || propertyContext.includes('fill');
  let isBorder = propertyContext.includes('border') || propertyContext.includes('box-shadow') || propertyContext.includes('stroke');
  let isText = propertyContext.includes('color');

  if (!isBackground && !isBorder && !isText) isBackground = true; 
  
  if (isBackground) {
    if (!isLightMode) {
      if (shade >= 850) return 'var(--surface-primary)';
      if (shade >= 750) return 'var(--surface-secondary)';
      if (shade >= 650) return 'var(--surface-tertiary)';
      if (shade >= 550) return 'var(--surface-interactive-pressed)';
      return `var(--surface-interactive-hover)`; 
    } else {
      if (shade <= 75) return 'var(--surface-primary)';
      if (shade <= 150) return 'var(--surface-secondary)';
      if (shade <= 250) return 'var(--surface-tertiary)';
      if (shade <= 400) return 'var(--surface-interactive-hover)';
      return `var(--surface-interactive-pressed)`;
    }
  }
  
  if (isText) {
    if (!isLightMode) {
      if (shade <= 100) return 'var(--text-primary)';
      if (shade <= 250) return 'var(--text-secondary)';
      if (shade <= 350) return 'var(--text-tertiary)';
      if (shade <= 450) return 'var(--text-muted)';
      return 'var(--text-faint)';
    } else {
      if (shade >= 750) return 'var(--text-primary)';
      if (shade >= 550) return 'var(--text-secondary)';
      if (shade >= 450) return 'var(--text-tertiary)';
      if (shade >= 350) return 'var(--text-muted)';
      return 'var(--text-faint)';
    }
  }

  if (isBorder) {
    if (!isLightMode) {
      if (shade >= 750) return 'var(--border-faint)';
      return 'var(--border-subtle)';
    } else {
      if (shade <= 150) return 'var(--border-faint)';
      return 'var(--border-subtle)';
    }
  }

  return `var(${token.name})`;
};

const generateSemanticCSS = () => {
    return `
/* --- PRIMITIVE TOKENS --- */
:root {
  --white: #FFFFFF;
  --black: #000000;
  
${Object.entries(primitives).map(([family, shades]) => 
  Object.entries(shades).map(([shade, hex]) => `  --${family}-${shade}: ${hex.toUpperCase()};`).join('\\n')
).join('\\n\\n')}

  /* --- SEMANTIC TOKENS (DARK MODE DEFAULT) --- */
  --surface-primary: var(--grey-900);
  --surface-secondary: var(--grey-800);
  --surface-tertiary: var(--grey-700);
  --surface-overlay: var(--grey-800);
  --surface-interactive-hover: var(--grey-700);
  --surface-interactive-pressed: var(--grey-600);
  
  --text-primary: var(--grey-25);
  --text-secondary: var(--grey-200);
  --text-tertiary: var(--grey-300);
  --text-muted: var(--grey-400);
  --text-faint: var(--grey-500);
  
  --border-faint: var(--grey-800);
  --border-subtle: var(--grey-700);
  --border-moderate: var(--grey-600);
}

/* --- LIGHT MODE OVERRIDES --- */
body.is-light-mode {
  --surface-primary: var(--grey-50);
  --surface-secondary: var(--grey-100);
  --surface-tertiary: var(--grey-200);
  --surface-overlay: var(--white);
  --surface-interactive-hover: var(--grey-100);
  --surface-interactive-pressed: var(--grey-200);

  --text-primary: var(--grey-900);
  --text-secondary: var(--grey-600);
  --text-tertiary: var(--grey-500);
  --text-muted: var(--grey-400);
  --text-faint: var(--grey-300);
  
  --border-faint: var(--grey-100);
  --border-subtle: var(--grey-200);
  --border-moderate: var(--grey-300);
}
`;
}

function walkDir(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory() && !file.includes('node_modules')) {
      results = results.concat(walkDir(file));
    } else if (file.endsWith('.css') || file.endsWith('.jsx')) {
      results.push(file);
    }
  });
  return results;
}

async function refactorFiles() {
  const rootDir = '/Users/ezys/Desktop/Libra/ai-components/src';
  
  // 1. Inject tokens into index.css
  const indexCssPath = path.join(rootDir, 'index.css');
  let indexCssContent = fs.readFileSync(indexCssPath, 'utf8');
  // Strip previous overrides 
  indexCssContent = indexCssContent.replace(/:root\\s*\\{[\\s\\S]*?\\}/g, '');
  indexCssContent = indexCssContent.replace(/body\\.is-light-mode\\s*\\{[\\s\\S]*?\\}/g, '');
  fs.writeFileSync(indexCssPath, generateSemanticCSS() + "\\n" + indexCssContent.trim()); 
  
  // 2. Refactor all CSS and JSX files
  const files = walkDir(rootDir);
  
  for (const file of files) {
    if (file === indexCssPath) continue; 
    
    let content = fs.readFileSync(file, 'utf8');
    let lines = content.split('\\n');
    let inLightModeBlock = false;
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        
        if (line.includes('body.is-light-mode')) {
            inLightModeBlock = true;
        } else if (line.includes('}') && inLightModeBlock && !file.endsWith('.jsx')) {
            inLightModeBlock = false;
        }
        
        const hexRegex = /(#([a-fA-F0-9]{3}){1,2})\\b/gi;
        let match;
        let newLine = line;
        
        while ((match = hexRegex.exec(line)) !== null) {
            const hex = match[0];
            
            let propertyContext = line.split(':')[0].trim().toLowerCase();
            if(!propertyContext || propertyContext.startsWith('//')) propertyContext = 'background'; // fallback
            
            if (line.includes('fill=')) propertyContext = 'fill';
            if (line.includes('stroke=')) propertyContext = 'stroke';
            if (line.includes('color=')) propertyContext = 'color';
            
            const semanticOrPrimitive = determineSemanticName(hex, propertyContext, inLightModeBlock);
            if (semanticOrPrimitive) {
                // To safely replace just this match, avoiding multiple replacements of same hex on line
                newLine = newLine.slice(0, match.index) + semanticOrPrimitive + newLine.slice(match.index + hex.length);
                hexRegex.lastIndex = match.index + semanticOrPrimitive.length - hex.length + 1;
            }
        }
        
        lines[i] = newLine;
    }
    
    fs.writeFileSync(file, lines.join('\\n'));
  }
  console.log('REFACTOR_SUCCESS');
}

refactorFiles();
