import { getPublicEnv } from '../../support/env';
import { adminOnlyDescribe, MINUTE } from '../../utils/const/base';
import { NAD_LOCALNET } from '../../utils/const/nad';
import { confirmBtn, createNAD } from '../../views/nad';
import { row } from '../../views/selector-common';

// The form validates the physical network name against the localnet names
// NMState reports on NodeNetworkStates (probed in plugins/index.ts), so type one
// of the reported names instead of a hardcoded one; without any, a secondary
// localnet NAD cannot be created and the suite is skipped.
const localnetNames = (getPublicEnv('OVN_LOCALNET_NAMES') || '').split(',').filter(Boolean);
const describeLocalnet = localnetNames.length ? adminOnlyDescribe : describe.skip;
const physicalNetworkName = localnetNames[0];

describeLocalnet('Test secondary localnet NAD', () => {
  it('create NAD with secondary localnet network', () => {
    createNAD({ ...NAD_LOCALNET, bridge: physicalNetworkName }, 'secondary localnet');
  });

  it('delete NAD', () => {
    const nadName = NAD_LOCALNET.name;
    cy.visitNAD();
    cy.contains(row, nadName, { timeout: MINUTE })
      .find('.pf-v6-c-table__action button')
      .first()
      .click();
    cy.byButtonText('Delete').click();
    cy.get(confirmBtn).click();
    cy.contains(row, nadName).should('not.exist');
  });
});
