import test from 'node:test';
import assert from 'node:assert/strict';
import {orderCollectionItems} from '../src/lib/work-order.ts';
test('every work collection uses newest project year first, including date ranges',()=>{
 const input=[{slug:'balvoi',year:'2025 – 2026'},{slug:'razer-ui',year:'2022'},{slug:'mars-last-stand',year:'2026'},{slug:'dispatch-center',year:'2023 - 2024'},{slug:'keno',year:''},{slug:'duck-master',year:'2024 - 2025'}];
 for(const tab of ['products','entertainment','ai-engineering'])assert.deepEqual(orderCollectionItems(input,tab).map(x=>x.slug),['balvoi','mars-last-stand','duck-master','dispatch-center','razer-ui','keno']);
 assert.equal(input[1].slug,'razer-ui','Sorting mutated the shared source list');
});
test('same-year projects retain supplied chronology and undated entries remain stable at the end',()=>{
 const input=[{slug:'mars-last-stand',year:'2026'},{slug:'soloos',year:'2026'},{slug:'unknown-a',year:''},{slug:'unknown-b',year:'TBD'}];
 assert.deepEqual(orderCollectionItems(input,'ai-engineering'),input);
});
