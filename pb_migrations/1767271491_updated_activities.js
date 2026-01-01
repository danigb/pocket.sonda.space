/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_1262591861")

  // add field
  collection.fields.addAt(5, new Field({
    "hidden": false,
    "id": "select384812845",
    "maxSelect": 1,
    "name": "entity_name",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": [
      "Album",
      "Song",
      "Invitation",
      "Recording",
      "Space"
    ]
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1262591861")

  // remove field
  collection.fields.removeById("select384812845")

  return app.save(collection)
})
