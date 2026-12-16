// Login must run first: every later spec reuses that browser session.
// eslint-disable-next-line simple-import-sort/imports
import './setup/login.cy.ts';

import './networking/visit-pages.cy.ts';

// Suites follow the sidebar order of the Networking section (Services, Routes,
// Ingresses, Physical networks, NetworkPolicies, NetworkAttachmentDefinitions,
// UserDefinedNetworks). The topology suites run last so that the NADs, UDNs and
// CUDNs created by the other suites are present and the topology filters have
// enough instances to match.
import './networking/services.cy.ts';
import './networking/routes.cy.ts';
import './networking/ingresses.cy.ts';
import './networking/physical-networks.cy.ts';
import './networking/net-policies.cy.ts';
import './networking/nad-bridge.cy.ts';
import './networking/nad-ovn.cy.ts';
import './networking/nad-sriov.cy.ts';
import './networking/nad-localnet.cy.ts';
import './networking/udn.cy.ts';
import './networking/topo-nads.cy.ts';
import './networking/topo-cudn-udn.cy.ts';
import './networking/topo-filters.cy.ts';
import './networking/topo-drawer.cy.ts';
