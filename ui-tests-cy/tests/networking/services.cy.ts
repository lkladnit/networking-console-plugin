import { EXAMPLE, MINUTE, TEST_NS } from '../../utils/const/base';
import { checkActionMenu } from '../../views/actions';
import { createBtn } from '../../views/nad';
import { row } from '../../views/selector-common';

describe('Check Services page', () => {
  it('create Service with YAML', () => {
    // routes.cy.ts seeds the `example` Service as a Route fixture and leaves it
    // behind; cleanup.sh only runs once per suite, so drop it here first.
    cy.exec(`oc delete service ${EXAMPLE} -n ${TEST_NS} --ignore-not-found`, {
      failOnNonZeroExit: false,
    });
    cy.visit(`/k8s/ns/${TEST_NS}/services`);
    cy.checkTitle('Services', MINUTE);
    cy.byButtonText('Create Service').click();
    cy.get('#yaml').check();
    // Editor can mount before the YAML template loads; wait for actual content
    // or Create submits empty YAML ("No YAML content found").
    cy.get('[data-test="code-editor"]', { timeout: 30000 }).should('contain', 'Service');
    cy.get(createBtn).click();
    cy.checkTitle(EXAMPLE, MINUTE);
    checkActionMenu('Service');
    // The details-page breadcrumb follows the console's persisted last
    // namespace (stale on shared clusters), so return to the list explicitly.
    cy.visit(`/k8s/ns/${TEST_NS}/services`);
    cy.contains(row, EXAMPLE, { timeout: MINUTE }).should('exist');
  });
});
