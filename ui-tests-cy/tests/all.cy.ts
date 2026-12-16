// Login must run first: every later spec reuses that browser session.
// eslint-disable-next-line simple-import-sort/imports
import './setup/login.cy.ts';

import './setup/visit-pages.cy.ts';

// Suites follow the sidebar order of the Networking section: Configuration
// Topology, Services, Routes, Ingresses, Physical networks, NetworkPolicies,
// NetworkAttachmentDefinitions, UserDefinedNetworks.
import './networking/topo-nads.cy.ts';
import './networking/topo-cudn-udn.cy.ts';
import './networking/topo-filters.cy.ts';
import './networking/topo-drawer.cy.ts';
import './networking/services.cy.ts';
import './networking/routes.cy.ts';
import './networking/ingresses.cy.ts';
// The localnet NAD suite needs a physical network reported by the cluster, which
// the Physical networks suite seeds and asserts first.
import './networking/physical-networks.cy.ts';
import './networking/net-policies.cy.ts';
import './networking/nad-bridge.cy.ts';
import './networking/nad-ovn.cy.ts';
import './networking/nad-localnet.cy.ts';
import './networking/udn.cy.ts';
