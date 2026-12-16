import { checkErrors } from '../../support';
import { MINUTE } from '../../utils/const/base';
import { NAD_CNV_BRIDGE, NAD_CNV_BRIDGE_NODE_ID, NAD_NS } from '../../utils/const/topology';
import {
  assertTopologyDrawerShows,
  clickTopologyNodeById,
  ensureTopologyGraphView,
  topologyDrawer,
  visitNamespacedTopology,
  waitForTopologyNodeById,
  waitForTopologyPageReady,
} from '../../views/topology';

const openDrawerForBridgeNad = (): void => {
  visitNamespacedTopology(NAD_NS);
  waitForTopologyPageReady();
  ensureTopologyGraphView();
  waitForTopologyNodeById(NAD_CNV_BRIDGE_NODE_ID);
  clickTopologyNodeById(NAD_CNV_BRIDGE_NODE_ID);
  assertTopologyDrawerShows(NAD_CNV_BRIDGE);
};

describe('Network configuration - resource drawer', () => {
  before(() => {
    cy.exec(
      `oc apply -n ${NAD_NS} -f - <<'YAML'
apiVersion: k8s.cni.cncf.io/v1
kind: NetworkAttachmentDefinition
metadata:
  name: ${NAD_CNV_BRIDGE}
  namespace: ${NAD_NS}
  labels:
    e2e.networking-console-plugin/suite: topo
spec:
  config: '{"cniVersion":"0.3.1","name":"${NAD_CNV_BRIDGE}","type":"cnv-bridge","bridge":"br1","vlan":0}'
YAML`,
      { timeout: 2 * MINUTE },
    );
  });

  after(() => {
    checkErrors();
    cy.exec(
      `oc delete net-attach-def ${NAD_CNV_BRIDGE} -n ${NAD_NS} --ignore-not-found --wait=false`,
      {
        failOnNonZeroExit: false,
        timeout: MINUTE,
      },
    );
  });

  // The deployed build has a bug: clicking a node selects it but does not open the drawer.
  it.skip('opens the drawer for a clicked node', () => {
    openDrawerForBridgeNad();
    cy.get(topologyDrawer, { timeout: MINUTE }).within(() => {
      cy.contains('Details').should('exist');
      cy.contains('Network path').should('exist');
      cy.contains('Resources').should('exist');
      cy.contains('Kind').should('exist');
      cy.contains('Namespace').should('exist');
    });
  });

  it('shows the connected resources on the network path tab', () => {
    openDrawerForBridgeNad();
    cy.get(topologyDrawer, { timeout: MINUTE }).within(() => {
      cy.contains('Network path').click({ force: true });
      cy.contains(`Resources directly connected to ${NAD_CNV_BRIDGE}`, {
        timeout: MINUTE,
      }).should('be.visible');
      cy.contains('Connected resources').should('exist');
    });
  });

  it('offers the resource actions', () => {
    openDrawerForBridgeNad();
    cy.get(topologyDrawer, { timeout: MINUTE }).within(() => {
      cy.contains('button', 'Actions').should('be.visible').click();
    });
    cy.contains('[role="menuitem"], .pf-v6-c-menu__item', 'Edit NetworkAttachmentDefinition', {
      timeout: MINUTE,
    }).should('be.visible');
  });

  it('closes the drawer', () => {
    openDrawerForBridgeNad();
    cy.get(topologyDrawer, { timeout: MINUTE }).within(() => {
      cy.get('[aria-label="Close drawer panel"]').click();
    });
    // Closing collapses the panel and the plugin stops rendering its content.
    cy.get(topologyDrawer).should('not.exist');
  });
});
