// A text button that carries a label is a quiet outlined button: transparent,
// with the control border, so it reads as a button and not as loose text. Only
// an icon-only text button (a toolbar icon) and a link stay without an edge.
const labelled = (props) => props.label != null && props.label !== '';
const filled = (props) => !props.text && !props.outlined && !props.link;

export default {
    root: ({ props, context, parent, instance }) => ({
        class: [
            'relative',

            // Keep the fixed per-size height (h-[1.75rem] etc.) identical across
            // variants: solid buttons carry a 1px border, text/ghost buttons
            // none, so without border-box the bordered ones render ~2px taller.
            //
            // The scale itself is the height the padding model produces for the
            // other controls, so a button and the input beside it agree:
            //   small  py-1.5 (12) + line     (14) + border (2) = 28px = 1.75rem
            //   normal py-2   (16) + inherited(16) + border (2) = 34px = 2.125rem
            //   large  py-3   (24) + text-xl  (20) + border (2) = 46px = 2.875rem
            // It previously read 2.1 / 2.6 / 3.35rem, chosen independently, which
            // left the normal button 7.6px taller than the normal input.
            // A small button's text is 13px: never larger than that of a normal
            // button, which inherits the size around it (13px in PREKIT).
            'box-border',

            'shrink-0',

            'group',
            {
                'max-w-max': !props.fluid,
                'w-full': props.fluid
            },

            'px-3',

            // Alignments
            'items-center inline-flex text-center align-bottom justify-center',
            {
                'flex-col': (props.iconPos === 'top' || props.iconPos === 'bottom') && props.label
            },

            // Sizes & Spacing
            'leading-[normal]',
            {
                'h-[2.125rem]': props.size === null,
                'text-[0.8125rem] h-[1.75rem]': props.size === 'small',
                'text-xl h-[2.875rem]': props.size === 'large'
            },
            {
                'px-3': props.label !== null && (props.size === null || props.size === 'small'),
                'px-6': props.label !== null && props.size === 'large'
            },
            { 'gap-2': props.label !== null },
            {
                'aspect-square': props.label === null && props.icon !== null,
                '[&:has(>svg)]:aspect-square': props.label === null && props.icon === null,
                '[&:has(>i.material-symbols-outlined)]:aspect-square':
                    props.label === null && props.icon === null,
                '[&:has(>button)]:aspect-square': props.label === null && props.icon === null
            },

            {
                // 'w-10 px-0 gap-0': instance.hasIcon && !props.label && !props.badge,
                'rounded-[50%] h-10 *:data-[pc-section=label]:w-0 *:data-[pc-section=label]:invisible':
                    instance.hasIcon && !props.label && !props.badge && props.rounded
            },

            // Shapes
            { 'shadow-lg': props.raised },
            { 'rounded-md': !props.rounded, 'rounded-full': props.rounded },
            {
                'rounded-none first:rounded-l-md last:rounded-r-md': parent.instance.$name == 'InputGroup'
            },

            // Link Button
            //   { 'text-primary-600 bg-transparent border-transparent': props.link },
            { 'bg-transparent border-transparent': props.link },

            // Plain Button
            {
                'text-white bg-gray-500 border border-gray-500':
                    props.plain && !props.outlined && !props.text && !props.link
            },
            // Plain Text Button
            { 'text-surface-500': props.plain && props.text },
            // Plain Outlined Button
            {
                'text-surface-500 border border-gray-500': props.plain && props.outlined
            },

            // Text Button (see `labelled` above)
            { 'bg-transparent': props.text && !props.plain },
            { 'border-transparent': props.text && !props.plain && !labelled(props) },
            {
                'border border-control-border':
                    props.text &&
                    !props.plain &&
                    labelled(props) &&
                    [null, undefined, 'secondary', 'contrast', 'ghost', 'light'].includes(props.severity)
            },
            {
                'border border-success-500':
                    props.text && !props.plain && labelled(props) && props.severity === 'success',
                'border border-info-500':
                    props.text && !props.plain && labelled(props) && props.severity === 'info',
                'border border-warning-500':
                    props.text && !props.plain && labelled(props) && props.severity === 'warn',
                'border border-help-500':
                    props.text && !props.plain && labelled(props) && props.severity === 'help',
                'border border-danger-500':
                    props.text && !props.plain && labelled(props) && props.severity === 'danger'
            },

            // Outlined Button
            { 'bg-transparent border': props.outlined && !props.plain },

            // --- Severity Buttons ---

            // Primary Button
            {
                'text-primary-contrast':
                    !props.link &&
                    props.severity === null &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'bg-primary':
                    !props.link &&
                    props.severity === null &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'border border-primary':
                    !props.link &&
                    props.severity === null &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            // Primary Text Button
            {
                'text-primary-text': (props.text || props.link) && props.severity === null && !props.plain
            },
            // Primary Outlined Button
            {
                'text-primary-text border border-primary-text':
                    props.outlined && props.severity === null && !props.plain
            },

            // Secondary Button (neutral surface tone — brand orange stays reserved for accents/CTAs via the secondary-* token)
            {
                'text-surface-600 dark:text-surface-300':
                    props.severity === 'secondary' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'bg-surface-100 dark:bg-surface-800':
                    props.severity === 'secondary' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'border border-control-border':
                    props.severity === 'secondary' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            // Secondary Text Button
            {
                'text-surface-600 dark:text-surface-300':
                    (props.text || props.link) && props.severity === 'secondary' && !props.plain
            },
            // Secondary Outlined Button
            {
                'text-surface-600 dark:text-surface-300 border border-control-border hover:bg-surface-100 dark:hover:bg-surface-700':
                    props.outlined && props.severity === 'secondary' && !props.plain
            },

            // Success Button
            {
                'text-on-severity-fill':
                    props.severity === 'success' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'bg-success-fill':
                    props.severity === 'success' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'border border-success-fill':
                    props.severity === 'success' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            // Success Text Button
            {
                'text-success-text': props.text && props.severity === 'success' && !props.plain
            },
            // Success Outlined Button
            {
                'text-success-text border border-success-500':
                    props.outlined && props.severity === 'success' && !props.plain
            },
            // Success Link Button
            {
                'text-success-text': props.link && props.severity === 'success' && !props.plain
            },

            // Info Button
            {
                'text-on-severity-fill':
                    props.severity === 'info' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'bg-info-fill':
                    props.severity === 'info' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'border border-info-fill':
                    props.severity === 'info' && !props.text && !props.outlined && !props.plain && !props.link
            },
            // Info Text Button
            {
                'text-info-text': props.text && props.severity === 'info' && !props.plain
            },
            // Info Outlined Button
            {
                'text-info-text border border-info-500':
                    props.outlined && props.severity === 'info' && !props.plain
            },
            // Info Link Button
            {
                'text-info-text': props.link && props.severity === 'info' && !props.plain
            },

            // Warning Button
            {
                'text-on-severity-fill':
                    props.severity === 'warn' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'bg-warning-fill':
                    props.severity === 'warn' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'border border-warning-fill':
                    props.severity === 'warn' && !props.text && !props.outlined && !props.plain && !props.link
            },
            // Warning Text Button
            {
                'text-warning-text': props.text && props.severity === 'warn' && !props.plain
            },
            // Warning Outlined Button
            {
                'text-warning-text border border-warning-500':
                    props.outlined && props.severity === 'warn' && !props.plain
            },
            // Warning Link Button
            {
                'text-warning-text': props.link && props.severity === 'warn' && !props.plain
            },

            // Help Button
            {
                'text-on-severity-fill':
                    props.severity === 'help' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'bg-help-fill':
                    props.severity === 'help' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'border border-help-fill':
                    props.severity === 'help' && !props.text && !props.outlined && !props.plain && !props.link
            },
            // Help Text Button
            {
                'text-help-text': props.text && props.severity === 'help' && !props.plain
            },
            // Help Outlined Button
            {
                'text-help-text border border-help-500':
                    props.outlined && props.severity === 'help' && !props.plain
            },
            // Help Link Button
            {
                'text-help-text': props.link && props.severity === 'help' && !props.plain
            },

            // Danger Button
            {
                'text-on-severity-fill':
                    props.severity === 'danger' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'bg-danger-fill':
                    props.severity === 'danger' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'border border-danger-fill':
                    props.severity === 'danger' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            // Danger Text Button
            {
                'text-danger-text': props.text && props.severity === 'danger' && !props.plain
            },
            // Danger Outlined Button
            {
                'text-danger-text border border-danger-500':
                    props.outlined && props.severity === 'danger' && !props.plain
            },
            // Danger Link Button
            {
                'text-danger-text': props.link && props.severity === 'danger' && !props.plain
            },

            // Contrast Button
            {
                'text-white dark:text-surface-900':
                    props.severity === 'contrast' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'bg-surface-900 dark:bg-surface-0':
                    props.severity === 'contrast' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'border border-surface-900 dark:border-surface-0':
                    props.severity === 'contrast' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            // Contrast Text Button
            {
                'text-surface-900 dark:text-surface-0 hover:bg-surface-100':
                    props.text && props.severity === 'contrast' && !props.plain
            },
            // Contrast Outlined Button
            {
                'text-surface-900 dark:text-surface-0 border border-surface-500 dark:border-surface-0 hover:bg-surface-100':
                    props.outlined && props.severity === 'contrast' && !props.plain
            },
            // Contrast Link Button
            {
                'text-surface-900 dark:text-surface-0':
                    props.link && props.severity === 'contrast' && !props.plain
            },

            // Ghost Button (subtle slate fill; the control border keeps its edge
            // visible where the fill is as light as the surface behind it)
            {
                'text-surface-600 dark:text-surface-300':
                    props.severity === 'ghost' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'bg-surface-100 dark:bg-surface-700':
                    props.severity === 'ghost' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'border border-control-border':
                    props.severity === 'ghost' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            // Ghost Text Button
            {
                'text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-700':
                    props.text && props.severity === 'ghost' && !props.plain
            },
            // Ghost Outlined Button
            {
                'text-surface-600 dark:text-surface-300 border border-control-border hover:bg-surface-100 dark:hover:bg-surface-700':
                    props.outlined && props.severity === 'ghost' && !props.plain
            },

            // Light Button (soft primary tint)
            {
                'text-primary-700 dark:text-primary-300':
                    props.severity === 'light' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'bg-primary-50 dark:bg-primary-900/30':
                    props.severity === 'light' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link,
                'border border-primary-300 dark:border-primary-400':
                    props.severity === 'light' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            // Light Text Button
            {
                'text-primary-text hover:bg-primary-50 dark:hover:bg-primary-900/20':
                    props.text && props.severity === 'light' && !props.plain
            },
            // Light Outlined Button
            {
                'text-primary-text border border-primary-300 dark:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20':
                    props.outlined && props.severity === 'light' && !props.plain
            },
            // Light Link Button
            {
                'text-primary-text': props.link && props.severity === 'light' && !props.plain
            },

            // --- Severity Button States ---
            // A visible ring for keyboard focus: 2 px with a gap, so it shows on a filled button in both themes.
            'focus:outline-hidden focus:outline-offset-0 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-0 dark:focus-visible:ring-offset-surface-900',

            // Link
            { 'focus:ring-primary': props.link, 'px-0!': props.link },

            // Plain
            {
                'hover:bg-gray-600 hover:border-gray-600': props.plain && !props.outlined && !props.text
            },
            // Text & Outlined Button
            {
                'hover:bg-surface-50': props.plain && (props.text || props.outlined)
            },

            // Primary
            {
                'hover:bg-primary-emphasis hover:border-primary-emphasis':
                    !props.link &&
                    props.severity === null &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            { 'focus:ring-primary dark:focus:ring-primary-300': props.severity === null },
            // Text & Outlined Button
            {
                'hover:bg-primary-50 dark:hover:bg-primary-900/20':
                    (props.text || props.outlined) && props.severity === null && !props.plain
            },

            // Secondary
            {
                'hover:bg-surface-200 dark:hover:bg-surface-700':
                    props.severity === 'secondary' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            {
                'focus:ring-surface-400 dark:focus:ring-surface-500': props.severity === 'secondary'
            },
            // Text & Outlined Button
            {
                'hover:bg-surface-100 dark:hover:bg-surface-700':
                    (props.text || props.outlined) && props.severity === 'secondary' && !props.plain
            },

            // Success
            {
                'hover:bg-success-fill-hover hover:border-success-fill-hover':
                    props.severity === 'success' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            {
                'focus:ring-success-500 dark:focus:ring-success-400': props.severity === 'success'
            },
            // Text & Outlined Button
            {
                'hover:bg-success-50 dark:hover:bg-success-400/10':
                    (props.text || props.outlined) && props.severity === 'success' && !props.plain
            },

            // Info
            {
                'hover:bg-info-fill-hover hover:border-info-fill-hover':
                    props.severity === 'info' && !props.text && !props.outlined && !props.plain && !props.link
            },
            {
                'focus:ring-info-500 dark:focus:ring-info-400': props.severity === 'info'
            },
            // Text & Outlined Button
            {
                'hover:bg-info-50 dark:hover:bg-info-400/10':
                    (props.text || props.outlined) && props.severity === 'info' && !props.plain
            },

            // Warning
            {
                'hover:bg-warning-fill-hover hover:border-warning-fill-hover':
                    props.severity === 'warn' && !props.text && !props.outlined && !props.plain && !props.link
            },
            {
                'focus:ring-warning-500 dark:focus:ring-warning-400': props.severity === 'warn'
            },
            // Text & Outlined Button
            {
                'hover:bg-warning-50 dark:hover:bg-warning-400/10':
                    (props.text || props.outlined) && props.severity === 'warn' && !props.plain
            },

            // Help
            {
                'hover:bg-help-fill-hover hover:border-help-fill-hover':
                    props.severity === 'help' && !props.text && !props.outlined && !props.plain && !props.link
            },
            {
                'focus:ring-help-500 dark:focus:ring-help-400': props.severity === 'help'
            },
            // Text & Outlined Button
            {
                'hover:bg-help-50 dark:hover:bg-help-400/10':
                    (props.text || props.outlined) && props.severity === 'help' && !props.plain
            },

            // Danger
            {
                'hover:bg-danger-fill-hover hover:border-danger-fill-hover':
                    props.severity === 'danger' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            {
                'focus:ring-danger-500 dark:focus:ring-danger-400': props.severity === 'danger'
            },
            // Text & Outlined Button
            {
                'hover:bg-danger-50 dark:hover:bg-danger-400/10':
                    (props.text || props.outlined) && props.severity === 'danger' && !props.plain
            },

            // Contrast
            {
                'hover:bg-surface-800 dark:hover:bg-surface-100 hover:border-surface-800 dark:hover:border-surface-100':
                    props.severity === 'contrast' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            {
                'focus:ring-surface-500 dark:focus:ring-surface-400': props.severity === 'contrast'
            },
            // Text & Outlined Button
            {
                'hover:bg-surface-900/10 dark:hover:bg-[rgba(255,255,255,0.03)]':
                    (props.text || props.outlined) && props.severity === 'contrast' && !props.plain
            },

            // Ghost
            {
                'hover:bg-surface-200 dark:hover:bg-surface-600':
                    props.severity === 'ghost' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            {
                'focus:ring-surface-300 dark:focus:ring-surface-500': props.severity === 'ghost'
            },

            // Light
            {
                'hover:bg-primary-100 dark:hover:bg-primary-900/50':
                    props.severity === 'light' &&
                    !props.text &&
                    !props.outlined &&
                    !props.plain &&
                    !props.link
            },
            {
                'focus:ring-primary-200 dark:focus:ring-primary-700': props.severity === 'light'
            },

            // Disabled
            { 'pointer-events-none cursor-default': context.disabled },
            // A filled one loses its colour: at 60 % opacity the brand colour is
            // another solid colour and reads as a button to press. The border is
            // fainter than `control-border`, which an enabled secondary has.
            {
                'bg-surface-100! dark:bg-surface-800! border-surface-200! dark:border-surface-700! text-surface-500! dark:text-surface-400!':
                    context.disabled && filled(props),
                'opacity-60': context.disabled && !filled(props)
            },

            // Transitions
            'transition duration-200 ease-in-out',

            // Misc
            'cursor-pointer overflow-hidden select-none',

            // Badge
            '*:data-[pc-name=badge]:min-w-4 *:data-[pc-name=badge]:h-4 *:data-[pc-name=badge]:leading-4'
        ]
    }),
    label: ({ props }) => ({
        class: [
            'duration-200',
            'font-medium',
            {
                'group-hover:underline': props.link
            },
            {
                'flex-1': props.label !== null && !props.link,
                'invisible w-0': props.label == null
            }
        ]
    }),
    icon: ({ props }) => ({
        class: [
            'leading-4',
            {
                'text-sm': props.size === 'small',
                'text-xl': props.size === 'large'
            },
            'mx-0',
            {
                // 'mr-2': props.iconPos == 'left' && props.label != null,
                // 'ml-2 order-1': props.iconPos == 'right' && props.label != null,
                'ml-1 order-1': props.iconPos == 'right' && props.label != null,
                'order-2': props.iconPos == 'bottom' && props.label != null
            }
        ]
    }),
    loadingIcon: ({ props }) => ({
        class: [
            'h-4 w-4',
            'mx-0',
            {
                'mr-2': props.iconPos == 'left' && props.label != null,
                'ml-2 order-1': props.iconPos == 'right' && props.label != null,
                'mb-2': props.iconPos == 'top' && props.label != null,
                'mt-2': props.iconPos == 'bottom' && props.label != null
            },
            'animate-spin'
        ]
    }),
    badge: ({ props }) => ({
        class: [
            {
                'ml-2 w-4 h-4 leading-none flex items-center justify-center': props.badge
            }
        ]
    })
};
