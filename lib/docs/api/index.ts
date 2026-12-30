// Every doc page's API reference, keyed by page slug. One module per page
// (lib/docs/api/<slug>.ts); tests/docs-markdown.test.ts checks that every
// page with a PropsTable is listed here.
import type { ApiTable } from '#lib/docs/api/types';
import { apiReference as accordionApi } from '#lib/docs/api/accordion';
import { apiReference as askUserQuestionsApi } from '#lib/docs/api/ask-user-questions';
import { apiReference as avatarApi } from '#lib/docs/api/avatar';
import { apiReference as badgeApi } from '#lib/docs/api/badge';
import { apiReference as bannerApi } from '#lib/docs/api/banner';
import { apiReference as breadcrumbApi } from '#lib/docs/api/breadcrumb';
import { apiReference as buttonApi } from '#lib/docs/api/button';
import { apiReference as calendarApi } from '#lib/docs/api/calendar';
import { apiReference as cardApi } from '#lib/docs/api/card';
import { apiReference as cardBeamShellApi } from '#lib/docs/api/card-beam-shell';
import { apiReference as carouselDotsApi } from '#lib/docs/api/carousel-dots';
import { apiReference as chartApi } from '#lib/docs/api/chart';
import { apiReference as chatMessageApi } from '#lib/docs/api/chat-message';
import { apiReference as checkboxApi } from '#lib/docs/api/checkbox';
import { apiReference as checkboxGroupApi } from '#lib/docs/api/checkbox-group';
import { apiReference as codeBlockApi } from '#lib/docs/api/code-block';
import { apiReference as colorPickerApi } from '#lib/docs/api/color-picker';
import { apiReference as comboboxApi } from '#lib/docs/api/combobox';
import { apiReference as commandMenuApi } from '#lib/docs/api/command-menu';
import { apiReference as confirmDialogApi } from '#lib/docs/api/confirm-dialog';
import { apiReference as contextMenuApi } from '#lib/docs/api/context-menu';
import { apiReference as createButtonApi } from '#lib/docs/api/create-button';
import { apiReference as dataTableApi } from '#lib/docs/api/data-table';
import { apiReference as datePickerApi } from '#lib/docs/api/date-picker';
import { apiReference as dateRangeFilterApi } from '#lib/docs/api/date-range-filter';
import { apiReference as dialogApi } from '#lib/docs/api/dialog';
import { apiReference as digitPopInApi } from '#lib/docs/api/digit-pop-in';
import { apiReference as dropdownApi } from '#lib/docs/api/dropdown';
import { apiReference as emptyStateApi } from '#lib/docs/api/empty-state';
import { apiReference as entityFormDialogShellApi } from '#lib/docs/api/entity-form-dialog-shell';
import { apiReference as errorStateApi } from '#lib/docs/api/error-state';
import { apiReference as fieldApi } from '#lib/docs/api/field';
import { apiReference as fluidHoverApi } from '#lib/docs/api/fluid-hover';
import { apiReference as formFieldsApi } from '#lib/docs/api/form-fields';
import { apiReference as formShellApi } from '#lib/docs/api/form-shell';
import { apiReference as inputApi } from '#lib/docs/api/input';
import { apiReference as inputCopyApi } from '#lib/docs/api/input-copy';
import { apiReference as inputGroupApi } from '#lib/docs/api/input-group';
import { apiReference as inputMessageApi } from '#lib/docs/api/input-message';
import { apiReference as pageHeaderApi } from '#lib/docs/api/page-header';
import { apiReference as pageTransitionLoaderApi } from '#lib/docs/api/page-transition-loader';
import { apiReference as progressApi } from '#lib/docs/api/progress';
import { apiReference as radioGroupApi } from '#lib/docs/api/radio-group';
import { apiReference as reelCounterApi } from '#lib/docs/api/reel-counter';
import { apiReference as revealApi } from '#lib/docs/api/reveal';
import { apiReference as scrollbarsApi } from '#lib/docs/api/scrollbars';
import { apiReference as sectionHeaderApi } from '#lib/docs/api/section-header';
import { apiReference as selectApi } from '#lib/docs/api/select';
import { apiReference as separatorApi } from '#lib/docs/api/separator';
import { apiReference as sidebarApi } from '#lib/docs/api/sidebar';
import { apiReference as sizesApi } from '#lib/docs/api/sizes';
import { apiReference as sliderApi } from '#lib/docs/api/slider';
import { apiReference as spotlightTourApi } from '#lib/docs/api/spotlight-tour';
import { apiReference as statCardApi } from '#lib/docs/api/stat-card';
import { apiReference as successCheckApi } from '#lib/docs/api/success-check';
import { apiReference as switchApi } from '#lib/docs/api/switch';
import { apiReference as tableApi } from '#lib/docs/api/table';
import { apiReference as tableOfContentsApi } from '#lib/docs/api/table-of-contents';
import { apiReference as tableRowActionsMenuApi } from '#lib/docs/api/table-row-actions-menu';
import { apiReference as tabsApi } from '#lib/docs/api/tabs';
import { apiReference as textareaApi } from '#lib/docs/api/textarea';
import { apiReference as thinkingIndicatorApi } from '#lib/docs/api/thinking-indicator';
import { apiReference as thinkingStepsApi } from '#lib/docs/api/thinking-steps';
import { apiReference as tooltipApi } from '#lib/docs/api/tooltip';
import { apiReference as toolbarApi } from '#lib/docs/api/toolbar';

