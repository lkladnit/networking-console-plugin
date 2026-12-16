import { getPublicEnv } from '../../support/env';
import { adminOnlyDescribe, K8S_KIND, TEST_NS } from '../../utils/const/base';
import { NAD_LOCALNET, NAD_LOCALNET_YAML } from '../../utils/const/nad';
import { createNAD } from '../../views/nad';
import { deleteRowFromList } from '../../views/selector-common';

// The form validates the physical network name against the localnet names
// NMState reports on NodeNetworkStates (probed in plugins/index.ts), so type one
// of the reported names instead of a hardcoded one; without any, a secondary
// localnet NAD cannot be created and the suite is skipped.
const localnetNames = (getPublicEnv('OVN_LOCALNET_NAMES') || '').split(',').filter(Boolean);
const describeLocalnet = localnetNames.length ? adminOnlyDescribe : describe.skip;
const physicalNetworkName = localnetNames[0];

describeLocalnet('NADs page - OVN secondary localnet', () => {
  it('create NAD with secondary localnet network', () => {
    createNAD({ ...NAD_LOCALNET, bridge: physicalNetworkName }, 'secondary localnet');
  });

  it('create NAD with secondary localnet network (YAML view)', () => {
    createNAD({ ...NAD_LOCALNET_YAML, bridge: physicalNetworkName }, 'secondary localnet', true);
    cy.deleteResource(K8S_KIND.NAD, NAD_LOCALNET_YAML.name, TEST_NS);
  });

  it('delete NAD', () => {
    cy.visitNAD();
    deleteRowFromList(NAD_LOCALNET.name);
  });
});
