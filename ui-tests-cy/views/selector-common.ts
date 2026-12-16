import { MINUTE } from '../utils/const/base';

export const row = '[data-test-rows="resource-row"]';
export const deleteConfirm = '[data-test="confirm-action"]';

// The row action menu occasionally opens empty on a loaded cluster, so reopen
// it until the Delete item is rendered.
// Match a row whose cell with the given name equals `name` exactly. The
// 5.x console gives every list cell a data-label matching its column, so this
// is shape-safe and cannot shadow similarly named rows.
export const rowMatching = (name: string): Cypress.Chainable<JQuery<HTMLElement>> => {
  return cy
    .get(row, { timeout: 2 * MINUTE })
    .filter((_, element) =>
      Array.from(element.querySelectorAll('[data-label]')).some(
        (cell) => cell.textContent?.trim() === name,
      ),
    );
};

export const deleteRowFromList = (name: string, attempts = 4): void => {
  rowMatching(name)
    .find(
      '.pf-v6-c-table__action button, [data-ouia-component-type="PF6/MenuToggle"], button[aria-label="Actions"], .pf-v6-c-menu-toggle button, button.pf-v6-c-menu-toggle',
    )
    .first()
    .click();
  cy.get('body').then(($body) => {
    const $delete = $body
      .find('button')
      .filter((_, element) =>
        (element.textContent ?? '').trim().toLowerCase().startsWith('delete'),
      );
    if ($delete.length) {
      cy.wrap($delete.first()).click();
      return;
    }
    if (attempts <= 0) throw new Error(`no Delete action for ${name}`);
    // eslint-disable-next-line cypress/no-unnecessary-waiting
    cy.wait(1000);
    deleteRowFromList(name, attempts - 1);
  });
  cy.get(deleteConfirm, { timeout: 2 * MINUTE }).click();
  cy.contains(row, name).should('not.exist');
};
export const actionsBtn = 'button.pf-v6-c-menu-toggle.pf-m-plain';
export const itemCreateBtn = '[data-test="item-create"]';
export const labelContent = '.pf-v6-c-label__content';
export const brCrumbItem = '[aria-label="Breadcrumb"]';
export const itemFilter = '[data-test-id="item-filter"]';
export const createBtn = '#save-changes';
export const confirmBtn = '[data-test="confirm-action"]';
export const dropDownItem = '.pf-v6-c-dropdown__menu-item';

export const ingressHeader = '#ingress-header';
export const egressHeader = '#egress-header';
export const ingressOff = '#denyAllIngress';
export const egressOff = '#denyAllEgress';
