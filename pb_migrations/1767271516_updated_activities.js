/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_1262591861")

  // update collection data
  unmarshal({
    "indexes": [
      "CREATE INDEX `idx_TzdjRS727T` ON `activities` (`space`)",
      "CREATE INDEX `idx_1aABf6vCvE` ON `activities` (`user`)",
      "CREATE INDEX `idx_uwGWCfM1W4` ON `activities` (\n  `entity_id`,\n  `entity_name`\n)"
    ]
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1262591861")

  // update collection data
  unmarshal({
    "indexes": []
  }, collection)

  return app.save(collection)
})
