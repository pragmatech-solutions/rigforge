## ROLES

There are no server-side roles. Every visitor can use every feature.

### GUEST

Can browse, search, use the PC builder, fill a cart and place a demo order.

### DEMO CUSTOMER

A guest who registered in this browser (`auth/frontend/session`). Can also write reviews and see the account page. Only a name and email are kept, in localStorage. Passwords are never checked, sent or stored, so this is not real authentication and must be replaced before going live.
