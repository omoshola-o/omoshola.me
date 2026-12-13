import test from "node:test";
import assert from "node:assert/strict";
import {blogSchema,resourceSchema} from "../src/content/schemas.ts";
test("legacy posts default safely and invalid content is rejected",()=>{
 const p=blogSchema.parse({title:"A story",description:"An actual experience",pubDatetime:"2025-10-01"});
 assert.equal(p.kind,"article");assert.equal(p.draft,false);
 assert.equal(blogSchema.safeParse({...p,cover:{path:"/../private.jpg",alt:"Photo"}}).success,false);
});
test("resources cannot publish without actual artifact and provenance metadata",()=>{
 const base={slug:"test-only",title:"Test metadata",summary:"Isolated test data, never published",tags:["test"],format:"guide",published:"2026-12-13",version:"1.0",audience:"Test runner",limitations:"Test data",license:"CC0"};
 assert.equal(resourceSchema.safeParse(base).success,false);
 const valid={...base,sources:[{id:"method",title:"Method",author:"Test",url:"https://example.test/method",accessed:"2026-12-13",locator:"Test only"}],
 artifacts:[{path:"/downloads/test-only/1.0/test.txt",mime:"text/plain",bytes:12,checksum:"a".repeat(64),accessibility:"Plain text"}]};
 assert.equal(resourceSchema.parse(valid).draft,true);
 for(const change of [{artifacts:[]},{sources:[]},{artifacts:[{...valid.artifacts[0],path:"/downloads/../secret.txt"}]},{artifacts:[{...valid.artifacts[0],checksum:"fake"}]},{artifacts:[{...valid.artifacts[0],mime:"application/x-msdownload"}]}])
 assert.equal(resourceSchema.safeParse({...valid,...change}).success,false);
});
