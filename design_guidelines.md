# Nola's Tracker - Design Guidelines

## Design Approach
**Utility-Focused Mobile Application** - This is a quick-action baby tracking utility prioritizing speed and ease of use. Draw inspiration from health/fitness tracking apps that emphasize large touch targets and immediate visual feedback.

## Core Design Principles
1. **Speed First**: One tap = logged entry. No unnecessary steps.
2. **Family-Friendly**: Cheerful, soft aesthetic that reduces stress
3. **Touch-Optimized**: All interactive elements designed for quick, accurate tapping (even with one hand while holding baby)

## Typography
- **Primary Font**: Inter or Nunito (Google Fonts) - rounded, friendly feel
- **Sizes**: 
  - Buttons: text-xl to text-2xl (highly legible)
  - Summary headers: text-lg font-semibold
  - Entry times: text-base
  - Date headers: text-sm font-medium uppercase tracking-wide

## Layout System
**Spacing**: Use Tailwind units of 3, 4, 6, 8 consistently
- Button padding: p-6 to p-8
- Card padding: p-4 to p-6
- Section gaps: space-y-4 to space-y-6
- Screen margins: px-4 to px-6

**Container**: max-w-md mx-auto (optimized for phone screens)

## Color Palette
**Background**: Pink-to-purple gradient (from rose-100 to purple-100 or similar soft gradient)

**Bottle Theme** (Blue):
- Button background: Blue-500 to Blue-600
- Entry cards: Blue-50 background with Blue-200 border
- Icon: Blue-600

**Nappy Theme** (Amber):
- Button background: Amber-500 to Amber-600  
- Entry cards: Amber-50 background with Amber-200 border
- Icon: Amber-600

**Neutral Elements**:
- Date group cards: White background with subtle shadow
- Delete button: Red-500 with confirmation dialog
- Text: Gray-800 for primary, Gray-600 for secondary

## Component Library

### Primary Action Buttons (Bottle & Nappy)
- Full-width or near full-width on mobile
- Height: h-20 to h-24 (very large touch target)
- Rounded corners: rounded-2xl
- Active state: Slight scale transform for tactile feedback
- Icons: Left-aligned with text, size w-8 h-8
- Soft shadow for depth

### Today's Summary Card
- White background, rounded-xl
- Grid layout: 2 columns showing bottle count | nappy count
- Large numbers (text-3xl font-bold) with smaller labels below
- Icons above counts
- Subtle border, soft shadow

### Entry List
**Date Group Cards**:
- White background, rounded-lg
- Date header: Sticky positioning preferred for scrolling
- Shadow: shadow-sm

**Individual Entries**:
- Flex layout: Icon | Time | Delete button
- Colored left border (4px) matching entry type
- Background tint matching type (blue-50 or amber-50)
- Rounded-lg
- Delete button: Small, icon-only (Trash2), positioned right

### Delete Confirmation Dialog
- Modal overlay: Dark semi-transparent (bg-black/50)
- Dialog card: White, centered, rounded-xl, p-6
- Two buttons: "Yes" (red) and "No" (gray) side-by-side
- Question text: "Delete this entry?" above buttons

## Icons
**Library**: Lucide React
- Bottle icon: Baby or Milk icon
- Nappy icon: Use text emoji 💩 for friendly touch
- Clock icon: For time display
- Trash2 icon: For delete action

## Interactions & States
- Button press: Scale down slightly (scale-95) with transition
- No complex hover states (mobile-first)
- Confirmation dialogs appear with gentle fade-in
- Successful log: Brief visual feedback (optional subtle pulse on summary)

## Accessibility
- Large touch targets: minimum 44x44px
- High contrast text on buttons
- Clear visual distinction between bottle and nappy entries
- Confirmation step for destructive actions (delete)

## Layout Structure
1. **App Header**: "Nola's Tracker" title, centered, top padding
2. **Action Buttons**: Two large buttons stacked vertically with gap
3. **Today's Summary**: Card showing current day totals
4. **Entries List**: Scrollable area, grouped by date, newest first

**No images needed** - Icon-based design with emoji accents creates friendly aesthetic without loading delays.