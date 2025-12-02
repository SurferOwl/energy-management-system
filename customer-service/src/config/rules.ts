export interface SupportRule {
  id: string;
  test: (text: string) => boolean;
  answer: string;
}

const normalize = (s: string) => s.toLowerCase().trim();

const rules: SupportRule[] = [
  {
    id: 'billing-payment',
    test: (text) => {
      const t = normalize(text);
      return t.includes('bill') || t.includes('invoice') || t.includes('payment');
    },
    answer:
      'Billing information: Payments are processed automatically each month using your configured method. If something looks wrong, please contact the administrator.'
  },

  {
    id: 'consumption-usage',
    test: (text) => {
      const t = normalize(text);
      return t.includes('consumption') || t.includes('usage') || t.includes('use of energy');
    },
    answer:
      'Energy consumption: The monitoring dashboard shows your daily consumption. You can filter by days to identify the main hours to your usage.'
  },

  {
    id: 'efficiency',
    test: (text) => {
      const t = normalize(text);
      return t.includes('efficiency') || t.includes('optimize') || t.includes('optimization');
    },
    answer:
      'Energy efficiency: Go outside and touch some grass!'
  },

  {
    id: 'battery-status',
    test: (text) => {
      const t = normalize(text);
      return t.includes('battery') || t.includes('storage') || t.includes('soc');
    },
    answer:
      'Battery status: The "Storage" section displays current state of charge, charge/discharge power, and operational mode. If the battery is not responding, check the inverter connection and any active protection states.'
  },

  {
    id: 'outage-power-failure',
    test: (text) => {
      const t = normalize(text);
      return (
        t.includes('outage') || t.includes('power failure') || t.includes('blackout') || t.includes('grid down')
      );
    },
    answer:
      'Power outage: The system continues running on backup sources if available.'
  },

  {
    id: 'alerts-alarms',
    test: (text) => {
      const t = normalize(text);
      return t.includes('alert') || t.includes('alarm') || t.includes('notification');
    },
    answer:
      'Alerts: There will be notifications warning you about different stuff, so be careful! You can click them to view details, recommended actions, and affected devices.'
  },

  {
    id: 'data-export',
    test: (text) => {
      const t = normalize(text);
      return t.includes('export') || t.includes('csv') || t.includes('download data');
    },
    answer:
      'Data export: Use the "Data Export" page to download historical metrics in CSV format. You can select specific devices, metrics, and time ranges.'
  },

  {
    id: 'user-account',
    test: (text) => {
      const t = normalize(text);
      return t.includes('account') || t.includes('profile') || t.includes('password');
    },
    answer:
      'Account settings: Only the admin can do that. For now...'
  },

  {
    id: 'device-offline',
    test: (text) => {
      const t = normalize(text);
      return t.includes('offline') || t.includes('not responding') || t.includes('disconnected device');
    },
    answer:
      'Offline device: Check network connectivity, power status, and any local error indicators. The device details page may show the last communication timestamp and diagnostic messages.'
  },

  {
    id: 'support-contact',
    test: (text) => {
      const t = normalize(text);
      return t.includes('support') || t.includes('help') || t.includes('contact');
    },
    answer:
      'Support: For assistance beyond automated guidance, please contact the system administrator or your service provider. They can help diagnose configuration or hardware issues.'
  }
];

export function matchSupportRule(question: string): string | null {
  const q = question ?? '';
  for (const rule of rules) {
    if (rule.test(q)) {
      return rule.answer;
    }
  }
  return null;
}
