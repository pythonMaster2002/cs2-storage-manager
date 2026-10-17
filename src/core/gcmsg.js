'use strict';
// Команды Game Coordinator CS2, которые после обновления игры 08.10.2026 принимаются только в protobuf-формате
// (globaloffensive 3.3.0 шлёт их старой двоичной структурой — GC молча игнорирует):
//   1006 NameItem → CMsgModifyItemStringAttr  (переименование ящика; поле attr_def НЕ передаём — с ним GC молчит)
//   1002 Craft    → CMsgCraftItemsRequest     (контракт обмена; ответ — прежний CraftResponse 1003, его разбирает globaloffensive)
// Схемы — из SteamTracking/GameTracking-CS2 (Protobufs/base_gcmessages.proto); формат сверен вживую.
const protobuf = require('protobufjs');

const root = protobuf.parse(`syntax = "proto2";
message CMsgModifyItemStringAttr { optional uint64 tool_item_id = 1; optional uint64 subject_item_id = 2; optional uint32 attr_def = 3; optional string attr_value = 4; }
message CMsgCraftItemsRequest { optional uint32 recipe_def = 1; repeated uint64 craft_items = 2; }`, { keepCase: true }).root;
const ModifyItemStringAttr = root.lookupType('CMsgModifyItemStringAttr');
const CraftItemsRequest = root.lookupType('CMsgCraftItemsRequest');

const CS2 = 730, NAME_ITEM = 1006, CRAFT = 1002;
const send = (session, type, Type, body) => session.user.sendToGC(CS2, type, {}, Buffer.from(Type.encode(Type.fromObject(body)).finish()));

// Переименовать предмет (ящик — без бирки: toolId = 0)
function nameItem(session, itemId, name, toolId = 0) {
	send(session, NAME_ITEM, ModifyItemStringAttr, { tool_item_id: String(toolId), subject_item_id: String(itemId), attr_value: String(name) });
}

// Контракт обмена: recipe 0..4 обычные, 10..14 StatTrak
function craft(session, itemIds, recipe) {
	send(session, CRAFT, CraftItemsRequest, { recipe_def: Number(recipe), craft_items: itemIds.map(String) });
}

module.exports = { nameItem, craft, ModifyItemStringAttr, CraftItemsRequest };
