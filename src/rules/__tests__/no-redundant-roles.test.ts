import rule from "../no-redundant-roles";
import makeRuleTester from "./makeRuleTester";

makeRuleTester("no-redundant-roles", rule, {
  valid: [
    "<a role='link' />",
    `<a :href="disabled ? undefined : '/go'" :aria-disabled="disabled" role="link" />`,
    `<a role="link" v-bind:href="enabled ? '/go' : null" />`,
    `<a role="link" :href="archived ? (disabled ? null : '/old') : '/go'" />`,
    `<a role="link" :href="undefined" />`,
    `<a role="link" :href="void 0" />`,
    `<a role="link" :href="target || null" />`,
    `<area role="link" :href="enabled ? '/go' : null" />`,
    "<div role='link' />",
    "<nav role='navigation' />",
    "<button :role='dynamicRole' />",
    { code: "<button role='button' />", options: [{ button: ["button"] }] }
  ],
  invalid: [
    `<a role="link" :href="'/go'" />`,
    `<a role="link" :href="first ? '/one' : '/two'" />`,
    `<a role="link" :href="target" />`,
    `<a role="link" :href="(disabled ? null : '/go') || '/fallback'" />`,
    `<button role="button" :title="disabled ? null : 'go'" />`,
    {
      code: "<div is='button' role='button' />",
      errors: [
        { messageId: "default", data: { type: "button", role: "button" } }
      ]
    },
    {
      code: "<button :role=\"'button'\" />",
      errors: [
        { messageId: "default", data: { type: "button", role: "button" } }
      ]
    },
    {
      code: "<img role='img' src='foo.jpg' />",
      errors: [{ messageId: "default", data: { type: "img", role: "img" } }]
    },
    {
      code: "<a role='link' href='#' />",
      errors: [{ messageId: "default", data: { type: "a", role: "link" } }]
    },
    {
      code: "<button role='button' />",
      errors: [
        { messageId: "default", data: { type: "button", role: "button" } }
      ]
    }
  ]
});
