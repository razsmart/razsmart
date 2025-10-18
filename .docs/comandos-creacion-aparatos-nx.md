pnpm nx show projects

pnpm nx sync

pnpm nx g @nx/workspace:remove --project=tools



pnpm nx g @nx/node:application etl-staging --directory=packages/apps


pnpm nx g @nx/js:lib libs/shared/types  --tags="scope:shared,type:util-types" --publishable --importPath="@razsmart/shared/types"

pnpm nx g @nx/js:lib libs/shared/telemetry --tags="scope:shared,type:util" --publishable --importPath="@razsmart/shared/telemetry"

pnpm nx g @nx/js:lib libs/tools --tags="scope:tools,type:util-cli" --publishable=false