export const API_REFERENCE: Record<string, ApiTable[]> = {
  accordion: accordionApi,
  'ask-user-questions': askUserQuestionsApi,
  avatar: avatarApi,
  badge: badgeApi,
  banner: bannerApi,
  breadcrumb: breadcrumbApi,
  button: buttonApi,
  calendar: calendarApi,
  card: cardApi,
  'card-beam-shell': cardBeamShellApi,
  'carousel-dots': carouselDotsApi,
  chart: chartApi,
  'chat-message': chatMessageApi,
  checkbox: checkboxApi,
  'checkbox-group': checkboxGroupApi,
  'code-block': codeBlockApi,
  'color-picker': colorPickerApi,
  combobox: comboboxApi,
  'command-menu': commandMenuApi,
  'confirm-dialog': confirmDialogApi,
  'context-menu': contextMenuApi,
  'create-button': createButtonApi,
  'data-table': dataTableApi,
  'date-picker': datePickerApi,
  'date-range-filter': dateRangeFilterApi,
  dialog: dialogApi,
  'digit-pop-in': digitPopInApi,
  dropdown: dropdownApi,
  'empty-state': emptyStateApi,
  'entity-form-dialog-shell': entityFormDialogShellApi,
  'error-state': errorStateApi,
  field: fieldApi,
  'fluid-hover': fluidHoverApi,
  'form-fields': formFieldsApi,
  'form-shell': formShellApi,
  input: inputApi,
  'input-copy': inputCopyApi,
  'input-group': inputGroupApi,
  'input-message': inputMessageApi,
  'page-header': pageHeaderApi,
  'page-transition-loader': pageTransitionLoaderApi,
  progress: progressApi,
  'radio-group': radioGroupApi,
  'reel-counter': reelCounterApi,
  reveal: revealApi,
  scrollbars: scrollbarsApi,
  'section-header': sectionHeaderApi,
  select: selectApi,
  separator: separatorApi,
  sidebar: sidebarApi,
  sizes: sizesApi,
  slider: sliderApi,
  'spotlight-tour': spotlightTourApi,
  'stat-card': statCardApi,
  'success-check': successCheckApi,
  switch: switchApi,
  table: tableApi,
  'table-of-contents': tableOfContentsApi,
  'table-row-actions-menu': tableRowActionsMenuApi,
  tabs: tabsApi,
  textarea: textareaApi,
  'thinking-indicator': thinkingIndicatorApi,
  'thinking-steps': thinkingStepsApi,
  tooltip: tooltipApi,
  toolbar: toolbarApi,
};
