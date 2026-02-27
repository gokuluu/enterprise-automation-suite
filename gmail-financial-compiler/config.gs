/**
 * ============================================================
 * Configuration — Gmail Financial Transaction Compiler
 * ============================================================
 *
 * Centralised configuration for all runtime settings.
 * Edit only this file to customise the compiler behaviour —
 * no changes to code.gs are required for standard deployments.
 *
 * @author  Gokul Iyappan
 * @version 2.1.0
 */

/**
 * Returns the runtime configuration object.
 * Reads sensitive values (Sheet IDs, emails) from Script Properties
 * so they are never hard-coded in source control.
 *
 * To set properties: Apps Script Editor → Project Settings → Script Properties
 *
 * @return {Object} Configuration object
 */
function getConfig() {
  const props = PropertiesService.getScriptProperties();

  return {
    // ── Output ──────────────────────────────────────────────
    /** Google Sheets file ID for the financial dashboard output */
    SHEET_ID:          props.getProperty('SHEET_ID') || 'YOUR_SHEET_ID_HERE',

    /** Name of the main data tab within the Sheets file */
    DASHBOARD_TAB:     'Financial Transactions',

    // ── Email Search ─────────────────────────────────────────
    /** Gmail search queries — results are unioned and deduplicated */
    SEARCH_QUERIES: [
      'subject:payment',
      'subject:invoice',
      'subject:receipt',
      'subject:transfer',
      'subject:proforma',
      'label:Finance'
    ],

    /** Number of days to look back from today */
    LOOKBACK_DAYS: 7,

    // ── Currency ─────────────────────────────────────────────
    /** Currencies to detect and extract from email bodies */
    CURRENCIES: ['AED', 'USD', 'EUR'],

    /** Primary display currency for summary reports */
    PRIMARY_CURRENCY: 'AED',

    // ── Notifications ────────────────────────────────────────
    /** Whether to send email notifications on completion/error */
    SEND_NOTIFICATIONS: true,

    /** Email address for alerts and completion notifications */
    ALERT_EMAIL: props.getProperty('ALERT_EMAIL') || 'imgokulaa@gmail.com',

    // ── Thresholds ───────────────────────────────────────────
    /** Minimum amount to capture (filters out trivial entries) */
    MIN_AMOUNT: 100,

    /** Maximum threads per search query (Gmail API limit: 500) */
    MAX_THREADS_PER_QUERY: 50,
  };
}
