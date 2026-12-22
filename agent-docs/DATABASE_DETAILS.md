There is no database yet. Sample products are in `catalogue/backend/data`.
Pages never import that data directly. They call `list-products`, `get-product`, `list-categories` and `list-parts`, so a database can replace the sample data inside those functions.
Adding a database, or changing one later, requires explicit user permission.
When one is added, schemas go in /common/models and database variables are snake_case.
