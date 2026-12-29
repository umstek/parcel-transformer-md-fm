import { data as postData, content as postContent } from "./post.md";
import notes from "./notes.mdown";
import readme from "./readme.markdown";
import plain from "./plain.md";
import prototype from "./prototype.md";

console.log(
  JSON.stringify({
    post: { data: postData, content: postContent },
    notes,
    readme,
    plain,
    prototype,
  }),
);
