import { validateApprovalCandidate, validateBundle, validateSelections, reviewFor } from '../image-review.mjs';
import { referenceMap, validateAwaiting } from '../awaiting.mjs';
import { loadSelections, selectedImages } from '../selections.mjs';
import { readLog, rowFix, statusOf } from '../feedback-log.mjs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { createHash, Hash } from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { renderChapter, renderIndex, chapterSlug, escapeHtml } from '../views.mjs';
import { createServer } from 'node:http';
import { mock } from 'node:test';
import { verifyLivePages } from './verify-live-pages.mjs';
// The 42 owner-approved book pictures read this on the card; their review state stays in the candidate status.
const OWNER='Approved by the owner';
// Exact captain-accepted residual matching is exercised against an isolated fixture,
// so this focused regression does not depend on gitignored candidate assets.
{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  const batch={daskam_id:52,plan_sha256:'0dc978e70d589b58a5c52e4f82cd5524ce147bd8c280b1370d62b577c66552a0',rows:[{n:10,matte:{role:'matte',file:'artifacts/d052/s010/landscape/candidate-v010.png',version:'v010',sha256:'b53dc52052dbfcfa22819ec236c2198a844ecb4cc33e3131ab5a5cdcaed6fc40'}}]};
  const exact=await validateSelections(root,[batch]);
  const image=exact.images[0];
  assert.equal(reviewFor(exact,image).status,'historical');
  assert.equal(reviewFor(exact,image).label,'Historical review material — not cleared for final publication. Captain-accepted residual per decision d052-s10-call: small orange fleck at Krishna\'s temple under the headband, and Brahma\'s complexion reads orange rather than rose-ochre.');
  const mismatch=structuredClone(batch);mismatch.rows[0].matte.sha256='c53dc52052dbfcfa22819ec236c2198a844ecb4cc33e3131ab5a5cdcaed6fc40';
  await assert.rejects(validateSelections(root,[mismatch]),/Missing or stale visual inspection: 52\/10\/matte\/v010/);
  const d094={daskam_id:94,plan_sha256:'124a40cd8e415b2e672f894285d3a4ed89fffd212a815022fd53e1aef9cf7253',rows:[{n:4,matte:{role:'matte',file:'artifacts/d094/s004/landscape/candidate-v005.png',version:'v005',sha256:'5a7ada4a8b8d95cddb3d3475b28910647699b1edc7e70316230489fa2fe0ccd9'}}]};
  const exactD094=await validateSelections(root,[d094]);
  const d094Image=exactD094.images[0];
  assert.equal(reviewFor(exactD094,d094Image).status,'historical');
  assert.equal(reviewFor(exactD094,d094Image).label,"Historical review material — not cleared for final publication. Captain-accepted residual per decision d094-s4-captain-pick: Bhattathiri's skin reads copper-orange, Brahma wears tall jewel-set crowns with heavy ornaments and small U marks on his three foreheads, and Bhagwan's tiered crown is oversized.");
  const mismatchD094=structuredClone(d094);mismatchD094.rows[0].matte.sha256='6a7ada4a8b8d95cddb3d3475b28910647699b1edc7e70316230489fa2fe0ccd9';
  await assert.rejects(validateSelections(root,[mismatchD094]),/Missing or stale visual inspection: 94\/4\/matte\/v005/);
  const d084Residuals=[[3,"artifacts/d084/s003/landscape/candidate-v003.png","v003","9d54619d5d1060af0cd956063e27259a59d2083a711ae7e2e563bb2528d4ffc9","skin-forehead-standing-rule-20261129","Independent review A found an undisclosed black round bindi on Draupadi at native pixels x=1060–1072, y=230–246."],[6,"artifacts/d084/s006/landscape/candidate-v005.png","v005","6e3013c19edc11ebbebf66cb3a7590c2950d72c922f543b1b067a7a64afe1f94","skin-forehead-standing-rule-20261129","Independent re-review noted a small residual forehead mark on Krishna; it is recorded only as the captain-accepted residual for this image."],[7,"artifacts/d084/s007/landscape/candidate-v003.png","v003","e8717902f679c0a1d20d829b40404871d136cfdf65710c8e9b9d8917eb2b0006","skin-forehead-standing-rule-20261129","Independent review B found a bright ochre curved forehead stroke on the upper-right gopika at native pixels x=1354–1373, y=183–198."],[8,"artifacts/d084/s008/landscape/candidate-v004.png","v004","430469feab44a2302368e3e420cc5cc433ba86e6066b48458b1dda3b6317607e","skin-forehead-standing-rule-20261129","Independent re-review found the lower-right gopika cheek at native pixels x=1450–1459, y=380–389 visibly orange/copper, median RGB (195,107,43), R−B 152."],[10,"artifacts/d084/s010/landscape/candidate-v002.png","v002","ba8f4ef905f5f993a50bbe80afcf25d1fe28186b4828a5b32928ebaf2e125c7c","skin-forehead-standing-rule-20261129","Independent review C found a narrow pale ochre vertical stroke on Krishna’s forehead at native pixels x=680–692, y=244–261."],[11,"artifacts/d084/s011/landscape/candidate-v005.png","v005","2386f2a2646c926e10f51cf566891fc737f87ffa17e296f60bbf40c073169328","skin-forehead-standing-rule-20261129","Independent re-review found Radha’s face/cheek at native pixels x=780–799, y=260–279 visibly orange/copper, median RGB (199,111,44), R−B 155; a small ochre forehead fleck on Krishna also remains as an accepted residual."]];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d084Residuals){
   const fixture={daskam_id:84,plan_sha256:"dfc903835772bd33b700445bb1bd0c61d1f36553a14195337d99c818cd9a51d4",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=`${sha256[0]==='a'?'b':'a'}${sha256.slice(1)}`;
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 84\/${sloka}\/matte\/${version}`));
  }
  const d080Residuals = [[1, "artifacts/d080/s001/landscape/candidate-v005.png", "v005", "18bb41cbf800617af827d39e0dd2655e56a3b2f5998c510f1da5b7c8c75c1edc", "skin-forehead-standing-rule-20261129", "Satrajit cheek patch x=1110–1198, y=205–225, RGB (151,55,31), R−B 120, and forearm patch x=1118–1166, y=345–369, RGB (168,53,36), R−B 132, visibly read orange/copper; Krishna has a non-U white slanted forehead stroke at x=555–570, y=115–145."], [2, "artifacts/d080/s002/landscape/candidate-v004.png", "v004", "141a6d5c73fc88405f332c94aad92a2272f3b2bcc20d43c356bf4c4b8cea9326", "skin-forehead-standing-rule-20261129", "Prasena torso patch x=190–240, y=405–440 measures median RGB (174,93,40), R−B 134, and visibly reads copper-orange."], [3, "artifacts/d080/s003/landscape/candidate-v007.png", "v007", "d88d0b36c89a08bc68516869a938b072e9ed5c45b02c55d5b469452d67a3df33", "skin-forehead-standing-rule-20261129", "Companion forearm patch x=55–83, y=430–465, RGB (186,68,38), R−B 148, and Prasena upper-arm patch x=1350–1395, y=695–725, RGB (205,108,34), R−B 171, read orange/copper; Krishna has a non-U white slanted forehead stroke at x=605–630, y=105–130."], [5, "artifacts/d080/s005/landscape/candidate-v006.png", "v006", "6e81abd50d13713a82455c425841239fb325cfb217f6876dcfbd7558eaed8b16", "content-touchup-standing-rule-20261129", "Independent v4 skin-only measurements on this image: Jambavan chest R−B 150 and the woman’s cheek R−B 139; both visibly read orange/copper. Satrajit upper-arm R−B 128.; Jambavan is painted with a human face rather than the contract’s bear-like muzzle; the woman is not unmistakably shown as his daughter being given to Krishna. The producer also records Krishna’s prominent peacock plume above the restrained low-crown contract."], [6, "artifacts/d080/s006/landscape/candidate-v004.png", "v004", "0a216e90163ef29e1a63ffc3db2d05fa9d390753cbe4880f03eb7749418fd96b", "skin-forehead-standing-rule-20261129", "Satrajit upper-arm patch at (1320,375), 32×26, median R−B 140, visibly reads copper-orange; Satyabhama cheek patch at (922,180), 18×14, median R−B 158, exceeds the bound ceiling and reads orange/copper."], [7, "artifacts/d080/s007/landscape/candidate-v004.png", "v004", "b5d955699f4a3d69496b038def222f2761162930a1f0f9f9dc2c6944b0b52f58", "content-touchup-standing-rule-20261129", "Independent v3 skin-only patch medians: Satyabhama cheek RGB (228,128,53), R−B 175; Shatadhanva torso RGB (183.5,114,24), R−B 159.5. Both visibly read orange/copper.; Independent v3 confirms Shatadhanva’s visible foot has four distinct toes, not five, at candidate pixels approximately x=976–1035, y=688–709, after the final targeted touch-up.; The departure panel shows Satyabhama beside Krishna as he leaves for the Kurus; canonical D080 S007 has Krishna leave first and Satyabhama travel to him only after Satrajit is killed."], [8, "artifacts/d080/s008/landscape/candidate-v005.png", "v005", "fd9332ec3fa41efc7e321d1b874b4b3c0bfd292e16a9eeeb4e104db3db8c4809", "skin-forehead-standing-rule-20261129", "Balarama chest patch x=740–789, y=350–399, RGB (219,126,62), R−B 157; Duryodhana chest patch x=1280–1329, y=350–399, RGB (211,121,59), R−B 152; and Satyabhama face patch x=315–339, y=260–284, RGB (213,120,52), R−B 161; all visibly read orange/copper."], [9, "artifacts/d080/s009/landscape/candidate-v004.png", "v004", "dcfe62b2547468173eca08d9a6534def9d4eab1e1e77dd5af3e32d55b204ea1b", "skin-forehead-standing-rule-20261129", "Independent v3 skin-only cheek patch median RGB (200,108,45.5), R−B 154.5, visibly reads orange/copper."], [10, "artifacts/d080/s010/landscape/candidate-v004.png", "v004", "16e946452f34f7960d0f9649861b071192306b4f0f42a10db7127a8ecc1b5ab8", "skin-forehead-standing-rule-20261129", "Akrura exposed arm patch at (1260,345), 75×40, median RGB (191,96,31), R−B 160, visibly reads orange/copper."], [11, "artifacts/d080/s011/landscape/candidate-v005.png", "v005", "ba44fb7ec4c0ac865e890894d8903f5260a9748c817d92bf82e7012d0df556e6", "skin-forehead-standing-rule-20261129", "Akrura forearm patch at (1030,475), 70×35, RGB (201,110,38), R−B 163; Balarama face patch at (320,218), 40×35, RGB (195,105,37), R−B 158; Kritavarma face patch at (1450,205), 35×35, RGB (193,103,38), R−B 155. All visibly read orange/copper."]];
  for (const [sloka,file,version,sha256,decision_id,flaw] of d080Residuals) {
   const fixture={daskam_id:80,plan_sha256:"f7e4180f4c7d792873cc896c2b05362c6b7a5e3ee58471cf2316ad477344656e",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=`${sha256[0]==='a'?'b':'a'}${sha256.slice(1)}`;
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 80\\/${sloka}\\/matte\\/${version}`));
  }
  const d026Residuals=[
   [1,'artifacts/d026/s001/landscape/candidate-v005.png','v005','9b3386be75c026dd58a9ea0145cbf44e0fa9a5fbf8b7da8eff2a2799fdf3890b','content-touchup-standing-rule-20261129','Both King feet show four visible toe ends rather than five after the final touch-up; skin also reads copper-orange (King R-B 147, Agastya R-B 137), accepted under the skin and forehead standing rule as well'],
   [5,'artifacts/d026/s005/landscape/candidate-v002.png','v002','42fefce91a02607c876425899bf7c977ea1708fb685ee1cbae57b0982135c55a','content-touchup-standing-rule-20261129','Gajendra shows three tusks: two separately outlined far-side tusks plus the near tusk; the final native touch-up attempt produced no image, so the best existing version v002 is kept'],
   [9,'artifacts/d026/s009/landscape/candidate-v006.png','v006','dcc3a03e3b490a7270e266eecc7fa484af180107466050bebfc67ed50157940f','skin-forehead-standing-rule-20261129','Gandharva and Gajendra skin reads copper-orange (R-B 140 and 142); Vishnu skin is saturated cobalt blue (sample RGB 24,82,159.5), brighter than muted indigo'],
   [10,'artifacts/d026/s010/landscape/candidate-v006.png','v006','8e1448d159fca6c0929a75f81655d231a2d160a473817564d1256b5e3690b0fd','skin-forehead-standing-rule-20261129','An undisclosed white U-shaped namam remains on Vishnu’s forehead at approximately x=807–836, y=142–164']
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d026Residuals){
   const fixture={daskam_id:26,plan_sha256:'4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6',rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=`${sha256[0]==='a'?'b':'a'}${sha256.slice(1)}`;
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 26\\/${sloka}\\/matte\\/${version}`));
  }
  const d059Residuals=[
   [1,'artifacts/d059/s001/landscape/candidate-v006.png','v006','df4b4ebc716e39e67ecd37e0e28ac4490f0e5f30c4d8c6522e0a783b746f2a4e','skin-forehead-standing-rule-20261129','Central gopika forearm reads copper-orange (R−B 174)'],
   [2,'artifacts/d059/s002/landscape/candidate-v005.png','v005','f854a0908083e28490dd131cce15a6685458045695c2b6b684bd3b3ddb7ad3c0','skin-forehead-standing-rule-20261129','Foreground gopika forearm reads copper-orange (R−B 162)'],
   [5,'artifacts/d059/s005/landscape/candidate-v003.png','v003','20d924edbfb494b71db291adbb0484e62368efe469fc39a6b02f93232dcced40','skin-forehead-standing-rule-20261129','Left apsara has a forehead streak'],
   [7,'artifacts/d059/s007/landscape/candidate-v005.png','v005','2f2824ceaa0c41bd8e5279d3f053d183fd36e08acb4fc2e07f7b8e819b2b3196','skin-forehead-standing-rule-20261129','Apsara arm reads copper-orange (R−B 192) and two non-U forehead marks remain'],
   [10,'artifacts/d059/s010/landscape/candidate-v005.png','v005','ebff0f7b29a9c4eea92bf2394299b29e92588a44a9cebe450d90c64936d966b3','skin-forehead-standing-rule-20261129','Bhattathiri upper arm reads copper-orange (R−B 149)'],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d059Residuals){
   const fixture={daskam_id:59,plan_sha256:'3219f4b4754fcb04ada8d5a100ce95040b878119407127875f04f1779ef05c55',rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=`${sha256[0]==='a'?'b':'a'}${sha256.slice(1)}`;
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 59\\/${sloka}\\/matte\\/${version}`));
  }
  const d061Residuals=[
   [1,'artifacts/d061/s001/landscape/candidate-v004.png','v004','c4eeb23d5d9a064600c1db0e1871eaf94dc390757eb0537692bf0dfb00e2eea9','skin-forehead-standing-rule-20261129','The boys’ visibly orange/copper skin violates the warm-brown contract; independent skin-only patches measure R−B 149, 145 and 144.'],
   [3,'artifacts/d061/s003/landscape/candidate-v003.png','v003','abdee1346d9c6eec42a6283b552a71a5f13e51ee6a41a5b770e651d03b7a090d','skin-forehead-standing-rule-20261129','The central priest has three undeclared white horizontal tripundra strokes at approximately x=930–985, y=155–195.'],
   [5,'artifacts/d061/s005/landscape/candidate-v002.png','v002','ed9d231cc87195659c74bd73066cc980a8ad392add7324abe4e1731093fd01cb','skin-forehead-standing-rule-20261129','A small dark bindi-like dot remains on the red-sari doorway gopika’s forehead at approximately x=1505–1530, y=155–190.'],
   [6,'artifacts/d061/s006/landscape/candidate-v004.png','v004','bcfb2356204a2b6017ec0b0c314cdaa58bddfdd03a5416ba690930dc9577ac4c','skin-forehead-standing-rule-20261129','Human skin remains visibly orange/copper: men measure R−B 146–147 and wives measure R−B 159–160.'],
   [8,'artifacts/d061/s008/landscape/candidate-v005.png','v005','82031fdabe7e8001fb387c5c28ecb52e7ea67575dac9b27e6982a88dc8ab02ae','skin-forehead-standing-rule-20261129','The wife has an undeclared short orange forehead stroke at approximately x=745–780, y=235–270.'],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d061Residuals){
   const fixture={daskam_id:61,plan_sha256:'164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948',rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=`${sha256[0]==='a'?'b':'a'}${sha256.slice(1)}`;
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 61\\/${sloka}\\/matte\\/${version}`));
  }
  const d068Residuals=[
   [9, 'artifacts/d068/s009/landscape/candidate-v004.png', 'v004', 'b631244e22761dd2786cfac938385dd6393ee6cf2c90008656b8671c8a63202d', 'skin-forehead-standing-rule-20261129', 'Gopika face patches at (240,325) and (1090,305) have R-B medians 149 and 164.5, above the warm-brown ceiling and visibly orange/copper; repair allowance is spent.'],
   [10, 'artifacts/d068/s010/landscape/candidate-v004.png', 'v004', '2fe460efd2430710491b3135cf14b8fca03f55696b5a89c78838409c89b9a637', 'skin-forehead-standing-rule-20261129', 'Gopika face patches at (475,180), (1170,150), and (985,455) have R-B medians 160, 154, and 160.5, visibly orange/copper; repair allowance is spent.'],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d068Residuals){
   const fixture={daskam_id:68,plan_sha256:'9f3bd9b046dafcbf3726dd573434073f258e6f928a935d347c5233f63640f7a4',rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=`${sha256[0]==='a'?'b':'a'}${sha256.slice(1)}`;
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 68\\/${sloka}\\/matte\\/${version}`));
  }
  const d069Residuals=[
   [1, "artifacts/d069/s001/landscape/candidate-v004.png", "v004", "601ba2497a08e677db4d036732e30342bb6cbecfe8680974203a4ee5a3a98ff9", "skin-forehead-standing-rule-20261129", "Gopi skin-only patch at (305,235) has median R−B 147 and reads orange-copper; Krishna has a slanted non-U forehead stroke at (846,135)."],
   [4, "artifacts/d069/s004/landscape/candidate-v006.png", "v006", "a48cf57c58eb576528c5d913c23804206e7448e188fb3f6d0b75c619315f664b", "skin-forehead-standing-rule-20261129", "Gopi skin broadly reads orange/copper (11×11 skin-only patch medians R−B 141, 145, 131 and 146; one exceeds 145); undisclosed gopi forehead marks remain at (500–506,219–224), (1059–1064,156–160), and (1376–1380,242–246). Independent review C confirms hand placement, anatomy and digits pass; repair budget is spent."],
   [7, "artifacts/d069/s007/landscape/candidate-v002.png", "v002", "c1bb6594fcc54676c5ba9cb5f60287b2eac8e7c6188032797e6f29d26ea3128f", "skin-forehead-standing-rule-20261129", "Krishna has an extra yellow forehead fleck separate from the allowed U-shaped mark, at about x=738-744, y=290-296, after the authorized repair allowance."],
   [8, "artifacts/d069/s008/landscape/candidate-v003.png", "v003", "b610d55e312e08005dcf143ef1c2eeff6f4f14443dd86721581f40e082efd8fb", "skin-forehead-standing-rule-20261129", "Krishna has a curved non-U forehead stroke at approximately x=300–314, y=138–152 after the authorized repair allowance."],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d069Residuals){
   const fixture={daskam_id:69,plan_sha256:"9c30e63fb34d2ed95235b7a0198399ee4f93e12e88f78538e2cf37b283d26d45",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=`${sha256[0]==='a'?'b':'a'}${sha256.slice(1)}`;
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 69\\/${sloka}\\/matte\\/${version}`));
  }
  const d073Residuals=[
   [4,"artifacts/d073/s004/landscape/candidate-v006.png","v006","736709922a7b37b3baa2be0c30e207b1f3bb6b062c2718bb066211cc6f7aa023","skin-forehead-standing-rule-20261129","Messenger torso patch RGB (185,109,44), R-B 141, visibly reads orange/copper in the independent review."],
   [5,"artifacts/d073/s005/landscape/candidate-v005.png","v005","4fe5d8807984ba6b89d00ab3ddf9a808bb4c72770299fa3295832061d894ab95","skin-forehead-standing-rule-20261129","Balarama upper-arm patch RGB (210,127,63), R-B 147, and Gopika face patch RGB (212,127,40), R-B 172, visibly read orange/copper in the independent review."],
   [8,"artifacts/d073/s008/landscape/candidate-v004.png","v004","42a4d6d60ae2262b1f9cdea3bde768d7520b05af8a92b20dfcb8f3b2abbbcc3e","skin-forehead-standing-rule-20261129","Akrura upper-arm patch RGB (184,102,37), R-B 147, visibly reads orange/copper in the independent review."],
   [9,"artifacts/d073/s009/landscape/candidate-v006.png","v006","a8fba77a867ed6b56d446bd26e84e6194f0e3238c47bcdc2c6d34d37e08b12e7","skin-forehead-standing-rule-20261129","Akrura upper-arm patch RGB (215,117,52), R-B 163, visibly reads orange/copper in the independent review."],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d073Residuals){
   const fixture={daskam_id:73,plan_sha256:"234febca56360251f563371e92b90851cfd105e2a9a429bd3d1f157f5e7c30ec",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 73\\/${sloka}\\/matte\\/${version}`));
  }
  const d071Residuals=[
   [4,"artifacts/d071/s004/landscape/candidate-v005.png","v005","8d1a5882887e53c3d6ec6ffe20f8d6f2496a28233aa51472b5e13af0e863a95d","content-touchup-standing-rule-20261129","The selected image omits the plan-required return beat; the final localized attempt turned Keśī back but detached the hoof held by Krishna, so v005 remains the best connected-action version."],
   [6,"artifacts/d071/s006/landscape/candidate-v005.png","v005","abbb81dfddddb59fecb09c135cb4c13fe26a3bcc0966a6a905433118b133bb88","skin-forehead-standing-rule-20261129","The central deva’s exposed skin reads pale beige/peach rather than warm brown; independent review E measured median RGB (158,106,69), R−B 89 on a cheek patch."],
   [9,"artifacts/d071/s009/landscape/candidate-v004.png","v004","53d3a279760e87089bbba6cdb7e5378b4d3bd55476681e7515db9159a2db1ed6","skin-forehead-standing-rule-20261129","Vyomāsura’s skin reads copper-orange, with independent skin-only medians R−B 153 at the cheek and 155 at the upper arm."],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d071Residuals){
   const fixture={daskam_id:71,plan_sha256:"e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,'Historical review material — not cleared for final publication. Captain-accepted residual per decision '+decision_id+': '+flaw+'.');
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp('Missing or stale visual inspection: 71\\/'+sloka+'\\/matte\\/'+version));
  }
  const d070Residuals=[
   [1,"artifacts/d070/s001/landscape/candidate-v003.png","v003","9d1f2592cf2793956aedabfa0ab38c916debcd1fdea92918df05dd130097495f","content-touchup-standing-rule-20261129","Human skin reads saturated orange/copper: median R−B is 142 on Nanda’s chest, 136 on a cowherd forearm and 138 on a cowherd face. Three prominent women appear although the stanza-1 plan lists Krishna, Nandagopan, Gopas and Sudarshana. Independent review G saw no forehead fleck."],
   [2,"artifacts/d070/s002/landscape/candidate-v005.png","v005","298b328720db9be5bdea8235b3cf5d5ebb2aa9a966ed0ca7ce4cd16f093c115a","skin-forehead-standing-rule-20261129","A separate white curved forehead stroke is visible on the emerging Sudarshana at approximately x=766–791,y=216–232; it is not disclosed by the plan or Sudarshana contract."],
   [3,"artifacts/d070/s003/landscape/candidate-v003.png","v003","d0a63495e20ac21c63069128891a59b55a08741487625a09e25947ef4955c2f3","skin-forehead-standing-rule-20261129","One small orange forehead stroke appears on Sudarshana at approximately x=1048–1067,y=147–165 and is not disclosed by the plan or his contract."],
   [4,"artifacts/d070/s004/landscape/candidate-v003.png","v003","9961c7b6c6160bd8d6f95aa4bf8e1ea4339dd5716e640c07866752261779a2f1","skin-forehead-standing-rule-20261129","One orange non-U forehead stroke is visible on Krishna at approximately x=727–742,y=157–174; the plan permits only a bare forehead or small traditional U-shaped namam."],
   [5,"artifacts/d070/s005/landscape/candidate-v002.png","v002","19464d03f0a53755cd8a68674bde886d1f2b2b357ca523f3605bbf0e7889f77c","skin-forehead-standing-rule-20261129","Three small dark forehead flecks remain on the distant Gopikas at approximately x=1210–1222,y=137–150; x=1333–1345,y=110–123; and x=1485–1497,y=75–88."],
   [9,"artifacts/d070/s009/landscape/candidate-v005.png","v005","2daaace9e853503e19732b039ecce15b17cc3c794b434f8122608c0baceae182","content-touchup-standing-rule-20261129","Each of the three Devas at approximately candidate pixels x=1015–1450, y=8–100 wears a tall stacked, highly ornamented gold crown; the repeated tiered headpieces read as elaborate palace-like regalia, beyond the Devas contract's modest crowns."]
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d070Residuals){
   const fixture={daskam_id:70,plan_sha256:"fd3d215d85f0eac1862d49a5d62ba3106baa297a4195bcd94197f0f68fb0af55",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 70\/${sloka}\/matte\/${version}`));
  }
  const d075Residuals=[
   [1,"artifacts/d075/s001/landscape/candidate-v008.png","v008","a4aca1b9d2bd621df6c652134d610b708566937e11aa7ce1c68f7e6963e28ca9","skin-forehead-standing-rule-20261129","Independent review G: Balarama reads orange/copper; skin-only chest R−B 145, upper arm 147 and face 147."],
   [2,"artifacts/d075/s002/landscape/candidate-v009.png","v009","3f97aff2424c822a45901a3fd88aed94892cb3a2c0835836631df17a88b50821","skin-forehead-standing-rule-20261129","Independent review D: prominent foreground gopa reads orange/copper; skin-only patch R−B 170."],
   [3,"artifacts/d075/s003/landscape/candidate-v008.png","v008","375186c03bc10851d3103599923d9fa72ddfff1d81f71aec20fb3aa7c2f839b4","skin-forehead-standing-rule-20261129","The prominent right-side gopa's exposed upper arm at x=1605–1624, y=420–439 measures median R−B 149 and visibly reads copper/orange at full-image scale."],
   [4,"artifacts/d075/s004/landscape/candidate-v006.png","v006","f0cb83593a8f6a62f717c1ad1b3d74289e6a96f076cc880cbf376b9a28f12d02","content-touchup-standing-rule-20261129","Balarama's skin reads orange/copper (face R−B 142, neck 149, arm 151, other arm 144); Krishna has a visible non-U orange forehead stroke at x=849–862, y=165–178; smooth shading and bright skin highlights depart from the matte series contract."],
   [5,"artifacts/d075/s005/landscape/candidate-v003.png","v003","b88b9b1478d2bc24a296240395e5b0495371f7d64db5abcb64fbf410390639cf","skin-forehead-standing-rule-20261129","Independent review B: prominent crowd skin reads copper/orange; cheek patch R−B 151."],
   [7,"artifacts/d075/s007/landscape/candidate-v007.png","v007","8410492d288b122fa024584899ab6ed813728d039d195c89ce600104abb58c71","content-touchup-standing-rule-20261129","Independent review G: Mushtika’s distinct lower-right floor hand shows four fingers and no visible thumb; Balarama reads orange/copper with chest and upper-arm skin patches R−B 148."],
   [9,"artifacts/d075/s009/landscape/candidate-v006.png","v006","b65ccbdcd90ab386a35e8892290a11ad9e1c8a1e5c52431fd0c595ae79473d74","skin-forehead-standing-rule-20261129","Independent review E: Kamsa chest reads copper/orange at R−B 163; deva upper chest reads yellow-orange at R−B 152."],
   [10,"artifacts/d075/s010/landscape/candidate-v006.png","v006","2a0b8a5fa65184854a5943c92f43c25d40beac72e2ccaf7169238f6664e6a8a6","skin-forehead-standing-rule-20261129","Independent review E: Devaki, Vasudeva and Ugrasena read orange/copper at R−B 155, 152 and 144; Devaki’s dot with vertical streak and Vasudeva’s horizontal/slanted strokes do not match their contracts."],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d075Residuals){
   const fixture={daskam_id:75,plan_sha256:"387bb9cadd0dc277280ded32b65681b550a5d2f05e17bb7b53617984e8941bf4",rows:[{n:sloka,matte:{role:"matte",file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,"historical");
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==="a"?"b":"a");
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 75\\/${sloka}\\/matte\\/${version}`));
  }
  const d074Residuals=[
   [1,"artifacts/d074/s001/landscape/candidate-v007.png","v007","01ead955e5d3b62a877334f799128e26e53615a9ba66e3ad86c992ea1df61b7b","skin-forehead-standing-rule-20261129","Independent Review C measured companion exposed-arm skin patches R−B 149.5 and 147; enlarged patches read orange/copper above the warm-brown limit."],
   [2,"artifacts/d074/s002/landscape/candidate-v005.png","v005","a811121c9bc322a348ab0246560f9cb2147f21e69001117bb3f5a8281be39cc2","skin-forehead-standing-rule-20261129","Leftmost woman cheek skin-only patch median R−B 149, above warm-brown limit; selected version retains a copper reading."],
   [3,"artifacts/d074/s003/landscape/candidate-v006.png","v006","07b7131de8c655f125f987abbeef131d8cd55cd89ffa3204ee01fb1808a1f3e4","skin-forehead-standing-rule-20261129","Washerman torso skin-only patch median R−B 156, above warm-brown limit; independent reviewer found orange/copper skin."],
   [7,"artifacts/d074/s007/landscape/candidate-v006.png","v006","fddbe777659324823341d7b18a9ca9af8596860fbe2b38a63431350c2e31d16e","skin-forehead-standing-rule-20261129","The exact-checksum producer report found Kubja’s cheek orange/copper at R−B 155. Independent Review C measured Devaki’s cheek skin-only patch at (1490,310,20,20) as R−B 153, visibly orange/copper above the warm-brown limit, and Kubja’s arm at R−B 136, reading warm brown; its verdict remains needs-fix."],
   [9,"artifacts/d074/s009/landscape/candidate-v008.png","v008","0cede8aa2ac7ec0404b0ed1ebe2d8f666808e611f171b94d07a31a1eb2b480b3","skin-forehead-standing-rule-20261129","Independent Review C measured Kamsa’s chest at R−B 154 and a guard chest at 143 plus arm at 145; the exposed skin reads orange/copper, with Kamsa above the warm-brown limit."],
   [10,"artifacts/d074/s010/landscape/candidate-v007.png","v007","c60fcc6ee704548063979af3a9184de5bd52f4f075a4e726bfeed87be14ee584","skin-forehead-standing-rule-20261129","Shridama cheek skin-only patch at (270,320,20,20) has measured median R−B 153 and reads orange/copper above the warm-brown limit."],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d074Residuals){
   const fixture={daskam_id:74,plan_sha256:"db5b9ba5a57340c81a6e8d5c280d111916e061c14fd0308166eda86f582f408c",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 74\\/${sloka}\\/matte\\/${version}`));
  }
  const d076Residuals=[
   [1,"artifacts/d076/s001/landscape/candidate-v003.png","v003","32ce4449f236524111293842fdaf23b92e4e93e25e012b29a7fb7196ff3b17ef","skin-forehead-standing-rule-20261129","Pale slanted stroke on Krishna\u2019s forehead at x=904\u2013925,y=128\u2013148 and three bright horizontal strokes on the revived young man\u2019s forehead at x=247\u2013296,y=257\u2013282; neither mark is disclosed by the plan or bound character contracts."],
   [3,"artifacts/d076/s003/landscape/candidate-v007.png","v007","f1c057b9a42c8da441d59dc8ef7fbfd5edbefea09922cea6a22940b1cd732880","skin-forehead-standing-rule-20261129","The producer sampling correction (art/reviews/d076-s003-sampling-correction-v001.md) identifies independent review A’s point (1270,330) as chariot structure, not Uddhava skin; its R−B 161 reading is invalid as a skin measurement. The separate producer gopika upper-arm skin-only patch at x=112–127,y=322–337 has median RGB (191,103,44), R−B 147, and remains visibly orange/copper. The original independent report and needs-fix verdict remain unchanged."],
   [4,"artifacts/d076/s004/landscape/candidate-v003.png","v003","ba06d001fe18567d6dd414ee20839b00696ced0167d4783c927ff138975a3303","skin-forehead-standing-rule-20261129","Uddhava chest patch median RGB (165,58,43), R\u2212B 120, and foreground gopika cheek patch median RGB (174,98,42), R\u2212B 129, both visibly read saturated copper-orange despite their numeric values."],
   [6,"artifacts/d076/s006/landscape/candidate-v003.png","v003","3fdbfe15715fbf8b3210595e08d0db8c9dc531b0ce34d40c089c0f28676da403","skin-forehead-standing-rule-20261129","Upper-left gopika forearm patch at x=870\u2013879,y=405\u2013414 measures R\u2212B 147 and reads orange/copper; an undisclosed red forehead dot remains near x=230\u2013236,y=140\u2013146."],
   [11,"artifacts/d076/s011/landscape/candidate-v001.png","v001","e54c34114d7884c2d4daec5f913cfded0c84c153eb06eb6002ef5b709b968232","content-touchup-standing-rule-20261129","Uddhava\u2019s visible foot at x=1380\u20131455,y=845\u2013878 has only four separately drawn toes."],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d076Residuals){
   const fixture={daskam_id:76,plan_sha256:"bf5c51e212cb1acdec29d37a06b416ea8896bf75ad0d16ef72bf5bc518797617",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 76/${sloka}/matte/${version}`));
  }
  const d077Residuals=[
   [1,"artifacts/d077/s001/landscape/candidate-v003.png","v003","3f0daabaf7311866edaf563e3418e8612cd1e76bc2ee5977d5a0bc632865c4e3","skin-forehead-standing-rule-20261129","Uddhava and Kubja skin reads orange/copper (skin-only median R−B 150 and 187); Krishna has a short gold forehead dash and Kubja an undisclosed gold forehead dot/stroke. Uddhava’s olive shoulder cloth differs from the required muted maroon, an accepted clothing residual under content-touchup-standing-rule-20261129"],
   [4,"artifacts/d077/s004/landscape/candidate-v003.png","v003","a9cafb2210d9ee3f56663de3a1cf7433d5033abf3258add4767ef13c40330729","skin-forehead-standing-rule-20261129","Kubja (R−B 184) and Upaśloka (R−B 166) skin reads orange/copper; Nārada’s face reads copper-toned and has three undisclosed horizontal white forehead stripes."],
   [6,"artifacts/d077/s006/landscape/candidate-v003.png","v003","f613b8bf392105a29588ee3b8d410c0916dbd7b2e3c85802c97b058dac4fc882","skin-forehead-standing-rule-20261129","Jarāsandha skin reads orange/copper (R−B 157), and he has three undisclosed bright horizontal forehead stripes. The producer review found that Balarāma’s skin reads copper (RGB (182,100,40), R−B 142)"],
   [7,"artifacts/d077/s007/landscape/candidate-v003.png","v003","abde6eb4e49a846a5186f09679944f83989529f1023ef8fed3698f9d3ff8447c","skin-forehead-standing-rule-20261129","Jarāsandha skin reads orange/copper (skin-only median R−B 151). The producer review found that Balarāma’s skin reads copper (RGB (179,95,39), R−B 140)"],
   [8,"artifacts/d077/s008/landscape/candidate-v003.png","v003","99c050038691dbb5ee96667fcae7506d04f4c716b74d5dc2dbdb0373f90906f0","skin-forehead-standing-rule-20261129","Balarāma and Jarāsandha skin reads orange/copper (skin-only median R−B 148 and 150). The producer review found orange/copper skin on all three petitioners (RGB (191,104,42), (197,104,41), and (203,111,45), with R−B 149, 156, and 158 respectively)"],
   [11,"artifacts/d077/s011/landscape/candidate-v002.png","v002","4d17745173a2fd7e3003e4e1fb4d256f1094e865eb4a59c98e1792d892122fa4","skin-forehead-standing-rule-20261129","Muchukunda skin reads copper/orange; independent re-review measured R−B 151 after the crown was corrected."],
   [12,"artifacts/d077/s012/landscape/candidate-v004.png","v004","67f1a64b9042057ae0e062eaae6615e43e56b9157be0d6e984f1dde942338500","content-touchup-standing-rule-20261129","Jarasandha skin reads copper/orange (R−B 162), and his right foot resolves into only three distinct toe forms, reading as malformed anatomy. The producer review found that the third traveler’s skin reads orange/copper (RGB (194,106,44), R−B 150)"],
   [2,"artifacts/d077/s002/landscape/candidate-v003.png","v003","471152f8613aba9590227513aeab37ab38fe0e1fbd8ca43563be23538c8efe7c","skin-forehead-standing-rule-20261129","Sairandhrī skin reads orange/copper; a focused skin-only 11×11 patch has median RGB (200,107,35), R−B 165, on the pinned candidate bytes."],
   [3,"artifacts/d077/s003/landscape/candidate-v003.png","v003","2e981a88ffcc7dcfff4f590bc980064cdcbc50a9991d26cfaf3b73158cebed4d","skin-forehead-standing-rule-20261129","Sairandhrī skin reads orange/copper; a focused skin-only 11×11 patch has median RGB (201,119,53), R−B 148, above the warm-brown limit on the pinned candidate bytes."],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d077Residuals){
   const fixture={daskam_id:77,plan_sha256:"225c38782583426835788e854e6ab5bf856314a0323fd8eb2fc053e5b32f717b",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 77\/${sloka}\/matte\/${version}`));
  }
  const d078Residuals=[
   [2,"artifacts/d078/s002/landscape/candidate-v004.png","v004","bd0818253d7983cb3642af9437595dc5287653bb902c1543b09990da1d40a22e","skin-forehead-standing-rule-20261129","Krishna's forehead has a narrow pale diagonal stroke between the brows; it is not a small traditional U-shaped namam and is not permitted by the frozen adult Dvārakā Krishna contract or the captain's standing Krishna forehead rule."],
   [1, "artifacts/d078/s001/landscape/candidate-v004.png", "v004", "3334098ce6dd5f29fb80fb11684994263e257d82e51aebfb2e3d7bfa6797a5c1", "content-touchup-standing-rule-20261129", "Krishna’s screen-right side-view foot has only three distinct toe ends; the screen-left foot has five and both hands show five digits"],
   [3, "artifacts/d078/s003/landscape/candidate-v006.png", "v006", "e776d24607caffdb093f3e9ffa669f19a80e79b026b1671d39e83a720507fa78", "skin-forehead-standing-rule-20261129", "Warm-brown skin departure: Rukmini cheek R−B 161, Rukmi torso R−B 148 and Shishupala cheek R−B 153; all three patches read orange/copper"],
   [4, "artifacts/d078/s004/landscape/candidate-v005.png", "v005", "cebc0233ab7a3da28c23b02366511e21ba6e971c11570801ab463b6774c44c5b", "skin-forehead-standing-rule-20261129", "The messenger’s torso skin patch R−B 147 reads copper/orange above the limit; Rukmini’s cheek R−B 143 reads warm brown"],
   [7, "artifacts/d078/s007/landscape/candidate-v006.png", "v006", "2049b61e54083ac24c7e9fb037261e070f5eeaeab24202d48c22cbbecb9a07b0", "skin-forehead-standing-rule-20261129", "Rukmini’s cheek skin patch R−B 155 reads orange/copper, above the 145 limit"],
   [9, "artifacts/d078/s009/landscape/candidate-v007.png", "v007", "b284bb340031479e805502bda7e30d077b9da229e83fb54ff922512e8efad00e", "skin-forehead-standing-rule-20261129", "The messenger’s skin reads orange/copper: skin-only cheek patch R−B 168, forehead patch R−B 158 (RGB 207,112,49), and the exposed upper arm shares the orange cast. Independent review found no pseudo-writing on the rug border"],
   [10, "artifacts/d078/s010/landscape/candidate-v004.png", "v004", "9ac99c60b941091a134e907ad3a198156522c40201160e4e1626f1bae706f677", "skin-forehead-standing-rule-20261129", "The messenger’s skin reads copper-orange: face R−B 164 and torso R−B 161, both above the 145 limit"],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d078Residuals){
   const fixture={daskam_id:78,plan_sha256:"28c6a137dca9114ce7faaf06e660d407e1bf3f660688dd8ae1d34f8034b649ae",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 78/${sloka}/matte/${version}`));
  }
  const d079Residuals=[
   [8, "artifacts/d079/s008/landscape/candidate-v004.png", "v004", "9fe70bfe8a14a44d878acee51dfe9aa324ab742842b61e54ebc3b78d87682024", "skin-forehead-standing-rule-20261129", "Kneeling figure skin patch median RGB (228,135,52), R−B 176; reads orange/copper above the 145 ceiling."],
   [1, "artifacts/d079/s001/landscape/candidate-v005.png", "v005", "07d5046bfd0ff6662ed55939d5864e57456e5c1ce133e7540298db425a8174c5", "skin-forehead-standing-rule-20261129", "Rukmini skin-only cheek patch at (895,495), 22×18 px, median RGB (239.5,138,46), R−B 193.5; reads orange/copper above the 145 ceiling."],
   [3, "artifacts/d079/s003/landscape/candidate-v005.png", "v005", "e12f5f70e30ec30919c7fad2c4be0f87349d8bbe86f73d19f46fde63619f2160", "skin-forehead-standing-rule-20261129", "Rukmini skin-only forearm/face patch at (1010,380), 18×18 px, median RGB (203,111,54), R−B 149; it visibly reads orange/copper and exceeds the bound ceiling."],
   [4, "artifacts/d079/s004/landscape/candidate-v005.png", "v005", "1eac5492fd68bcd7c82843f009c537011489380d140adc4513867ac47991616e", "skin-forehead-standing-rule-20261129", "Rukmini forearm skin-only patch at x=690–709,y=820–839, median RGB (212,107,45), R−B 167; it visibly reads orange/copper above the captain limit."],
   [5, "artifacts/d079/s005/landscape/candidate-v005.png", "v005", "256fda6469cdfabfac28efc0b8941cb25350c92327f14cf4482caba5178750eb", "skin-forehead-standing-rule-20261129", "Rukmini skin-only cheek patch at (850,235), 18×18 px, median RGB (230,119,43), R−B 187; reads orange/copper at full-image scale."],
   [6, "artifacts/d079/s006/landscape/candidate-v005.png", "v005", "6eccb088bfbba8fdf9257444ef7e84e74ecb195e5cc231993fb4a809b95f62b1", "skin-forehead-standing-rule-20261129", "Rukmini skin-only cheek patch at (270,205), 18×18 px, median RGB (222.5,111,36), R−B 185; it visibly reads orange/copper above the warm-brown requirement."],
   [7, "artifacts/d079/s007/landscape/candidate-v004.png", "v004", "1ff6eca529ca498a03d8c6dac9b15320e6fb06bda8a925bc62c17729cf4a098c", "skin-forehead-standing-rule-20261129", "Rukmini skin-only patch at (535,390), 20×20 px, median RGB (212,113,43), R−B 169; visibly orange/copper and above the bound tolerance."],
   [9, "artifacts/d079/s009/landscape/candidate-v005.png", "v005", "b998aaa19577ab2c47dcea8d38795c3b6d44fa7bb1f9de55bab252e82cba363c", "skin-forehead-standing-rule-20261129", "Rukmini upper-arm patch at (530,460), 20×20 px, median RGB (224,126,61), R−B 163, reads orange/copper; Balarama chest patch at (875,270), 20×20 px, median RGB (198,115,52), R−B 146, also reads copper-orange above the 145 ceiling."],
   [10, "artifacts/d079/s010/landscape/candidate-v003.png", "v003", "acf9ff110be45598c7eb17580027f4957daf0c42ae422b5b7002dc3c08d119b8", "skin-forehead-standing-rule-20261129", "Rukmini cheek patch at (952,254), 20×20 px, median RGB (191,99,47), pixelwise median R−B 144; it reads copper-orange at full-image scale despite being below the numeric ceiling."],
   [12, "artifacts/d079/s012/landscape/candidate-v004.png", "v004", "b842ccaac40cb3ea59b8005361cc61806a08e08f8d179b298ba7347353e81369", "skin-forehead-standing-rule-20261129", "Bhattathiri cheek patch at (390,390), 18×18 px, median RGB (191,99,43), R−B 148; it reads orange/copper above the bound ceiling."],
  ];
  const d079PlanHash='560d16da02500d0aad26585195cc41702f5b31f7d02f87434871c8d2819d1b9d';
  const d079PlanFile=path.join(root,'art/plans/d079.json');
  const d079Plan=JSON.stringify({stanzas:d079Residuals.map(([n])=>({n,scene_brief:'Fixture scene'}))});
  const fixturePlanHash=createHash('sha256').update(d079Plan).digest('hex');
  const digest=Hash.prototype.digest;
  await fs.mkdir(path.dirname(d079PlanFile),{recursive:true});
  const planDigestMock=mock.method(Hash.prototype,'digest',function(encoding){
   const actual=digest.call(this,encoding);
   return actual===fixturePlanHash?d079PlanHash:actual;
  });
  try{
   for(const [sloka,file,version,sha256,decision_id,flaw] of d079Residuals){
    const fixture={daskam_id:79,plan_sha256:d079PlanHash,rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
    const missingReview=new RegExp(`Missing or stale visual inspection: 79/${sloka}/matte/${version}`);
    await assert.rejects(validateSelections(root,[fixture]),{code:'ENOENT',path:d079PlanFile});
    await fs.writeFile(d079PlanFile,d079Plan);
    const exactResidual=await validateSelections(root,[fixture]);
    assert.deepEqual(reviewFor(exactResidual,exactResidual.images[0]),{
     status:'historical',label:`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`
    });
    const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
    await assert.rejects(validateSelections(root,[mismatchResidual]),missingReview);
    await fs.writeFile(d079PlanFile,JSON.stringify({stanzas:[{n:sloka,scene_brief:'Revised scene'}]}));
    await assert.rejects(validateSelections(root,[fixture]),missingReview);
    await fs.rm(d079PlanFile);
   }
  }finally{
   planDigestMock.mock.restore();
  }
  const d024Residuals=[
   [1,'artifacts/d024/s001/landscape/candidate-v005.png','v005','654aef23f482325426fcb43b2ca46282d209f4af6c71667ac284ea9231027083',"Hiraṇyakaśipu's skin reads copper-orange (R−B 166)"],
   [2,'artifacts/d024/s002/landscape/candidate-v006.png','v006','c035ff130f606d2b576dbe624c825dd543355b6a4a53526517d82f2f01459668',"Hiraṇyakaśipu's skin reads copper-orange (R−B 160)"],
   [4,'artifacts/d024/s004/landscape/candidate-v005.png','v005','3e789ad909a61092472b13146515a840f6a686bc9875949663da5601c3647687',"Nārada's skin reads copper-orange (R−B 153)"],
   [8,'artifacts/d024/s008/landscape/candidate-v004.png','v004','dedebc390c5370ad053be1a081618f389641b63c31d262c2f5af96925dab8ac5','Visible skin on Prahlāda and listeners reads orange/copper (Prahlāda cheek R−B 156, upper arm 145, palm 146; left listener arm 147; right listener back 154)'],
   [9,'artifacts/d024/s009/landscape/candidate-v004.png','v004','9f73fe06fea470e6edd5bf9f4ad7c7013643dfd59cdbc666abf8f3102f25aaa8',"Prahlada's skin reads copper-orange (R-B about 150)"]
  ];
  for(const [sloka,file,version,sha256,flaw] of d024Residuals){
   const fixture={daskam_id:24,plan_sha256:'ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1',rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision skin-forehead-standing-rule-20261129: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=`${sha256[0]==='a'?'b':'a'}${sha256.slice(1)}`;
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 24\\/${sloka}\\/matte\\/${version}`));
  }
  const orangeResiduals=[
   [17,1,'artifacts/d017/s001/landscape/candidate-v006.png','v006','ec84bdf3a0292385e8927c2aaeb881cb8e26dca51d689f1297f814a9385d0fa9','923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807','d017-orange-stanzas-call',"Suruchi's skin reads orange/copper and Suniti's is above the warm-brown limit"],
   [17,2,'artifacts/d017/s002/landscape/candidate-v006.png','v006','049220838ffe363dc4b54d95a79a557c8e4c51c56fb8e195e4ff88041797fa5e','923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807','d017-orange-stanzas-call',"Suruchi's and Uttanapada's skin reads orange/copper"],
   [17,5,'artifacts/d017/s005/landscape/candidate-v005.png','v005','8c92196ac93a5d1565c079f8cc7a030f738ee199637cbbd0033c8fd9a3fe76d5','923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807','d017-orange-stanzas-call',"Dhruva's skin reads orange/copper and he has a white U-shaped forehead mark; raised-foot toe count is ambiguous"],
   [17,6,'artifacts/d017/s006/landscape/candidate-v003.png','v003','4e7c74d0d24591cb83800be4866389a91d4031035ed7336e6b27342f0bc9c2fd','923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807','d017-orange-stanzas-call',"Dhruva's skin reads orange/copper"],
   [17,7,'artifacts/d017/s007/landscape/candidate-v003.png','v003','bfd47bd5f3435feee99f301c3fa607b21057d45aa4d66394ee103bf0b81c7d82','923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807','d017-orange-stanzas-call','the planned Garuda is absent from the scene'],
   [17,10,'artifacts/d017/s010/landscape/candidate-v003.png','v003','844c1342200f35fabddbbaeac1d6c07ff44399702f4b331637b7dc79ed39399a','923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807','d017-orange-stanzas-call',"Dhruva's skin reads orange/copper and Kubera has a red forehead mark"],
   [16,1,'artifacts/d016/s001/landscape/candidate-v005.png','v005','3833e1ddc499f1d22e007b9c0a7ae4bcbec269e4acacdcbd97d4865d09729308','80bd702b43a31b67ecc9ea873c0c1cd606a1353c68e4c4789a6a7d41d67a980f','d016-orange-stanzas-call',"Daksha's and Prasuti's skin reads orange/copper; Daksha's open-hand digit count is uncertain"],
   [16,8,'artifacts/d016/s008/landscape/candidate-v004.png','v004','86b536c324aca952c0f0e2e8a4fdb3692d1d4045ac140fd3cc87fbb55a8190ff','80bd702b43a31b67ecc9ea873c0c1cd606a1353c68e4c4789a6a7d41d67a980f','d016-orange-stanzas-call',"Indra's and Urvashi's skin reads orange/copper; the vision link to Krishna is less explicit than planned"],
   [16,9,'artifacts/d016/s009/landscape/candidate-v005.png','v005','b65e9f036bc1392f791668050d2827c353caf3ee138c98d56db9209d1d18ead4','80bd702b43a31b67ecc9ea873c0c1cd606a1353c68e4c4789a6a7d41d67a980f','d016-orange-stanzas-call',"Sati's and Daksha's skin reads orange/copper, especially Sati's"],
   [16,10,'artifacts/d016/s010/landscape/candidate-v003.png','v003','fafe7aced43f9e4045a2eb845de4cd366b293eb72bdc20c3803b880a3c9d70d7','80bd702b43a31b67ecc9ea873c0c1cd606a1353c68e4c4789a6a7d41d67a980f','d016-orange-stanzas-call',"the priest's skin reads orange/copper"]
  ];
  for(const [chapter,sloka,file,version,sha256,plan_sha256,decision_id,flaw] of orangeResiduals){
   const fixture={daskam_id:chapter,plan_sha256,rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=`${sha256[0]==='a'?'b':'a'}${sha256.slice(1)}`;
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: ${chapter}\\/${sloka}\\/matte\\/${version}`));
  }
  const d025Residuals=[
   [1,'artifacts/d025/s001/landscape/candidate-v003.png','v003','b958d961334d2337f850ab1f25c076561b483cb5b715ce597d8e95ef419eb156','content-touchup-standing-rule-20261129',"Brahma's central head wears a tall tiered crown beyond his contract"],
   [2,'artifacts/d025/s002/landscape/candidate-v003.png','v003','51da086f1b0e1db0cd77bd6da4078ada676ca22f58bec3ec3d60c6a17c85b0c5','content-touchup-standing-rule-20261129',"Hiranyakashipu's raised chest hand shows three fingers and a thumb"],
   [3,'artifacts/d025/s003/landscape/candidate-v005.png','v005','8d4a8b541947ddd59143dd2d84f11ae79f96dffc3687cb33405c1b2a76a3002c','skin-forehead-standing-rule-20261129',"Narasimha's face and upper body read copper-orange (R-B 177)"],
   [6,'artifacts/d025/s006/landscape/candidate-v007.png','v007','1892620648f43e363005a878d1be3fcee1498b97c0af106346a95bf6ca940ade','skin-forehead-standing-rule-20261129','Narasimha and Hiranyakashipu skin reads copper-orange (Narasimha R-B 161)'],
   [8,'artifacts/d025/s008/landscape/candidate-v006.png','v006','f9c068e3ccb3fa79aa1a798c8055bb42e372e98441409071ab8bbb8552fa54ae','skin-forehead-standing-rule-20261129',"a deva witness's face reads orange-ochre (R-B 153)"],
   [10,'artifacts/d025/s010/landscape/candidate-v008.png','v008','349eca1027fee5b3d47dfe90e4d93cd101ceba8b5e74dac60899c8c03de779bc','skin-forehead-standing-rule-20261129','Narasimha, Prahlada and Indra skin reads copper-orange (R-B 148-160)']
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of d025Residuals){
   const fixture={daskam_id:25,plan_sha256:'3990440c027bec4bc261fe7dd504c7b4340bb1acded670dd62fe7c47a18f6651',rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=`${sha256[0]==='a'?'b':'a'}${sha256.slice(1)}`;
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: 25\\/${sloka}\\/matte\\/${version}`));
  }
  const newlyAcceptedResiduals=[
   [1,1,'artifacts/d001/s001/landscape/candidate-v005.png','v005','3e70521cb8441478b5c226dec3dfdfaacc9306df1ade5ad1b404cb4f72dcb9c7','70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9','content-touchup-standing-rule-20261129','At full-image scale, bright polished gold architecture and glossy idol modelling remain more saturated, finely textured and metallic-looking than the required matte D001 S004/S008 painted-ochre mural treatment'],
   [1,2,'artifacts/d001/s002/landscape/candidate-v007.png','v007','072859d99a740d048bbae47a0906b79f2104ccd02a8fb9293dd7e9e8b65cdecc','70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9','content-touchup-standing-rule-20261129','Reflective glossy gold and high-contrast shrine/deity modelling still depart from the matte D001 mural style; the left devotee’s skin reads orange/copper at R−B 158'],
   [1,5,'artifacts/d001/s005/landscape/candidate-v007.png','v007','4a2c8d2024781c2da3168b96a84c22b41936a8420b3f0c05d07d439860aaf516','70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9','content-touchup-standing-rule-20261129','Bright specular gold on the halo and ornaments with a highly detailed glossy finish remains outside the matte D001 S004/S008 painted-ochre mural treatment'],
   [1,6,'artifacts/d001/s006/landscape/candidate-v005.png','v005','7023ba9df7544cfe58497f5f315e4e8a25b602445370dfee8d3e286b030b2f23','70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9','content-touchup-standing-rule-20261129','The seated devotee’s skin reads copper-orange at R−B 161, and saturated finely modelled shrine gold remains glossy/specular rather than the required matte D001 temple-mural ochre'],
   [15,1,'artifacts/d015/s001/landscape/candidate-v010.png','v010','8102bec4089873b15966a8a7eb13292d756fec5ed0a4466ce730d50713fd604d','6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e','skin-forehead-standing-rule-20261129',"Devahuti's skin reads orange"],
   [15,2,'artifacts/d015/s002/landscape/candidate-v004.png','v004','9f7b579d5887f606886500d96fbd8b31b13243fb6013477d3a3436592f496b13','6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e','d015-orange-call',"Devahuti's skin reads orange"],
   [15,3,'artifacts/d015/s003/landscape/candidate-v004.png','v004','60a0332aaaf3ce7f218e0c2839fe15ac60f48bd59d04c0f5ccb33639b9ce6801','6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e','d015-orange-call',"Devahuti's skin reads orange"],
   [15,4,'artifacts/d015/s004/landscape/candidate-v004.png','v004','530f718d9fb5218c4fd87f899018a897b5c452b0f41560b9fc5488e7d1228858','6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e','d015-orange-call',"Devahuti's skin reads copper; Vishnu wears a tall tiered crown and a white/red forehead mark; Devahuti's joined thumbs overlap"],
   [15,5,'artifacts/d015/s005/landscape/candidate-v003.png','v003','ba418b044289095405e31ae080b3c882079f3883737dfe9cacd66129dea470ff','6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e','d015-orange-call','Krishna wears a tall tiered crown'],
   [15,8,'artifacts/d015/s008/landscape/candidate-v003.png','v003','bff34bcda31df56c64f577c6cd6e732aea5d8b71ef8de77f83868db5bf80e6f2','6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e','d015-orange-call','the planned return path is missing and Krishna wears a tall tiered crown'],
   [15,9,'artifacts/d015/s009/landscape/candidate-v003.png','v003','0b31b8021fb857775d816d14ec3d2636d16ca69078882e70ee0372abf2ffcfdb','6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e','d015-orange-call',"Devahuti's skin reads orange/copper and she wears a bindi"],
   [15,10,'artifacts/d015/s010/landscape/candidate-v003.png','v003','88b793d4b0776d18e3389357100c4107669732d352fa64e5611a54457145af01','6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e','d015-orange-call','Krishna has a small pale fleck below his U namam and wears a tall tiered crown'],
   [18,9,'artifacts/d018/s009/landscape/candidate-v004.png','v004','b73ee1c0b7b9a9acf4b3d22882848eff7db33c15029baa48ed92dc692e03d5e2','a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083','skin-forehead-standing-rule-20261129',"a pale vertical streak on Vishnu's forehead"],
   [18,8,'artifacts/d018/s008/landscape/candidate-v003.png','v003','2586270bae41a0b5ec1f4b6000f8149427447e381af3961db3dcda29f356ce5c','a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083','skin-forehead-standing-rule-20261129',"a pale vertical mark on Brahma's forehead"],
   [18,10,'artifacts/d018/s010/landscape/candidate-v004.png','v004','869c3667491400c8b2705ae8a57eab2321ef46763127111e629549573b61ba57','a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083','skin-forehead-standing-rule-20261129',"a pale-gold vertical stroke on Prthu's forehead"],
   [18,5,'artifacts/d018/s005/landscape/candidate-v006.png','v006','45178092cb474f997217f681bd93abc7c5ac8dcecb6f643f5aea22adc08ef997','a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083','content-touchup-standing-rule-20261129',"Prithu's far foot shows four toes; skin reads slightly warm"],
   [19,7,'artifacts/d019/s007/landscape/candidate-v004.png','v004','eb3f73100a10f231a723ac123e17cf004417683cdf3a34269c3757d613ba5e13','63ec5ff0632705851f044f19bef91717fce0a480a706a8c69cb6f3de992643e7','skin-forehead-standing-rule-20261129',"a small mark on Vishnu's forehead"],
   [19,10,'artifacts/d019/s010/landscape/candidate-v004.png','v004','fed17655080329b455f2797a5443711ca24a43d3271247c79b2c89a5f7166ff3','63ec5ff0632705851f044f19bef91717fce0a480a706a8c69cb6f3de992643e7','skin-forehead-standing-rule-20261129','skin reads orange on the Prachetas, infant Daksha and Narada; a small forehead mark'],
   [20,1,'artifacts/d020/s001/landscape/candidate-v005.png','v005','7d6a2d2d67fdf93a06b18007deabb22056cc3cb32f4b420517eeb7224aeb69ec','52744e444ae4cf1debd0e8f10e85cc0751b12996e382d1445c208b13988bbc41','skin-forehead-standing-rule-20261129','skin reads orange'],
   [21,5,'artifacts/d021/s005/landscape/candidate-v004.png','v004','0d7bb8d415f158995a92f70940084046f40b19d2ac0896c40cc7e661cb66b096','cfde5f611ae1de18d40f765ef8b7792e7580cb9f7f05494abef1ff19f062ad7c','skin-forehead-standing-rule-20261129',"Manu's skin reads orange"],
   [21,12,'artifacts/d021/s012/landscape/candidate-v004.png','v004','a85ef0b380e11655ae1f3df6ddca945214a4b7f998777b92b1e601e21cad1b6b','cfde5f611ae1de18d40f765ef8b7792e7580cb9f7f05494abef1ff19f062ad7c','skin-forehead-standing-rule-20261129',"skin reads orange on Bhattathiri and the naga women; an orange U-shaped mark on the Lord's forehead"],
   [22,2,'artifacts/d022/s002/landscape/candidate-v004.png','v004','7336072249fd3ecf3a5d103d0e9ce1f2c69af4f06507ff9349b99658cca4ee24','c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb','skin-forehead-standing-rule-20261129',"dark dot on the companion's forehead, skin R-B about 144-148"],
   [22,4,'artifacts/d022/s004/landscape/candidate-v005.png','v005','7e12053b6af48da72801856d32bea4190ee4bb4ffb3cce93bffd3e09489fe0de','c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb','skin-forehead-standing-rule-20261129',"small pink forehead fleck on one attendant (the right attendant's far-foot toes overlap at this size; no wrong count was found)"],
   [22,6,'artifacts/d022/s006/landscape/candidate-v002.png','v002','eadb3941e4586cebe18599f2f9b9d1adefcd71daf4a593a553a08127c6bf59b5','c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb','skin-forehead-standing-rule-20261129','Vishnuduta forehead mark and copper-orange Yama messenger skin R-B 147'],
   [22,7,'artifacts/d022/s007/landscape/candidate-v003.png','v003','e2d39a48f2600a2be7ff8b3f1ede14863850e300026d60ea06622b56718c6294','c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb','skin-forehead-standing-rule-20261129','copper-orange devotee skin R-B about 140'],
   [22,9,'artifacts/d022/s009/landscape/candidate-v004.png','v004','e0204318a8f8cd119fa3ac294bc304fd1ea485277a7c5f35ff4618e91bfde768','c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb','skin-forehead-standing-rule-20261129','orange-copper Yama skin R-B 150-154; small forehead fleck on the attendant'],
   [23,1,'artifacts/d023/s001/landscape/candidate-v005.png','v005','493298a014578c7fe340edd7dbf2a8d6a5811a7b3f0ac10b1b4b10ab852d4b1d','c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28','skin-forehead-standing-rule-20261129',"Daksha and Asikni's skin reads copper-orange (Daksha R-B 168); orange U-shaped mark on Vishnu's forehead"],
   [23,2,'artifacts/d023/s002/landscape/candidate-v003.png','v003','ecd1194812d245a0a7365875f545cfd4f8516366f992be83d98eeeb7ce7745d8','c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28','skin-forehead-standing-rule-20261129',"the elder sage's skin reads pale beige (R-B 74)"],
   [23,4,'artifacts/d023/s004/landscape/candidate-v006.png','v006','f4043706240de9b12a0129a8a0c7d80eed7a13aea203c0ac761eaa2bddd1c686','c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28','skin-forehead-standing-rule-20261129',"Chitraketu's skin reads copper-orange (R-B 149)"],
   [23,5,'artifacts/d023/s005/landscape/candidate-v005.png','v005','2b71736dd4d228d0bf75fd6ab7cf79a48a0ba7c7439c1447461a88a2ef2751f6','c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28','skin-forehead-standing-rule-20261129','Chitraketu, Narada and Angirasa skin reads copper-orange (R-B 169-176); white U-shaped forehead marks on Narada and Angirasa'],
   [23,6,'artifacts/d023/s006/landscape/candidate-v006.png','v006','fc1cb693babb26790a31d2308d1c841bf389580f37af804213beb7cb8ddc1969','c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28','skin-forehead-standing-rule-20261129','Chitraketu and Narada skin reads copper-orange (R-B 151-156)'],
   [23,7,'artifacts/d023/s007/landscape/candidate-v008.png','v008','31993ac74af3999194a0fe82988c55a318c3edf0ceca93397a1856b8f2fc1fbb','c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28','skin-forehead-standing-rule-20261129',"Chitraketu's skin reads copper-orange (R-B 173)"],
   [23,8,'artifacts/d023/s008/landscape/candidate-v005.png','v005','84ad47ae61fb14efef3d74e7138a616b300db15acec4131da0f7031be38be507','c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28','skin-forehead-standing-rule-20261129','Chitraketu and apsaras skin reads copper-orange (R-B 153-159)'],
   [23,9,'artifacts/d023/s009/landscape/candidate-v005.png','v005','a0cfdeba87ea4c8a08db79e3f921768f7f14173851f543a3da2e4d17275cb4ad','c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28','skin-forehead-standing-rule-20261129',"Uma's skin reads copper-orange (R-B 159); forehead strokes and fleck on Shiva and a dot on Uma"],
   [23,10,'artifacts/d023/s010/landscape/candidate-v005.png','v005','5029ee738054f1b490371945a1c9334f53083effb2774fb17f5969938c16e0d9','c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28','skin-forehead-standing-rule-20261129',"Indra's skin reads copper-orange (R-B 180); oversized white U-shaped mark on Vritrasura's forehead"],
   [23,11,'artifacts/d023/s011/landscape/candidate-v005.png','v005','f329898b875855a1ca672db5a6bf89eb69324e15ffb0bfd20c32c2f013ab7209','c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28','skin-forehead-standing-rule-20261129','Diti, Indra and Marut skin reads copper-orange (R-B 156-161)'],
   [60,3,'artifacts/d060/s003/landscape/candidate-v005.png','v005','93e3646f8ee8a67211ee334d4a8079a6c2c68dd4f8760fbc9f7abc18a727fc7f','93bdf024cf17260c62a5c0c3e5674c7b237a2d28a883107e47cb889bec13e679','skin-forehead-standing-rule-20261129','gopika skin reads copper-orange (R-B 148-154)'],
   [60,6,'artifacts/d060/s006/landscape/candidate-v004.png','v004','94332bdf3ed2c3aaa6157632f975e4a273dbcc98c8576ebe46dff06c8ede7979','93bdf024cf17260c62a5c0c3e5674c7b237a2d28a883107e47cb889bec13e679','skin-forehead-standing-rule-20261129','a gopika forearm reads copper-orange (R-B 170)'],
   [60,11,'artifacts/d060/s011/landscape/candidate-v003.png','v003','9a2b7de5177f889ebfe418fd1062d87f0a9cb12c7f07d19e97a2acaab255dfe2','93bdf024cf17260c62a5c0c3e5674c7b237a2d28a883107e47cb889bec13e679','content-touchup-standing-rule-20261129','Krishna\'s raised rear foot shows four toes'],
   [83,1,"artifacts/d083/s001/landscape/candidate-v004.png","v004","fe3e43aa610a5967b704190dd13f9155a3d0b8a88df721c15fa71cdee421b99a","2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004","skin-forehead-standing-rule-20261129","Balarāma torso patch at (680,310), 24×24, median RGB (209,122,44), R−B 165 visibly reads orange/copper rather than warm brown"],
   [83,2,"artifacts/d083/s002/landscape/candidate-v004.png","v004","bd7aa0d2149197e4ae28d7f29962ea50a0f24b82e544c533ba6792a9ed2133a9","2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004","skin-forehead-standing-rule-20261129","An orange diagonal forehead streak is visible on adult Krishna at x=337–347, y=153–169, contrary to the bare-forehead contract"],
   [83,3,"artifacts/d083/s003/landscape/candidate-v006.png","v006","7bdb59c1cc93235013f8da521fcc112dc27a4e1131f062d37160612efed6c90b","2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004","skin-forehead-standing-rule-20261129","Pauṇḍraka chest patch at (1242,396), 14×14, median RGB (177,92,33), R−B 144 reads orange/copper; the narrow orange forehead streak at x=648–660,y=140–157 remains visible and is separately captain-accepted"],
   [83,4,"artifacts/d083/s004/landscape/candidate-v004.png","v004","c731e29a04cc2ecedb31b9965e90f7002cbc33eadf705359f7ad7df675034c85","2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004","content-touchup-standing-rule-20261129","The required chakra-to-shield/crown action is absent: the bright chakra remains isolated in midair far left of Pauṇḍraka’s crown/shield; Pauṇḍraka arm patch at (1320,330), 24×24, median RGB (195,111,47), R−B 148 reads orange/copper; A pale streak crosses Krishna’s forehead at x=340–348,y=220–235, contrary to the bare-forehead contract"],
   [83,9,"artifacts/d083/s009/landscape/candidate-v004.png","v004","43295c4aa2bea812fbefb53707a9e65bf01f8b3d02e19f14bcba1c56dbd7480a","2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004","skin-forehead-standing-rule-20261129","Dvividha’s raised palm patch (1168,211), 20×20, median RGB (193.5,100.5,46), R−B 147.5, and far palm patch (1510,462), 20×20, median RGB (196,106,48), R−B 148, visibly read copper-orange against the matte-brown contract"],
   [83,10,"artifacts/d083/s010/landscape/candidate-v007.png","v007","d7c1abb1810526bdc8c8a140345f626a3408b3268e7e29d52831d2fd19d0ea1c","2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004","content-touchup-standing-rule-20261129","The plan-required far river bank is absent where the river reaches the right frame edge; the city wall has open jagged fractures around x=780–1000,y=350–520 instead of the planned intact wall; Balarāma patches at (565,465), 20×20, median RGB (206,114,45), R−B 161 and (710,445), 18×18, (198,109,41), R−B 157, plus Sāmba chest patch (365,360), 16×16, (203,118,39.5), R−B 163.5, read orange/copper"]
  ];
  for(const [chapter,sloka,file,version,sha256,plan_sha256,decision_id,flaw] of newlyAcceptedResiduals){
   const fixture={daskam_id:chapter,plan_sha256,rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exactResidual=await validateSelections(root,[fixture]);
   const exactImage=exactResidual.images[0];
   assert.equal(reviewFor(exactResidual,exactImage).status,'historical');
   assert.equal(reviewFor(exactResidual,exactImage).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatchResidual=structuredClone(fixture);mismatchResidual.rows[0].matte.sha256=`${sha256[0]==='a'?'b':'a'}${sha256.slice(1)}`;
   await assert.rejects(validateSelections(root,[mismatchResidual]),new RegExp(`Missing or stale visual inspection: ${chapter}\\/${sloka}\\/matte\\/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}
const projectRoot=fileURLToPath(new URL('../..',import.meta.url));
const selectionBatches=await loadSelections(projectRoot);
const selected84=selectionBatches.find(batch=>batch.daskam_id===84);
const s009ResidualLabel='Historical review material — not cleared for final publication. Captain-accepted residual per decision skin-forehead-standing-rule-20261129: A pale vertical forehead stroke remains on Krishna in the producer’s focused crop.';
for(const n of [6,9]){
 const stanza=selected84.rows.find(row=>row.n===n);
 const batch={...selected84,rows:[stanza]};
 const candidate=selectedImages([batch])[0];
 const comparison=await validateSelections(projectRoot,[batch]);
 const review=reviewFor(comparison,candidate);
 assert.equal(review.status,'historical');
 if(n===9){
  assert.equal(review.label,s009ResidualLabel);
 }else{
  const blocked=/Visual clearance blocked: 84\/6\/matte\/v005:.*forehead mark/;
  await assert.rejects(validateSelections(projectRoot,[batch],{final:true}),blocked);
  await assert.rejects(validateApprovalCandidate(projectRoot,candidate),blocked);
 }
}
// Test source import with the generated data replaced so Node requires no JSON import attribute.
await validateBundle(projectRoot, fileURLToPath(new URL('../../artifacts/review-site',import.meta.url)));
const data=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/data.json',import.meta.url)));
const source=(await fs.readFile(new URL('../worker.mjs',import.meta.url),'utf8')).replace("import data from '../artifacts/review-site/data.json';",`const data=${JSON.stringify(data)};`).replace("from './views.mjs'",`from '${new URL('../views.mjs',import.meta.url).href}'`);
const {feedback,default:worker,unlockToken}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
for(const c of data.chapters){const html=renderChapter(c);assert.equal((html.match(/class="sloka"/g)||[]).length,c.rows.length);assert.equal((html.match(/<figure[ >]/g)||[]).length,c.rows.reduce((sum,r)=>sum+r.images.filter(i=>!i.excluded).length+(r.fix?.previous?1:0)+2*(r.replies||[]).filter(x=>x.before).length,0));assert.equal((html.match(/<summary>Studio details<\/summary>/g)||[]).length,c.rows.length+(c.reviewNotice?1:0));assert.equal((html.match(/<span class="label">Commentary<\/span>/g)||[]).length,c.rows.length);assert.match(c.revision,/^[a-f0-9]{16}$/);assert.equal((html.match(/data-feedback action/g)||[]).length,c.rows.length);assert.equal((html.match(/class="commentary"/g)||[]).length,c.rows.filter(r=>!r.commentaryPending).length);assert.equal((html.match(/<p class="text-missing">Commentary not yet available<\/p>/g)||[]).length,c.rows.filter(r=>r.commentaryPending).length);assert.ok(!html.includes('<select'));assert.ok(!html.includes('Editorial review pending'));assert.ok(!html.includes('<footer'));assert.ok(!html.includes('name="name"'));assert.ok(html.includes('Traditional matte mural')||html.includes('Landscape candidate'));assert.ok(!html.includes('Detailed painting'));assert.ok(!html.includes('Glossy mural'));assert.ok(!html.includes('<small>'));for(const r of c.rows)assert.ok(html.includes(r.commentary.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')));for(const r of c.rows)for(const i of r.images)if(i.key)await fs.access(new URL('../../artifacts/review-site/'+i.key,import.meta.url));}
assert.equal(data.chapters[1].rows.flatMap(r=>r.images).filter(i=>i.key).length,20);
let written;const env={NARAYANEEYAM_PASSPHRASE:'release-test-passphrase',DECISION_LIMIT:{limit:async()=>({success:true})},DB:{prepare:sql=>({bind:(...args)=>({run:async()=>{written={sql,args}}})})}};
const unlockCookie=`narayaneeyam_unlock=${await unlockToken(env.NARAYANEEYAM_PASSPHRASE,Math.floor(Date.now()/1000)+3600)}`;
const unlocked=url=>new Request(url,{headers:{cookie:unlockCookie}});
// Each submission carries its own dasakam's revision unless a test sets one explicitly.
const good={daskam:2,sloka:1,decision:'redraw',reviewer:'Release reviewer',message:'Check the hand.',website:''};
const req=(body,origin='https://gehariharan.com')=>new Request('https://gehariharan.com/narayaneeyam/api/feedback',{method:'POST',headers:{'content-type':'application/json',origin},body:JSON.stringify('revision' in body?body:{...body,revision:data.chapters.find(c=>c.id===body.daskam)?.revision})});
assert.equal((await feedback(req(good),env)).status,201);assert.equal(written.args[5],'Check the hand.');assert.ok(written.args[8].includes('matte'));assert.equal(written.args[3],'generated');assert.equal(written.args[4],'other');assert.equal(written.args[6],'Release reviewer');assert.equal(written.args[9],'open');assert.equal(written.args[10],'redraw');assert.ok(JSON.parse(written.args[8]).every(i=>i.role!=='reference'&&i.key));assert.ok(written.sql.includes('VALUES (?,?,?,?,?,?,?,?,?,?,?,?)'));assert.equal((await feedback(req({...good,decision:'approve',message:''}),env)).status,201);assert.equal(written.args[5],'');assert.equal(written.args[9],'closed');assert.equal(written.args[10],'approve');assert.equal((await feedback(req({...good,decision:undefined}),env)).status,409);
assert.equal((await feedback(req(good,'https://evil.example'),env)).status,403);
assert.equal((await feedback(req({...good,sloka:99}),env)).status,400);
assert.equal((await feedback(req({...good,revision:'stale'}),env)).status,409);
assert.equal((await feedback(req({...good,revision:data.revision}),env)).status,409);
assert.equal((await feedback(req({...good,revision:data.chapters.find(c=>c.id===28).revision}),env)).status,409);
assert.equal((await feedback(req(good),env)).status,201);assert.equal(written.args[7],data.chapters.find(c=>c.id===2).revision);
assert.equal((await feedback(req({...good,message:'x'.repeat(9000)}),env)).status,413);
assert.equal((await feedback(req({...good,website:'spam'}),env)).status,400);
assert.equal((await feedback(req(good),{...env,DECISION_LIMIT:{limit:async()=>({success:false})}})).status,429);
assert.equal((await worker.fetch(unlocked('https://gehariharan.com/narayaneeyam/api/feedback'),env)).status,405);
assert.equal((await worker.fetch(unlocked('https://gehariharan.com/narayaneeyam/media/not-allowed.webp'),env)).status,404);
for(const path of ['/narayaneeyam/','/narayaneeyam/'+chapterSlug(data.chapters[0].id),'/narayaneeyam/'+Object.keys(data.assets)[0]])assert.equal((await worker.fetch(new Request('https://gehariharan.com'+path),env)).status,401);
const hostile=structuredClone(data.chapters[1]);hostile.rows[0].commentary='<script>alert(1)</script>';hostile.rows[0].sanskrit='<img src=x onerror=alert(1)>';assert.ok(renderChapter(hostile).includes('&lt;script&gt;'));assert.ok(!renderChapter(hostile).includes('<img src=x'));
console.log('Passed: integrated comparison layout, local assets, vetted commentary, generated-only feedback, feedback persistence payload, injection escaping, origin/size/version validation, rate limiting, and closed feedback reads.');

const expectedGenerated=selectedImages(selectionBatches).length;
const expectedRows=selectionBatches.reduce((sum,b)=>sum+b.rows.length,0);
const expectedMedia=expectedGenerated+selectionBatches.reduce((sum,b)=>sum+b.rows.reduce((n,r)=>n+(r.references||(r.reference?[r.reference]:[])).length,0),0);
// These painted dasakams stay painted; a newly added one needs only its selection (review:add-dasakam).
for(const id of [1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,54,56,57,62,63,64,65,66,67,72,83,90,92,93,94,95,96,97,98,99,100])assert.ok(data.chapters.some(c=>c.id===id),`Dasakam ${id} is no longer painted`);
assert.deepEqual(data.chapters.map(c=>c.id),selectionBatches.map(b=>b.daskam_id).sort((a,b)=>a-b));
assert.equal(data.chapters.reduce((sum,c)=>sum+c.rows.length,0),expectedRows);
// Dasakams with content but no selected batch are awaiting-painting cards: reference photos (checked
// derivatives), Commentary and stanza text, a plain "Awaiting painting" slot, and only Text issue.
const awaitingCheck=await validateAwaiting(fileURLToPath(new URL('../..',import.meta.url)),fileURLToPath(new URL('../../artifacts/review-site',import.meta.url)),{batches:selectionBatches});
for(const c of data.awaiting||[]){const html=renderChapter(c);assert.equal((html.match(/class="sloka"/g)||[]).length,c.rows.length);assert.equal((html.match(/<div class="missing">Awaiting painting<\/div>/g)||[]).length,c.rows.length);assert.equal((html.match(/data-decision="text-issue"/g)||[]).length,c.rows.length);assert.ok(!html.includes('data-decision="approve"')&&!html.includes('data-decision="redraw"')&&!html.includes('data-decision="small-edit"'));assert.ok(!html.replace(/<script>[\s\S]*<\/script>/,'').includes('data-signoff'));for(const r of c.rows)for(const i of r.images){assert.equal(i.role,'reference');await fs.access(new URL('../../artifacts/review-site/'+i.key,import.meta.url));}}
console.log(`Passed: ${awaitingCheck.chapters} awaiting-painting dasakams with ${awaitingCheck.images} checked reference-photo derivatives.`);
// A redrawn painting answering a reviewer note also carries the earlier painting the note was about.
const previousPaintings=data.chapters.flatMap(c=>c.rows.filter(r=>r.fix?.previous).map(r=>({chapter:c,row:r})));
// Each pictured reply also carries its own earlier painting, and its fixed one when that was since replaced.
const earlierKeys=new Set([...previousPaintings.map(p=>p.row.fix.previous.key),...data.chapters.flatMap(c=>c.rows.flatMap(r=>(r.replies||[]).filter(x=>x.before).flatMap(x=>[x.before.key,...(x.after.replaced?[x.after.key]:[])])))]);
// Awaiting-painting chapters add their mapped reference-photo derivatives (checked by validateAwaiting above).
const awaitingMedia=new Set((data.awaiting||[]).flatMap(c=>c.rows.flatMap(r=>r.images.map(i=>i.key)))).size;
assert.equal(Object.keys(data.assets).length,expectedMedia+earlierKeys.size+awaitingMedia);
{const provenance=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
 const replyDoc=JSON.parse(await fs.readFile(new URL('../../art/feedback/replies.json',import.meta.url)));
 // Every bundled reply is the replies file's, on its own stanza; a pictured reply shows the exact
 // earlier painting it names and the painting the card shows now, or the pinned one since replaced.
 const bundled=data.chapters.flatMap(c=>c.rows.flatMap(r=>(r.replies||[]).map(reply=>({chapter:c,row:r,reply}))));
 assert.equal(bundled.length,replyDoc.replies.length);
 for(const {chapter,row,reply} of bundled){
  const source=replyDoc.replies.find(x=>x.id===reply.id);
  assert.deepEqual([source.daskam,source.stanza,source.state,source.at,source.reply,source.kind],[chapter.id,row.n,reply.state,reply.at,reply.reply,reply.kind]);
  const matte=row.images.find(i=>i.role==='matte'),replaced=source.kind==='image'&&source.after.version!==matte.version,current=source.kind==='text'?source.shown===matte.version:!replaced;
  const log=await readLog(projectRoot,chapter.id),counted=row.fix?.notes.includes(reply.id)??false;
  if(source.state!=='fixed'||statusOf(log,reply.id)==='confirmed')assert.equal(counted,false);
  else if(current)assert.equal(counted,true);
  else assert.equal(counted,rowFix(log,chapter.id,row.n,selectionBatches.find(b=>b.daskam_id===chapter.id).rows.find(r=>r.n===row.n).matte)?.notes.includes(reply.id)??false);
  if(!source.before){assert.equal(reply.before,undefined);continue;}
  assert.equal(reply.after.replaced??false,replaced);
  if(replaced)assert.ok(provenance.some(p=>p.key===reply.after.key&&p.source===source.after.file&&p.sourceHash===source.after.sha256),`stale replaced painting for reply ${reply.id}`);
  else assert.equal(reply.after.key,matte.key);
  assert.equal(reply.after.version,source.after.version);
  assert.ok(provenance.some(p=>p.key===reply.before.key&&p.source===source.before.file&&p.sourceHash===source.before.sha256),`stale earlier painting for reply ${reply.id}`);
  if(counted&&!replaced)assert.ok(row.fix.previous.version>=reply.before.version);
 }
 for(const {chapter,row} of previousPaintings){
  if((row.replies||[]).some(r=>r.before?.key===row.fix.previous.key&&row.fix.notes.includes(r.id)))continue;
  const log=JSON.parse(await fs.readFile(new URL(`../../art/feedback/${chapterSlug(chapter.id)}.json`,import.meta.url)));
  const notes=log.entries.filter(e=>e.kind==='note'&&row.fix.notes.includes(e.id)&&e.stanza===row.n);
  assert.ok(notes.length&&data.assets[row.fix.previous.key]);
  assert.ok(notes.some(n=>n.images.some(i=>i.role==='matte'&&i.version===row.fix.previous.version&&provenance.some(p=>p.key===row.fix.previous.key&&p.source===i.file&&p.sourceHash===i.sha256))),`stale earlier painting for ${chapterSlug(chapter.id)} S${row.n}`);
 }}
const generatedSelected=data.chapters.flatMap(c=>c.rows.flatMap(r=>r.images)).filter(i=>i.role!=='reference');
assert.equal(generatedSelected.length,expectedGenerated);
// origin/main baseline through D087 has 272 historical selections; D086 adds three captain-accepted residuals; D089 adds six captain-accepted skin/forehead residuals; D088 adds eight captain-accepted residuals; D091 adds three captain-accepted skin/forehead residuals; D090 adds six captain-accepted skin residuals and one captain-accepted plan-binding-gap residual (S011); D092 adds seven captain-accepted skin residuals (S010 passed review C but is disclosed above the ~140 R-B limit); D093 adds three captain-accepted skin/forehead residuals and two captain-accepted plan-binding-gap residuals (S006, S007).
const expectedHistorical=344;
{const owned=data.chapters.flatMap(c=>c.rows.flatMap(r=>r.images.filter(i=>i.inspectionLabel===OWNER).map(i=>({c,r,i}))));assert.equal(owned.length,42);for(const {r,i} of owned){assert.equal(i.role,'matte');assert.match(r.candidateStatus,/owner/i);}}
assert.equal(generatedSelected.filter(i=>i.inspectionStatus==='historical').length,expectedHistorical);
assert.equal(generatedSelected.filter(i=>i.inspectionStatus==='inspected').length,expectedGenerated-expectedHistorical);
const d11=data.chapters.find(c=>c.id===11);
assert.deepEqual(d11.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
assert.ok(d11.rows.every(r=>r.images.filter(i=>i.role==='reference').length===1&&r.images.filter(i=>i.role==='matte').length===1));
assert.ok(d11.rows.every(r=>r.images.find(i=>i.role==='matte').inspectionStatus==='inspected'));
const d13=data.chapters.find(c=>c.id===13);
assert.deepEqual(d13.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
assert.ok(d13.rows.every(r=>r.images.filter(i=>i.role==='reference').length===1&&r.images.filter(i=>i.role==='matte').length===1));
assert.ok(d13.rows.every(r=>r.images.find(i=>i.role==='matte').inspectionStatus==='inspected'));
const d14=data.chapters.find(c=>c.id===14);
assert.deepEqual(d14.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
assert.ok(d14.rows.every(r=>r.images.filter(i=>i.role==='reference').length===1&&r.images.filter(i=>i.role==='matte').length===1));
assert.ok(d14.rows.every(r=>r.images.find(i=>i.role==='matte').inspectionStatus==='inspected'));
const d27=data.chapters.find(c=>c.id===27);
assert.ok(d27);assert.deepEqual(d27.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
assert.ok(d27.reviewNotice.toLowerCase().includes('unapproved'));
const content27=JSON.parse(await fs.readFile(new URL('../../content/daskams/d027.json',import.meta.url)));
const selected27=JSON.parse(await fs.readFile(new URL('../../art/batches/d027-comparison-v004.json',import.meta.url)));
assert.equal(selected27.rows.length,11);assert.equal(selected27.review_status,'needs-review');
for(const row of d27.rows){assert.equal(row.commentary,content27.stanzas.find(s=>s.n===row.n).commentary_en);assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);}
const matte278=d27.rows.find(r=>r.n===8).images.find(i=>i.role==='matte');assert.equal(matte278.version,'v030');assert.equal(matte278.inspectionStatus,'historical');assert.equal(matte278.inspectionLabel,OWNER);const status278=d27.rows.find(r=>r.n===8).candidateStatus;assert.ok(status278.includes('owner-final-nine-approval-20261226'));assert.match(status278,/review outcome is now pass/);for(const [n,v] of [[7,'v011'],[10,'v015']]){const m=d27.rows.find(r=>r.n===n).images.find(i=>i.role==='matte');assert.equal(m.version,v);assert.equal(m.inspectionLabel,OWNER);assert.ok(d27.rows.find(r=>r.n===n).candidateStatus.includes('owner-tortoise-pictures-20261227'));}
assert.equal((await feedback(req({...good,daskam:27,sloka:11}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:27,sloka:12}),env)).status,400);
const d37=data.chapters.find(c=>c.id===37);
assert.ok(d37);assert.deepEqual(d37.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
assert.ok(d37.reviewNotice.toLowerCase().includes('unapproved'));
const content37=JSON.parse(await fs.readFile(new URL('../../content/daskams/d037.json',import.meta.url)));
const selected37=JSON.parse(await fs.readFile(new URL('../../art/batches/d037-comparison-v006.json',import.meta.url)));
const provenance37=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected37.rows.length,10);assert.equal(selected37.review_status,'needs-review');
for(const row of d37.rows){const selected=selected37.rows.find(r=>r.n===row.n);assert.equal(row.commentary,content37.stanzas.find(s=>s.n===row.n).commentary_en);assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');for(const role of ['reference','matte'])assert.equal(provenance37.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);}
assert.equal((await feedback(req({...good,daskam:37,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:37,sloka:11}),env)).status,400);
const d48=data.chapters.find(c=>c.id===48);assert.ok(d48);assert.deepEqual(d48.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content48=JSON.parse(await fs.readFile(new URL('../../content/daskams/d048.json',import.meta.url)));
const selected48=JSON.parse(await fs.readFile(new URL('../../art/batches/d048-comparison-v005.json',import.meta.url)));
const provenance48=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected48.rows.length,10);assert.equal(selected48.review_status,'needs-review');assert.ok(d48.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of d48.rows){
 assert.equal(row.commentarySource,`intake/D048/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content48.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected48.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance48.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').version,selected.matte.version);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:48,sloka:10}),env)).status,201);assert.equal((await feedback(req({...good,daskam:48,sloka:11}),env)).status,400);
console.log('Passed: D048 has ten caption-mapped, exact-hash reference/candidate pairs with inspected, unapproved selections and stanza-bounded feedback.');
const d42=data.chapters.find(c=>c.id===42);
assert.deepEqual(d42.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
assert.ok(d42.rows.every(r=>r.images.filter(i=>i.role==='reference').length===1&&r.images.filter(i=>i.role==='matte').length===1));
assert.ok(d42.rows.every(r=>r.images.find(i=>i.role==='matte').inspectionStatus==='inspected'));
const selected42=JSON.parse(await fs.readFile(new URL('../../art/batches/d042-comparison-v001.json',import.meta.url)));
const provenance42=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
for(const row of d42.rows){const selected=selected42.rows.find(r=>r.n===row.n);assert.equal(row.commentarySource,`intake/D042/photo-captions.txt#${String(row.n).padStart(3,'0')}`);for(const role of ['reference','matte'])assert.equal(provenance42.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);}
assert.equal((await feedback(req({...good,daskam:42,sloka:11}),env)).status,201);
const full80=data.chapters.find(c=>c.id===80);assert.ok(full80);assert.deepEqual(full80.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content80=JSON.parse(await fs.readFile(new URL('../../content/daskams/d080.json',import.meta.url)));
const selected80=JSON.parse(await fs.readFile(new URL('../../art/batches/d080-comparison-v005.json',import.meta.url)));
const map80=JSON.parse(await fs.readFile(new URL('../../content/sources/d080/reference-map.json',import.meta.url)));
assert.equal(selected80.rows.length,11);assert.equal(selected80.review_status,'needs-review');assert.ok(full80.reviewNotice.toLowerCase().includes('unapproved'));assert.match(full80.reviewNotice,/publishing is not art approval/i);
for(const row of full80.rows){
 const stanza=content80.stanzas.find(s=>s.n===row.n);
 assert.equal(stanza.commentary_source,`content/sources/d080/photo-captions.txt#${row.n}`);
 assert.equal(row.commentarySource,stanza.commentary_source);
 assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected80.rows.find(r=>r.n===row.n);assert.ok(selected);
 if(selected.title)assert.equal(row.title,selected.title);
 if(selected.candidate_status)assert.equal(row.candidateStatus,selected.candidate_status);
 const mapped=map80.images.find(i=>i.stanza===row.n&&i.role==='primary');assert.ok(mapped);assert.equal(selected.reference.file,mapped.path);assert.equal(selected.reference.sha256,mapped.sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.match(matte.displayLabel,/^Landscape candidate v\d{3}$/);const acceptedResidual=[1,2,3,5,6,7,8,9,10,11].includes(row.n);assert.equal(matte.inspectionStatus,acceptedResidual?'historical':'inspected');
 if(acceptedResidual){assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));assert.ok(selected.residual_decision_id);}else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
 assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);assert.equal(selected.independent_review.plan_sha256,selected80.plan_sha256);
 assert.equal(selected.independent_review.outcome,[5,7].includes(row.n)?'needs-fix':row.n===9?'pass':selected.independent_review.outcome);
}
const page80=renderChapter(full80,full80.revision,'/narayaneeyam/',true,data.chapters);
assert.ok(page80.includes('Jambavati and the Syamantaka Return'));
assert.ok(page80.includes('Krishna Departs; Shatadhanva Takes the Jewel'));
assert.ok(page80.includes('Selected candidate status: '+escapeHtml(selected80.rows.find(r=>r.n===5).candidate_status)));
assert.ok(page80.includes('Selected candidate status: '+escapeHtml(selected80.rows.find(r=>r.n===7).candidate_status)));
assert.equal((await feedback(req({...good,daskam:80,sloka:11}),env)).status,201);assert.equal((await feedback(req({...good,daskam:80,sloka:12}),env)).status,400);
console.log('Passed: D080 has eleven caption-mapped exact-hash landscape comparisons with individually reviewed, unapproved candidates and stanza-bounded feedback.');
console.log(`Passed: ${data.chapters.length} chapters, ${expectedRows} rows, ${expectedMedia} media, ${expectedGenerated} generated selections (${expectedHistorical} historical, ${expectedGenerated-expectedHistorical} inspected), including Dasakam 17, 18, 21, 22, 23, 26, 30, 45, 46, 47, 49, 51, 53, 54, 55, 56, 57, 58, 60, 61, 62, 65, 69, 70, 94, 97, 100, D041, D042, D048, D022, D024, D064, D068, D071, D072, D073, D074, D075, D076, D077, D078, D079, D080, D081, D083, D084, D085, D086, D088, D089, D090 and D091, and all ten D011, D012, D013, D014, D019, D029, D031, D034, D040, D043, D044 and D067 leads.`);
const pages=[...data.chapters,...(data.awaiting||[])].sort((a,b)=>a.id-b.id);
const indexHtml=renderIndex(data);assert.ok(indexHtml.includes('/narayaneeyam/d003'));assert.ok(indexHtml.includes('/narayaneeyam/d038'));assert.ok(!indexHtml.includes('/d0038'));
assert.match(indexHtml,/<header><a href="\/narayaneeyam\/">Narayaneeyam<\/a><\/header>/);
assert.ok(!indexHtml.match(/<header>[\s\S]*?<\/header>/)[0].includes('Dasakam '),'the header keeps only the home link');
const pagerLinks=html=>[...html.matchAll(/<nav class="pager">([\s\S]*?)<\/nav>/g)][0]?.[1].match(/<a href="([^"]+)">([^<]+)<\/a>/g)||[];
const checkPager=(html,chapter,index,base,live)=>{
 const expected=[{href:`${base}${live?'':'index.html'}`,label:'← All Dasakams'}];
 if(index>0)expected.push({href:`${base}${chapterSlug(pages[index-1].id)}${live?'':'.html'}`,label:`← Dasakam ${pages[index-1].id}`});
 if(index<pages.length-1)expected.push({href:`${base}${chapterSlug(pages[index+1].id)}${live?'':'.html'}`,label:`Dasakam ${pages[index+1].id} →`});
 const actual=pagerLinks(html).map(anchor=>{const [,href,label]=/<a href="([^"]+)">([^<]+)<\/a>/.exec(anchor);return{href,label};});
 assert.deepEqual(actual,expected,`pager for Dasakam ${chapter.id}`);
 assert.ok(!html.match(/<header>[\s\S]*?<\/header>/)[0].includes('Dasakam '),'chapter header keeps only the home link');
};
for(const [index,chapter] of pages.entries())checkPager(renderChapter(chapter,chapter.revision,'./',false,pages),chapter,index,'./',false);
for(const c of pages){
 const response=await worker.fetch(unlocked('https://gehariharan.com/narayaneeyam/'+chapterSlug(c.id)),env);
 assert.equal(response.status,200);const html=await response.text();
 checkPager(html,c,pages.findIndex(page=>page.id===c.id),'/narayaneeyam/',true);
}
assert.equal((await worker.fetch(unlocked('https://gehariharan.com/narayaneeyam/d0038'),env)).status,404);
assert.equal((await feedback(req({...good,daskam:38}),env)).status,201);assert.equal(written.args[1],38);assert.equal(JSON.parse(written.args[8]).length,1);
console.log('Passed: D038 routing, chapter navigation, generated-only D038 feedback.');

assert.equal((await feedback(req({...good,daskam:96,sloka:4}),env)).status,201);assert.equal((await feedback(req({...good,daskam:96,sloka:11}),env)).status,400);

const full96=data.chapters.find(c=>c.id===96);assert.deepEqual(full96.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const provenance=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const borderless96=JSON.parse(await fs.readFile(new URL('../../art/batches/d096-comparison-v003.json',import.meta.url)));
for(const row of full96.rows)for(const role of ['matte']){const selected=borderless96.rows.find(r=>r.n===row.n)[role];assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected.sha256);}
console.log('Passed: all ten D096 slokas use the selected borderless candidate hashes.');

const full3=data.chapters.find(c=>c.id===3);assert.deepEqual(full3.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const selected3=JSON.parse(await fs.readFile(new URL('../../art/batches/d003-traditional-v001.json',import.meta.url)));
for(const row of full3.rows){assert.equal(row.images.length,2);assert.equal(row.commentarySource,`content/sources/d003/photo-captions.txt#${String(row.n).padStart(3,'0')}`);const selected=selected3.rows.find(r=>r.n===row.n);for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);}
assert.equal((await feedback(req({...good,daskam:3,sloka:10}),env)).status,201);
console.log('Passed: D003 contains exactly ten vetted-caption rows and selected reference/matte hashes.');

const full5=data.chapters.find(c=>c.id===5);assert.deepEqual(full5.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
assert.equal(full5.rows.reduce((sum,r)=>sum+r.images.length,0),23);
assert.ok(full5.reviewNotice.includes('unapproved candidates'));
assert.ok(full5.reviewNotice.includes('translation are not yet available'));
for(const row of full5.rows){
 assert.equal(row.commentarySource,`intake/D005/photo-captions.txt#${String(row.n).padStart(3,'0')}`);
 assert.equal(row.images.filter(i=>i.role==='reference').length,1);
 assert.ok(row.images.some(i=>i.role==='matte'));
 if([1,7,10].includes(row.n))assert.equal(row.images.filter(i=>i.role==='alternate').length,1);
 else assert.equal(row.images.filter(i=>i.role==='alternate').length,0);
}
const selected5=JSON.parse(await fs.readFile(new URL('../../art/batches/d005-comparison-v001.json',import.meta.url)));
for(const row of full5.rows){const selected=selected5.rows.find(r=>r.n===row.n);for(const item of [selected.reference,selected.matte,...(selected.alternates||[])])assert.equal(provenance.find(p=>p.source===item.file).sourceHash,item.sha256);}
assert.equal((await feedback(req({...good,daskam:5,sloka:1}),env)).status,201);
assert.equal(JSON.parse(written.args[8]).length,2);
console.log('Passed: D005 has ten rows, thirteen candidate images, pinned source/candidate hashes, clear incomplete-source notice, and candidate-version feedback snapshots.');

const full6=data.chapters.find(c=>c.id===6);assert.deepEqual(full6.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
assert.equal(full6.rows.reduce((sum,r)=>sum+r.images.length,0),23);
assert.ok(full6.reviewNotice.includes('All artwork is unapproved landscape candidate material'));
assert.ok(full6.reviewNotice.includes('English translations are not yet available'));
for(const row of full6.rows){
 assert.equal(row.commentarySource,`intake/D006/photo-captions.txt#${String(row.n).padStart(3,'0')}`);
 assert.equal(row.images.filter(i=>i.role==='reference').length,1);
 assert.ok(row.images.some(i=>i.role==='matte'));
 assert.equal(row.images.filter(i=>i.role==='alternate').length,row.n===1?2:row.n===7?1:0);
}
const selected6=JSON.parse(await fs.readFile(new URL('../../art/batches/d006-comparison-v002.json',import.meta.url)));
for(const row of full6.rows){const selected=selected6.rows.find(r=>r.n===row.n);for(const item of [selected.reference,selected.matte,...(selected.alternates||[])])assert.equal(provenance.find(p=>p.source===item.file).sourceHash,item.sha256);}
assert.equal((await feedback(req({...good,daskam:6,sloka:1}),env)).status,201);
assert.equal(JSON.parse(written.args[8]).length,3);
console.log('Passed: D006 has ten rows, thirteen unapproved landscape candidates, pinned reference/candidate hashes, editorial status notice, and version-specific feedback snapshots.');

const full8=data.chapters.find(c=>c.id===8);assert.deepEqual(full8.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11,12,13]);
assert.ok(full8.reviewNotice.includes('unapproved candidates'));
const content8=JSON.parse(await fs.readFile(new URL('../../content/daskams/d008.json',import.meta.url)));
const selected8=JSON.parse(await fs.readFile(new URL('../../art/batches/d008-comparison-v001.json',import.meta.url)));
for(const row of full8.rows){
 assert.equal(row.commentarySource,`intake/D008/photo-captions.txt#${String(row.n).padStart(3,'0')}`);
 assert.equal(row.commentary,content8.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected8.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.match(selected.matte.file,/^artifacts\/d008\/s\d{3}\/landscape\//);
}
assert.equal((await feedback(req({...good,daskam:8,sloka:13}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:8,sloka:14}),env)).status,400);
console.log('Passed: D008 has thirteen caption-mapped rows, one pinned reference and one unapproved landscape candidate each, and stanza-bounded feedback.');

const full9=data.chapters.find(c=>c.id===9);assert.deepEqual(full9.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content9=JSON.parse(await fs.readFile(new URL('../../content/daskams/d009.json',import.meta.url)));
const selected9=JSON.parse(await fs.readFile(new URL('../../art/batches/d009-comparison-v001.json',import.meta.url)));
for(const row of full9.rows){
 assert.equal(row.commentarySource,`intake/D009/photo-captions.txt#${String(row.n).padStart(3,'0')}`);
 assert.equal(row.commentary,content9.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected9.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.match(selected.matte.file,/^artifacts\/d009\/s\d{3}\/landscape\//);
}
assert.equal((await feedback(req({...good,daskam:9,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:9,sloka:11}),env)).status,400);
console.log('Passed: D009 has ten caption-mapped rows, one pinned reference and one unapproved landscape candidate each, and stanza-bounded feedback.');

const full12=data.chapters.find(c=>c.id===12);assert.deepEqual(full12.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content12=JSON.parse(await fs.readFile(new URL('../../content/daskams/d012.json',import.meta.url)));
const selected12=JSON.parse(await fs.readFile(new URL('../../art/batches/d012-comparison-v001.json',import.meta.url)));
for(const row of full12.rows){
 assert.equal(row.commentarySource,`intake/D012/photo-captions.txt#${String(row.n).padStart(3,'0')}`);
 assert.equal(row.commentary,content12.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected12.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.match(selected.matte.file,/^artifacts\/d012\/s\d{3}\/landscape\/candidate-v\d{3}\.png$/);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:12,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:12,sloka:11}),env)).status,400);
console.log('Passed: D012 consumes ten exact reference/candidate pairs with checksum-bound visual reviews and stanza-bounded feedback.');

const full10=data.chapters.find(c=>c.id===10);assert.deepEqual(full10.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content10=JSON.parse(await fs.readFile(new URL('../../content/daskams/d010.json',import.meta.url)));
const selected10=JSON.parse(await fs.readFile(new URL('../../art/batches/d010-comparison-v001.json',import.meta.url)));
for(const row of full10.rows){
 assert.equal(row.commentarySource,`intake/D010/photo-captions.txt#${String(row.n).padStart(3,'0')}`);
 assert.equal(row.commentary,content10.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected10.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.match(selected.matte.file,/^artifacts\/d010\/s\d{3}\/landscape\//);
}
assert.equal((await feedback(req({...good,daskam:10,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:10,sloka:11}),env)).status,400);
console.log('Passed: D010 has ten caption-mapped rows, one pinned reference and one unapproved landscape candidate each, and stanza-bounded feedback.');

const full13=data.chapters.find(c=>c.id===13);assert.deepEqual(full13.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content13=JSON.parse(await fs.readFile(new URL('../../content/daskams/d013.json',import.meta.url)));
const selected13=JSON.parse(await fs.readFile(new URL('../../art/batches/d013-comparison-v001.json',import.meta.url)));
assert.ok(full13.reviewNotice.includes('unapproved landscape candidates'));
for(const row of full13.rows){
 assert.equal(row.commentarySource,`intake/D013/photo-captions.txt#${String(row.n).padStart(3,'0')}`);
 assert.equal(row.commentary,content13.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected13.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:13,sloka:10}),env)).status,201);
assert.equal(JSON.parse(written.args[8]).length,1);
console.log('Passed: D013 has ten caption-mapped rows, pinned references and selected candidate hashes, current inspection labels, and stanza-bounded feedback.');

const full14=data.chapters.find(c=>c.id===14);assert.ok(full14);assert.deepEqual(full14.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content14=JSON.parse(await fs.readFile(new URL('../../content/daskams/d014.json',import.meta.url)));
const selected14=JSON.parse(await fs.readFile(new URL('../../art/batches/d014-comparison-v001.json',import.meta.url)));
assert.equal(selected14.rows.length,10);assert.equal(selected14.review_status,'needs-review');
for(const row of full14.rows){
 assert.equal(row.commentarySource,`intake/D014/photo-captions.txt#${String(row.n).padStart(3,'0')}`);
 assert.equal(row.commentary,content14.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected14.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.match(selected.matte.file,/^artifacts\/d014\/s\d{3}\/landscape\/candidate-v\d{3}\.png$/);
}
assert.equal((await feedback(req({...good,daskam:14,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:14,sloka:11}),env)).status,400);
console.log('Passed: D014 is integrated as ten caption-mapped rows with pinned references, unapproved landscape candidates and stanza-bounded feedback.');

const full34=data.chapters.find(c=>c.id===34);assert.ok(full34);assert.deepEqual(full34.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content34=JSON.parse(await fs.readFile(new URL('../../content/daskams/d034.json',import.meta.url)));
const selected34=JSON.parse(await fs.readFile(new URL('../../art/batches/d034-comparison-v003.json',import.meta.url)));
assert.equal(selected34.rows.length,10);assert.equal(selected34.review_status,'needs-review');
assert.ok(full34.reviewNotice.includes('Unapproved'));
for(const row of full34.rows){
 assert.equal(row.commentarySource,`intake/D034/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content34.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected34.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.match(selected.matte.file,/^artifacts\/d034\/s\d{3}\/landscape\/candidate-v\d{3}\.png$/);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,[3,4,5,7,9,10].includes(row.n)?'historical':'inspected');
 if([3,5,7,9].includes(row.n))assert.equal(row.images.find(i=>i.role==='matte').inspectionLabel,OWNER);
 if([4,10].includes(row.n))assert.equal(row.images.find(i=>i.role==='matte').inspectionLabel,OWNER);
}
assert.equal((await feedback(req({...good,daskam:34,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:34,sloka:11}),env)).status,400);
console.log('Passed: D034 has ten source-mapped rows, pinned references and inspected but unapproved landscape candidates, and stanza-bounded feedback.');

const full40=data.chapters.find(c=>c.id===40);assert.ok(full40);assert.deepEqual(full40.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content40=JSON.parse(await fs.readFile(new URL('../../content/daskams/d040.json',import.meta.url)));
const selected40=JSON.parse(await fs.readFile(new URL('../../art/batches/d040-comparison-v001.json',import.meta.url)));
assert.equal(selected40.rows.length,10);assert.equal(selected40.review_status,'needs-review');
assert.ok(full40.reviewNotice.includes('unapproved'));
for(const row of full40.rows){
 assert.equal(row.commentarySource,content40.stanzas.find(s=>s.n===row.n).commentary_source);
 assert.equal(row.commentary,content40.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected40.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:40,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:40,sloka:11}),env)).status,400);
console.log('Passed: D040 has ten source-mapped rows, pinned references and inspected but unapproved landscape candidates, and stanza-bounded feedback.');

const full41=data.chapters.find(c=>c.id===41);assert.ok(full41);assert.deepEqual(full41.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content41=JSON.parse(await fs.readFile(new URL('../../content/daskams/d041.json',import.meta.url)));
const selected41=JSON.parse(await fs.readFile(new URL('../../art/batches/d041-comparison-v001.json',import.meta.url)));
const versions41=JSON.parse(await fs.readFile(new URL('../../art/batches/d041-candidate-versions-v001.json',import.meta.url)));
assert.equal(selected41.rows.length,10);assert.equal(selected41.review_status,'needs-review');assert.equal(versions41.versions.length,26);
assert.ok(full41.reviewNotice.includes('unapproved'));
for(const row of full41.rows){
 const stanza=content41.stanzas.find(s=>s.n===row.n);assert.equal(row.commentarySource,stanza.commentary_source);assert.equal(row.commentary,stanza.commentary_en);
 assert.match(row.commentarySource,/photo-captions\.txt#(?:[1-9]|10)$/);assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected41.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').version,selected.matte.version);assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
 assert.match(selected.matte.file,/^artifacts\/d041\/s\d{3}\/landscape\/candidate-v\d{3}\.png$/);
}
assert.equal((await feedback(req({...good,daskam:41,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:41,sloka:11}),env)).status,400);
console.log('Passed: D041 has ten source-mapped rows, candidate-version inventory, pinned references and inspected but unapproved landscape candidates, and stanza-bounded feedback.');

const full43=data.chapters.find(c=>c.id===43);assert.ok(full43);assert.deepEqual(full43.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content43=JSON.parse(await fs.readFile(new URL('../../content/daskams/d043.json',import.meta.url)));
const selected43=JSON.parse(await fs.readFile(new URL('../../art/batches/d043-comparison-v001.json',import.meta.url)));
assert.equal(selected43.rows.length,10);assert.equal(selected43.review_status,'needs-review');
assert.ok(full43.reviewNotice.includes('unapproved'));
for(const row of full43.rows){
 assert.equal(row.commentarySource,content43.stanzas.find(s=>s.n===row.n).commentary_source);
 assert.equal(row.commentary,content43.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected43.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:43,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:43,sloka:11}),env)).status,400);
console.log('Passed: D043 has ten source-mapped rows, pinned references and inspected but unapproved landscape candidates, and stanza-bounded feedback.');

const full44=data.chapters.find(c=>c.id===44);assert.ok(full44);assert.deepEqual(full44.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content44=JSON.parse(await fs.readFile(new URL('../../content/daskams/d044.json',import.meta.url)));
const selected44=JSON.parse(await fs.readFile(new URL('../../art/batches/d044-comparison-v001.json',import.meta.url)));
assert.equal(selected44.rows.length,10);assert.equal(selected44.review_status,'needs-review');
assert.ok(full44.reviewNotice.includes('unapproved'));
for(const row of full44.rows){
 assert.equal(row.commentarySource,`intake/D044/photo-captions.txt#${String(row.n).padStart(3,'0')}`);
 assert.equal(row.commentary,content44.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected44.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.match(selected.matte.file,/^artifacts\/d044\/s\d{3}\/landscape\/candidate-v\d{3}\.png$/);
}
assert.equal((await feedback(req({...good,daskam:44,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:44,sloka:11}),env)).status,400);
console.log('Passed: D044 has ten source-mapped rows, pinned references and unapproved landscape candidates, and stanza-bounded feedback.');

const full28=data.chapters.find(c=>c.id===28);assert.ok(full28);
const content28=JSON.parse(await fs.readFile(new URL('../../content/daskams/d028.json',import.meta.url)));
const selected28=JSON.parse(await fs.readFile(new URL('../../art/batches/d028-comparison-v001.json',import.meta.url)));
assert.deepEqual(full28.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
assert.equal(selected28.review_status,'needs-review');assert.ok(full28.reviewNotice.includes('unapproved'));
for(const row of full28.rows){
 const stanza=content28.stanzas.find(s=>s.n===row.n),selected=selected28.rows.find(s=>s.n===row.n);
 assert.equal(row.commentary,stanza.commentary_en);assert.equal(row.commentarySource,stanza.commentary_source);
 assert.equal(row.images.at(-1).version,selected.matte.version);
 assert.equal(row.images.at(-1).inspectionStatus,'inspected');
 assert.equal((await feedback(req({...good,daskam:28,sloka:row.n,image_versions:[{version:'tampered'}]}),env)).status,201);
 assert.deepEqual(JSON.parse(written.args[8]),[{role:'matte',key:row.images.at(-1).key,version:row.images.at(-1).version}]);
}
assert.equal(full28.rows.find(r=>r.n===2).images.filter(i=>i.role==='reference').length,5);
assert.equal((await feedback(req({...good,daskam:28,sloka:11}),env)).status,400);
assert.equal((await feedback(req({...good,daskam:28,revision:'stale-d028'}),env)).status,409);
console.log('Passed: D028 has ten source-mapped rows, unapproved selected versions, and stanza-bounded feedback bound to the selected candidate.');

const full29=data.chapters.find(c=>c.id===29);assert.ok(full29);assert.deepEqual(full29.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content29=JSON.parse(await fs.readFile(new URL('../../content/daskams/d029.json',import.meta.url)));
const selected29=JSON.parse(await fs.readFile(new URL('../../art/batches/d029-comparison-v003.json',import.meta.url)));
assert.equal(selected29.rows.length,10);assert.equal(selected29.review_status,'needs-review');
assert.ok(full29.reviewNotice.includes('Unapproved D029 candidate comparison'));
for(const row of full29.rows){
 const stanza=content29.stanzas.find(s=>s.n===row.n);assert.ok(stanza);
 assert.equal(row.commentarySource,stanza.commentary_source);
 assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected29.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:29,sloka:10}),env)).status,201);
assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:29,sloka:11}),env)).status,400);
console.log('Passed: D029 has ten caption-mapped rows, checksum-pinned references and selected candidates, inspected but unapproved landscapes, and stanza-bounded feedback.');

const full31=data.chapters.find(c=>c.id===31);assert.ok(full31);assert.deepEqual(full31.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content31=JSON.parse(await fs.readFile(new URL('../../content/daskams/d031.json',import.meta.url)));
const selected31=JSON.parse(await fs.readFile(new URL('../../art/batches/d031-comparison-v001.json',import.meta.url)));
assert.equal(selected31.rows.length,10);assert.equal(selected31.review_status,'needs-review');assert.ok(full31.reviewNotice.includes('unapproved'));
for(const row of full31.rows){
 const stanza=content31.stanzas.find(s=>s.n===row.n);assert.equal(row.commentarySource,stanza.commentary_source);assert.equal(row.commentary,stanza.commentary_en);
 const selected=selected31.rows.find(r=>r.n===row.n);assert.ok(selected);
 const refs=selected.references||[selected.reference];
 assert.equal(row.images.length,refs.length+1);
 assert.deepEqual(row.images.slice(0,refs.length).map(i=>i.role),Array(refs.length).fill('reference'));
 for(let i=0;i<refs.length;i++)assert.equal(provenance.find(p=>p.key===row.images[i].key).sourceHash,refs[i].sha256);
 assert.equal(provenance.find(p=>p.key===row.images.at(-1).key).sourceHash,selected.matte.sha256);
 assert.equal(row.images.at(-1).role,'matte');assert.equal(row.images.at(-1).inspectionStatus,'inspected');
}
assert.equal(full31.rows.find(r=>r.n===9).images.filter(i=>i.role==='reference').length,2);
assert.deepEqual(selected31.rows.map(r=>r.matte.version),['v001','v001','v001','v002','v002','v005','v004','v002','v003','v002']);
assert.equal((await feedback(req({...good,daskam:31,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:31,sloka:11}),env)).status,400);
console.log('Passed: D031 has ten caption-mapped rows, both S009 references, pinned unapproved landscape candidates, and stanza-bounded feedback.');

const full36=data.chapters.find(c=>c.id===36);assert.ok(full36);assert.deepEqual(full36.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const selected36=JSON.parse(await fs.readFile(new URL('../../art/batches/d036-comparison-v002.json',import.meta.url)));
const plan36=JSON.parse(await fs.readFile(new URL('../../art/plans/d036.json',import.meta.url)));
assert.equal(selected36.rows.length,11);assert.equal(selected36.review_status,'needs-review');assert.match(full36.reviewNotice,/unapproved/i);
assert.deepEqual(selected36.rows.map(r=>r.matte.version),['v001','v001','v001','v001','v002','v001','v001','v002','v002','v007','v001']);
assert.match(selected36.visual_review_status,/S010 v002 passes with repeated background ancestor faces/);
for(const row of full36.rows){
 const scene=plan36.stanzas.find(s=>s.n===row.n);const selected=selected36.rows.find(r=>r.n===row.n);assert.ok(scene&&selected);
 const refs=selected.references||[selected.reference];assert.equal(row.images.length,refs.length+1);
 assert.deepEqual(row.images.slice(0,refs.length).map(i=>i.role),Array(refs.length).fill('reference'));
 for(let i=0;i<refs.length;i++)assert.equal(provenance.find(p=>p.key===row.images[i].key).sourceHash,refs[i].sha256);
 const matte=row.images.at(-1);assert.equal(matte.role,'matte');assert.equal(matte.version,selected.matte.version);assert.equal(matte.inspectionStatus,'inspected');
 // The plan still pins S010 v002: the owner's final-nine choice of v007 changed only the batch, since review records bind the plan's bytes.
 if(row.n!==10){assert.equal(scene.orientations.landscape.candidate_path,selected.matte.file);assert.equal(scene.orientations.landscape.candidate_sha256,selected.matte.sha256);}else assert.equal(scene.orientations.landscape.candidate_version,'v002');
 assert.ok(selected.candidate_history.some(c=>c.selected&&c.version===selected.matte.version&&c.sha256===selected.matte.sha256));
 const producerPath=selected.notes.match(/`(art\/reviews\/d036-s\d{3}-landscape-v\d{3}-producer(?:-review)?-v001\.md)`/)?.[1];assert.ok(producerPath);
 const producer=await fs.readFile(new URL('../../'+producerPath,import.meta.url),'utf8');assert.ok(producer.includes(`SHA-256 \`${selected.matte.sha256}\``));if(row.n!==10)assert.ok(producer.includes('Review role: producer'));
}
assert.equal(selected36.rows.reduce((sum,r)=>sum+(r.references||[r.reference]).filter(ref=>ref?.file.startsWith('intake/D036/')).length,0),20);
assert.match(plan36.stanzas.find(s=>s.n===10).orientations.landscape.candidate_status,/repeated background ancestor faces/);
assert.match(selected36.rows.find(r=>r.n===10).candidate_status,/owner-final-nine-approval-20261226/);assert.match(selected36.rows.find(r=>r.n===10).candidate_status,/v009 .*not chosen/);
assert.equal((await feedback(req({...good,daskam:36,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:36,sloka:12}),env)).status,400);
console.log('Passed: D036 has eleven source-mapped, checksum-pinned landscape comparisons, producer reports, preserved candidate versions, explicit unapproved status, and stanza-bounded feedback.');

const full66=data.chapters.find(c=>c.id===66);assert.ok(full66);assert.deepEqual(full66.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content66=JSON.parse(await fs.readFile(new URL('../../content/daskams/d066.json',import.meta.url)));
const selected66=JSON.parse(await fs.readFile(new URL('../../art/batches/d066-comparison-v001.json',import.meta.url)));
assert.equal(selected66.rows.length,10);assert.equal(selected66.review_status,'needs-review');assert.ok(full66.reviewNotice.includes('unapproved'));
assert.deepEqual(selected66.rows.map(r=>r.matte.version),['v001','v004','v001','v001','v001','v004','v001','v001','v001','v004']);
assert.equal(selected66.candidate_history.length,19);
assert.deepEqual(selected66.candidate_history.filter(x=>x.disposition==='excluded-needs-fix').map(x=>`${x.stanza}:${x.version}`),['6:v001','6:v002','10:v001','10:v002']);
assert.equal(selected66.candidate_history.find(x=>x.stanza===6&&x.version==='v003').disposition,'unselected');
for(const row of full66.rows){
 const stanza=content66.stanzas.find(s=>s.n===row.n);assert.equal(row.commentarySource,stanza.commentary_source);assert.equal(row.commentary,stanza.commentary_en);
 const selected=selected66.rows.find(r=>r.n===row.n);assert.ok(selected);assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.equal(matte.inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:66,sloka:6}),env)).status,201);
assert.deepEqual(JSON.parse(written.args[8]),[{role:'matte',key:full66.rows.find(r=>r.n===6).images.find(i=>i.role==='matte').key,version:'v004'}]);
assert.equal((await feedback(req({...good,daskam:66,sloka:11}),env)).status,400);
console.log('Passed: D066 has ten mapped, checksum-pinned and inspected landscape leads, unapproved labels, preserved excluded versions, and stanza-bounded feedback.');

const full67=data.chapters.find(c=>c.id===67);assert.ok(full67);assert.deepEqual(full67.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content67=JSON.parse(await fs.readFile(new URL('../../content/daskams/d067.json',import.meta.url)));
const selected67=JSON.parse(await fs.readFile(new URL('../../art/batches/d067-comparison-v001.json',import.meta.url)));
assert.equal(selected67.rows.length,10);assert.equal(selected67.review_status,'needs-review');assert.ok(full67.reviewNotice.includes('unapproved'));
for(const row of full67.rows){
 const stanza=content67.stanzas.find(s=>s.n===row.n);assert.equal(row.commentarySource,stanza.commentary_source);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected67.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.match(selected.matte.file,/^artifacts\/d067\/s\d{3}\/landscape\/candidate-v\d{3}\.png$/);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:67,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:67,sloka:11}),env)).status,400);
console.log('Passed: D067 has ten source-mapped rows, version-pinned exact-checksum inspected but unapproved landscape candidates, and stanza-bounded feedback.');

const full54=data.chapters.find(c=>c.id===54);assert.ok(full54);assert.deepEqual(full54.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content54=JSON.parse(await fs.readFile(new URL('../../content/daskams/d054.json',import.meta.url)));
const selected54=JSON.parse(await fs.readFile(new URL('../../art/batches/d054-comparison-v017.json',import.meta.url)));
const provenance54=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const versions54=JSON.parse(await fs.readFile(new URL('../../art/batches/d054-candidate-versions-v018.json',import.meta.url)));
assert.equal(selected54.rows.length,10);assert.equal(selected54.review_status,'needs-review');assert.ok(full54.reviewNotice.toLowerCase().includes('unapproved'));
assert.equal(versions54.candidate_versions.filter(candidate=>candidate.selected_for_comparison).length,10);
for(const row of full54.rows){
 assert.equal(row.commentarySource,`intake/D054/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content54.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected54.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance54.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);
 if(selected.captain_exception){
  assert.equal(selected.captain_exception.decision_id,'forehead-marks-call');
  assert.equal(selected.captain_exception.candidate_sha256,selected.matte.sha256);
  assert.equal(matte.inspectionStatus,'historical');
  assert.ok(matte.inspectionLabel.toLowerCase().includes('forehead-marks-call'));
 }else{
  assert.equal(matte.inspectionStatus,'inspected');
  assert.equal(selected.independent_review.outcome,'pass');
  assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);
  assert.match(selected.independent_review.report,/^art\/reviews\/d054-(?:targeted-independent-review-[hij]|independent-review-[ij])-v001\.md$/);
 }
}
assert.equal(selected54.rows[6].matte.version,'v018');
assert.equal(selected54.rows[6].captain_exception.candidate_sha256,'6d9fe65bf87e8404910d1011fcaa10b5ba5887fde6aac37740ac240d85969fad');
assert.equal((await feedback(req({...good,daskam:54,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:54,sloka:11}),env)).status,400);
console.log('Passed: D054 has ten caption-mapped exact-hash comparisons, nine independent exact-checksum passes, one disclosed captain-accepted residual, and stanza-bounded feedback.');

const full50=data.chapters.find(c=>c.id===50);assert.ok(full50);assert.deepEqual(full50.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content50=JSON.parse(await fs.readFile(new URL('../../content/daskams/d050.json',import.meta.url)));
const selected50=JSON.parse(await fs.readFile(new URL('../../art/batches/d050-comparison-v001.json',import.meta.url)));
const provenance50=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected50.rows.length,10);assert.equal(selected50.review_status,'needs-review');assert.ok(full50.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full50.rows){
 const selected=selected50.rows.find(r=>r.n===row.n);assert.ok(selected);
 const stanza=content50.stanzas.find(s=>s.n===row.n);
 assert.equal(row.commentary,stanza.commentary_en);
 if(selected.references.length){assert.equal(row.commentarySource,`intake/D050/photo-captions.txt#${row.n}`);assert.equal(stanza.commentary_source,`intake/D050/photo-captions.txt#${row.n}`);}
 else{assert.equal(row.commentarySource,'');assert.ok(row.commentaryPending);assert.equal(stanza.commentary_en,'');}
 assert.deepEqual(row.images.map(i=>i.role),[...selected.references.map(()=> 'reference'),'matte']);
 const references=row.images.filter(i=>i.role==='reference');assert.equal(references.length,selected.references.length);
 for(const [index,reference] of selected.references.entries())assert.equal(provenance50.find(p=>p.key===references[index].key).sourceHash,reference.sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(provenance50.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);assert.equal(matte.version,selected.matte.version);assert.equal(matte.inspectionStatus,'inspected');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
 assert.equal(selected.independent_review.outcome,'pass');assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);
}
assert.ok(full50.rows[4].commentaryPending&&full50.rows[9].commentaryPending);
assert.equal((await feedback(req({...good,daskam:50,sloka:10}),env)).status,201);assert.equal((await feedback(req({...good,daskam:50,sloka:11}),env)).status,400);
console.log('Passed: D050 has ten unapproved, exact-hash landscape candidates; mapped Facebook captions use unpadded #N sources, and S005/S010 show commentary unavailable.');

const full62=data.chapters.find(c=>c.id===62);assert.ok(full62);assert.deepEqual(full62.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content62=JSON.parse(await fs.readFile(new URL('../../content/daskams/d062.json',import.meta.url)));
const selected62=JSON.parse(await fs.readFile(new URL('../../art/batches/d062-comparison-v001.json',import.meta.url)));
assert.equal(selected62.rows.length,10);assert.equal(selected62.review_status,'needs-review');assert.ok(full62.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full62.rows){
 assert.equal(row.commentarySource,`intake/D062/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content62.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected62.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.ok(full62.rows[5].images.find(i=>i.role==='matte').inspectionLabel.includes('not art approval'));
assert.equal((await feedback(req({...good,daskam:62,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:62,sloka:11}),env)).status,400);

const full89=data.chapters.find(c=>c.id===89);assert.ok(full89);assert.deepEqual(full89.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content89=JSON.parse(await fs.readFile(new URL('../../content/daskams/d089.json',import.meta.url)));
const selected89=JSON.parse(await fs.readFile(new URL('../../art/batches/d089-comparison-v003.json',import.meta.url)));
const provenance89=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const visualReviews89=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url)));
assert.equal(selected89.rows.length,10);assert.equal(selected89.review_status,'needs-review');assert.ok(full89.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full89.reviewNotice.toLowerCase().includes('publishing is not art approval'));
for(const row of full89.rows){
 const source=content89.stanzas.find(s=>s.n===row.n);const selected=selected89.rows.find(r=>r.n===row.n);
 const captionKey=row.n===1?`intake/D089/photo-captions.txt#${row.n}`:`content/sources/d089/facebook-commentary.json#captions.${row.n}`;
 assert.equal(row.commentarySource,captionKey);assert.equal(row.commentarySource,source.commentary_source);assert.equal(row.commentary,source.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const role of ['reference','matte'])assert.equal(provenance89.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.equal(matte.displayLabel,`Landscape candidate ${selected.matte.version}`);
 const independent=visualReviews89.reviews.find(r=>r.chapter===89&&r.sloka===row.n&&r.role==='matte'&&r.file===selected.matte.file&&r.version===selected.matte.version&&r.sha256===selected.matte.sha256);assert.ok(independent,`missing exact independent D089 review S${row.n}`);assert.equal(independent.outcome,selected.independent_review.outcome);
 const residual=[2,3,4,6,7,8].includes(row.n);assert.equal(matte.inspectionStatus,residual?'historical':'inspected');
 if(residual){assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));assert.equal(selected.residual_decision_id,'skin-forehead-standing-rule-20261129');assert.equal(selected.standing_rule_acceptance.file,selected.matte.file);assert.equal(selected.standing_rule_acceptance.sha256,selected.matte.sha256);assert.equal(selected.standing_rule_acceptance.plan_sha256,selected89.plan_sha256);assert.equal(independent.outcome,'needs-fix');}
 else{assert.equal(independent.outcome,'pass');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));}
}
assert.equal((await feedback(req({...good,daskam:89,sloka:10}),env)).status,201);assert.equal((await feedback(req({...good,daskam:89,sloka:11}),env)).status,400);

const full88=data.chapters.find(c=>c.id===88);assert.ok(full88);assert.deepEqual(full88.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11,12]);
const content88=JSON.parse(await fs.readFile(new URL('../../content/daskams/d088.json',import.meta.url)));
const selected88=JSON.parse(await fs.readFile(new URL('../../art/batches/d088-comparison-v003.json',import.meta.url)));
const provenance88=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const visualReviews88=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url)));
assert.equal(selected88.rows.length,12);assert.equal(selected88.review_status,'needs-review');assert.match(full88.reviewNotice,/unapproved/i);assert.match(full88.reviewNotice,/publishing is not art approval/i);
for(const row of full88.rows){
 assert.equal(row.commentarySource,`intake/D088/photo-captions.txt#${row.n}`);
 const stanza=content88.stanzas.find(s=>s.n===row.n);assert.equal(stanza.commentary_source,row.commentarySource);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected88.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte']){
  const image=row.images.find(i=>i.role===role),asset=provenance88.find(p=>p.key===image.key);assert.ok(asset,`missing D088 ${role} provenance S${row.n}`);
  assert.equal(asset.source,selected[role].file);assert.equal(asset.sourceHash,selected[role].sha256);
 }
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.equal(matte.displayLabel,`Landscape candidate ${selected.matte.version}`);
 const independent=visualReviews88.reviews.find(r=>r.chapter===88&&r.sloka===row.n&&r.file===selected.matte.file&&r.sha256===selected.matte.sha256);assert.ok(independent,`missing exact independent D088 review S${row.n}`);
 assert.equal(independent.contracts.find(c=>c.path==='art/plans/d088.json')?.sha256,selected88.plan_sha256);
 if(selected.residual_decision_id){
  assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));
  assert.equal(independent.outcome,'needs-fix');assert.ok(independent.findings.length);assert.equal(selected.standing_rule_acceptance.file,selected.matte.file);assert.equal(selected.standing_rule_acceptance.sha256,selected.matte.sha256);assert.equal(selected.standing_rule_acceptance.plan_sha256,selected88.plan_sha256);
 }else{
  assert.equal(matte.inspectionStatus,'inspected');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));assert.equal(independent.outcome,'pass');assert.deepEqual(independent.findings,[]);
 }
}
assert.equal((await feedback(req({...good,daskam:88,sloka:12}),env)).status,201);assert.equal((await feedback(req({...good,daskam:88,sloka:13}),env)).status,400);
console.log('Passed: D088 has twelve caption-mapped, exact-hash reference/candidate pairs with independent reviews or disclosed accepted residuals, unapproved status, and stanza-bounded feedback.');

const full92=data.chapters.find(c=>c.id===92);assert.ok(full92);assert.deepEqual(full92.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content92=JSON.parse(await fs.readFile(new URL('../../content/daskams/d092.json',import.meta.url)));
const selected92=JSON.parse(await fs.readFile(new URL('../../art/batches/d092-comparison-v003.json',import.meta.url)));
const provenance92=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const visualReviews92=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url)));
assert.equal(selected92.rows.length,10);assert.equal(selected92.review_status,'needs-review');assert.ok(full92.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full92.reviewNotice.toLowerCase().includes('publishing this comparison is not art approval'));
for(const row of full92.rows){
 const stanza=content92.stanzas.find(s=>s.n===row.n);const selected=selected92.rows.find(r=>r.n===row.n);assert.ok(selected);
 assert.equal(row.commentarySource,`content/sources/d092/photo-captions.txt#${row.n}`);assert.equal(row.commentarySource,stanza.commentary_source);
 assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const role of ['reference','matte']){const asset=provenance92.find(p=>p.key===row.images.find(i=>i.role===role).key);assert.ok(asset,`missing D092 ${role} provenance S${row.n}`);assert.equal(asset.source,selected[role].file);assert.equal(asset.sourceHash,selected[role].sha256);}
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.equal(matte.displayLabel,`Landscape candidate ${selected.matte.version}`);
 assert.equal(row.images.find(i=>i.role==='reference').displayLabel,'Original reference');
 const independent=visualReviews92.reviews.find(r=>r.chapter===92&&r.sloka===row.n&&r.role==='matte'&&r.file===selected.matte.file&&r.version===selected.matte.version&&r.sha256===selected.matte.sha256);assert.ok(independent,`missing exact independent D092 review S${row.n}`);
 assert.equal(independent.outcome,selected.independent_review.outcome);assert.equal(independent.contracts.find(c=>c.path==='art/plans/d092.json')?.sha256,selected92.plan_sha256);
 const residual=[1,3,4,6,7,9,10].includes(row.n);assert.equal(matte.inspectionStatus,residual?'historical':'inspected');
 if(residual){assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));assert.equal(selected.residual_decision_id,'skin-forehead-standing-rule-20261129');assert.equal(selected.standing_rule_acceptance.file,selected.matte.file);assert.equal(selected.standing_rule_acceptance.sha256,selected.matte.sha256);assert.equal(selected.standing_rule_acceptance.plan_sha256,selected92.plan_sha256);if(row.n===10){assert.equal(independent.outcome,'pass');assert.deepEqual(independent.findings,[]);}else{assert.equal(independent.outcome,'needs-fix');assert.ok(independent.findings.length);}}
 else{assert.equal(independent.outcome,'pass');assert.deepEqual(independent.findings,[]);assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));}
 assert.equal(row.candidateStatus,selected.candidate_status);
}
assert.equal((await feedback(req({...good,daskam:92,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:92,sloka:11}),env)).status,400);
console.log('Passed: D092 has ten unpadded caption-mapped, exact-hash reference/candidate pairs with independent reviews or disclosed accepted residuals, unapproved status, and stanza-bounded feedback.');

const full93=data.chapters.find(c=>c.id===93);assert.ok(full93);assert.deepEqual(full93.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content93=JSON.parse(await fs.readFile(new URL('../../content/daskams/d093.json',import.meta.url)));
const selected93=JSON.parse(await fs.readFile(new URL('../../art/batches/d093-comparison-v004.json',import.meta.url)));
const provenance93=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const visualReviews93=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url)));
assert.equal(selected93.rows.length,10);assert.equal(selected93.review_status,'needs-review');assert.ok(full93.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full93.reviewNotice.toLowerCase().includes('publishing this comparison is not art approval'));
for(const row of full93.rows){
 const stanza=content93.stanzas.find(s=>s.n===row.n);const selected=selected93.rows.find(r=>r.n===row.n);assert.ok(selected);
 assert.equal(row.commentarySource,`content/sources/d093/photo-captions.txt#${row.n}`);assert.equal(row.commentarySource,stanza.commentary_source);
 assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const role of ['reference','matte']){const asset=provenance93.find(p=>p.key===row.images.find(i=>i.role===role).key);assert.ok(asset,`missing D093 ${role} provenance S${row.n}`);assert.equal(asset.source,selected[role].file);assert.equal(asset.sourceHash,selected[role].sha256);}
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.equal(matte.displayLabel,`Landscape candidate ${selected.matte.version}`);
 assert.equal(row.images.find(i=>i.role==='reference').displayLabel,'Original reference');
 const independent=visualReviews93.reviews.find(r=>r.chapter===93&&r.sloka===row.n&&r.role==='matte'&&r.file===selected.matte.file&&r.version===selected.matte.version&&r.sha256===selected.matte.sha256);assert.ok(independent,`missing exact independent D093 review S${row.n}`);
 assert.equal(independent.outcome,selected.independent_review.outcome);assert.equal(independent.contracts.find(c=>c.path==='art/plans/d093.json')?.sha256,selected93.plan_sha256);
 const skinForehead=[3,9,10].includes(row.n);const residual=skinForehead||[6,7].includes(row.n);assert.equal(matte.inspectionStatus,residual?'historical':'inspected');
 if(residual){assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));assert.equal(selected.residual_decision_id,skinForehead?'skin-forehead-standing-rule-20261129':'plan-binding-gap-d093-s006-s007-20261207');assert.ok(matte.inspectionLabel.includes(selected.residual_decision_id));assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);assert.equal(selected.independent_review.plan_sha256,selected93.plan_sha256);if(skinForehead){assert.equal(independent.outcome,'needs-fix');assert.ok(independent.findings.length);}else{assert.equal(independent.outcome,'pass');assert.deepEqual(independent.findings,[]);}}
 else{assert.equal(independent.outcome,'pass');assert.deepEqual(independent.findings,[]);assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));}
 assert.equal(row.candidateStatus,selected.candidate_status);
}
assert.equal((await feedback(req({...good,daskam:93,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:93,sloka:11}),env)).status,400);
console.log('Passed: D093 has ten unpadded caption-mapped, exact-hash reference/candidate pairs with independent reviews or disclosed accepted residuals, unapproved status, and stanza-bounded feedback.');

const full83=data.chapters.find(c=>c.id===83);assert.ok(full83);assert.deepEqual(full83.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content83=JSON.parse(await fs.readFile(new URL('../../content/daskams/d083.json',import.meta.url)));
const selected83=JSON.parse(await fs.readFile(new URL('../../art/batches/d083-comparison-v003.json',import.meta.url)));
const versions83=JSON.parse(await fs.readFile(new URL('../../art/batches/d083-candidate-versions-v003.json',import.meta.url)));
const referenceMap83=JSON.parse(await fs.readFile(new URL('../../content/sources/d083/reference-map.json',import.meta.url)));
const provenance83=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const visualReviews83=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url)));
assert.equal(selected83.rows.length,10);assert.equal(selected83.review_status,'needs-review');assert.equal(selected83.candidate_versions,'art/batches/d083-candidate-versions-v003.json');assert.equal(versions83.inventory_version,'v003');assert.match(full83.reviewNotice,/unapproved/i);assert.match(full83.reviewNotice,/publishing is not art approval/i);assert.ok(full83.reviewNotice.toLowerCase().includes('s001, s002, s003, s004, s009 and s010'));
assert.deepEqual(full83.rows.filter(row=>row.images.some(i=>i.role==='matte'&&i.inspectionStatus==='historical')).map(row=>row.n),[1,2,3,4,9,10]);
for(const row of full83.rows){
 const stanza=content83.stanzas.find(s=>s.n===row.n);assert.equal(row.commentarySource,`intake/D083/photo-captions.txt#${row.n}`);assert.equal(stanza.commentary_source,row.commentarySource);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);const selected=selected83.rows.find(r=>r.n===row.n);assert.ok(selected);
 const source=referenceMap83.images.find(i=>i.stanza===row.n&&i.role==='primary');assert.equal(selected.reference.sha256,source.sha256);
 for(const role of ['reference','matte'])assert.equal(provenance83.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.equal(matte.displayLabel,`Landscape candidate ${selected.matte.version}`);
 const independent=visualReviews83.reviews.find(r=>r.chapter===83&&r.sloka===row.n&&r.file===selected.matte.file&&r.sha256===selected.matte.sha256);assert.ok(independent,`missing exact independent review S${row.n}`);
 if([1,2,3,4,9,10].includes(row.n)){assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));for(const decision of selected.residual_decision_id.split('; '))assert.ok(matte.inspectionLabel.includes(decision));assert.equal(selected.standing_rule_acceptance.file,selected.matte.file);assert.equal(selected.standing_rule_acceptance.sha256,selected.matte.sha256);assert.equal(selected.standing_rule_acceptance.plan_sha256,selected83.plan_sha256);assert.ok(selected.standing_rule_acceptance.residual);assert.equal(independent.outcome,'needs-fix');assert.ok(independent.findings.length);}
 else{assert.equal(matte.inspectionStatus,'inspected');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));assert.equal(selected.residual_decision_id,null);assert.equal(independent.outcome,'pass');assert.deepEqual(independent.findings,[]);}
}
assert.equal((await feedback(req({...good,daskam:83,sloka:10}),env)).status,201);assert.equal((await feedback(req({...good,daskam:83,sloka:11}),env)).status,400);
console.log('Passed: D083 has ten source-mapped, checksum-pinned landscape comparisons with unpadded caption keys, six disclosed captain-accepted residuals, unapproved status, and stanza-bounded feedback.');

const full84=data.chapters.find(c=>c.id===84);assert.ok(full84);assert.deepEqual(full84.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content84=JSON.parse(await fs.readFile(new URL('../../content/daskams/d084.json',import.meta.url)));
const referenceMap84=JSON.parse(await fs.readFile(new URL('../../content/sources/d084/reference-map.json',import.meta.url)));
const approval84=JSON.parse(await fs.readFile(new URL('../../art/approved/d084.json',import.meta.url),'utf8').catch(error=>{
 if(error.code==='ENOENT')return '{"stanzas":[]}';
 throw error;
}));
const page84=renderChapter(full84);
assert.match(page84,/unapproved landscape candidates/i);
assert.match(page84,/publishing is not art approval/i);
assert.match(page84,/S006 v005 is comparison-only/);
assert.match(page84,/S009 v005 is accepted under skin-forehead-standing-rule-20261129.*retained pale vertical stroke.*Independent review D saw Krishna’s forehead as clear/);
const disputed84=new Map([
 [6,/forearm at x=825–839, y=428–442.*R−B 155.*Independent review D.*did not record that patch/],
 [7,/gold streak beside Krishna’s hairline.*Independent review B.*forehead as bare/],
 [8,/orange\/copper on the lower-left gopika’s face and neck.*Independent review D.*did not record that observation/],
 [9,/pale vertical stroke on Krishna.*Independent review D.*no visible Krishna forehead mark/]
]);
for(const row of full84.rows){
 assert.equal(row.commentarySource,`intake/D084/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content84.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected84.rows.find(r=>r.n===row.n);assert.ok(selected);
 const mapped=referenceMap84.images.find(i=>i.stanza===row.n&&i.role==='primary');assert.ok(mapped);
 const [reference,matte]=row.images;
 const referenceAsset=provenance.find(p=>p.key===reference.key);
 assert.equal(referenceAsset.source,mapped.path);
 assert.equal(referenceAsset.sourceHash,mapped.sha256);
 assert.equal(reference.displayLabel,'Original reference');
 const candidateAsset=provenance.find(p=>p.key===matte.key);
 assert.equal(candidateAsset.source,selected.matte.file);
 assert.equal(candidateAsset.sourceHash,selected.matte.sha256);
 assert.equal(matte.version,selected.matte.version);
 assert.equal(matte.displayLabel,`Landscape candidate ${selected.matte.version}`);
 assert.ok(!approval84.stanzas.some(({n,landscape})=>n===row.n&&
  ['approved','approved-legacy'].includes(landscape?.status)&&
  (landscape.sha256===candidateAsset.sourceHash||landscape.source_candidate===candidateAsset.source)),
 `D084 S${row.n} selected landscape is art-approved`);
 const residual=[3,6,7,8,9,10,11].includes(row.n);
 assert.equal(matte.inspectionStatus,residual?'historical':'inspected');
 if(row.n===9){
  assert.equal(matte.inspectionLabel,s009ResidualLabel);
  assert.match(row.candidateStatus,/The stroke is accepted under skin-forehead-standing-rule-20261129/);
 }else{
  assert.match(matte.inspectionLabel,residual?/not cleared for final publication.*captain-accepted residual per decision skin-forehead-standing-rule-20261129/i:/not art approval/i);
 }
 const dispute=disputed84.get(row.n);
 if(dispute){
  assert.match(row.candidateStatus,dispute);
  assert.ok(page84.includes(escapeHtml(row.candidateStatus)));
 }
}
assert.equal((await feedback(req({...good,daskam:84,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:84,sloka:12}),env)).status,400);
console.log('Passed: D084 has eleven unpadded caption-mapped, exact-hash reference/candidate pairs with provenance-backed references, unapproved status and stanza-bounded feedback.');

const full85=data.chapters.find(c=>c.id===85);assert.ok(full85);assert.deepEqual(full85.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content85=JSON.parse(await fs.readFile(new URL('../../content/daskams/d085.json',import.meta.url)));
const selected85=JSON.parse(await fs.readFile(new URL('../../art/batches/d085-comparison-v005.json',import.meta.url)));
const map85=JSON.parse(await fs.readFile(new URL('../../content/sources/d085/reference-map.json',import.meta.url)));
const provenance85=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected85.rows.length,11);assert.equal(selected85.review_status,'needs-review');assert.ok(full85.reviewNotice.toLowerCase().includes('unapproved'));assert.match(full85.reviewNotice,/publishing is not art approval/i);
assert.deepEqual(selected85.rows.filter(r=>r.residual_decision_id).map(r=>[r.n,r.residual_decision_id]),[[2,'skin-forehead-standing-rule-20261129'],[3,'content-touchup-standing-rule-20261129'],[4,'skin-forehead-standing-rule-20261129'],[6,'skin-forehead-standing-rule-20261129'],[7,'skin-forehead-standing-rule-20261129'],[8,'skin-forehead-standing-rule-20261129'],[11,'skin-forehead-standing-rule-20261129']]);
assert.equal(selected85.rows.find(r=>r.n===3).independent_review.outcome,'needs-fix');assert.match(selected85.rows.find(r=>r.n===3).candidate_status,/repeated right-side moustached attendant faces/i);
for(const row of full85.rows){
 const stanza=content85.stanzas.find(s=>s.n===row.n);assert.ok(stanza);
 assert.equal(stanza.commentary_source,`intake/D085/photo-captions.txt#${row.n}`);assert.equal(row.commentarySource,stanza.commentary_source);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected85.rows.find(r=>r.n===row.n);assert.ok(selected);
 const mapped=map85.images.find(i=>i.stanza===row.n&&i.role==='primary');assert.ok(mapped);assert.equal(selected.reference.file,mapped.path);assert.equal(selected.reference.sha256,mapped.sha256);
 const reference=row.images.find(i=>i.role==='reference');const matte=row.images.find(i=>i.role==='matte');
 assert.equal(reference.displayLabel,'Original reference');assert.equal(matte.displayLabel,`Landscape candidate ${selected.matte.version}`);assert.equal(matte.version,selected.matte.version);
 assert.equal(provenance85.find(p=>p.key===reference.key).sourceHash,selected.reference.sha256);assert.equal(provenance85.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);
 if(selected.residual_decision_id){assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));}
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
 if(selected.independent_review){assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);assert.equal(selected.independent_review.plan_sha256,selected85.plan_sha256);}
}
assert.equal((await feedback(req({...good,daskam:85,sloka:11}),env)).status,201);assert.equal((await feedback(req({...good,daskam:85,sloka:12}),env)).status,400);
console.log('Passed: D085 has eleven caption-mapped exact-hash landscape comparisons with unapproved candidates, explicit residual labels and stanza-bounded feedback.');

const full87=data.chapters.find(c=>c.id===87);assert.ok(full87);assert.deepEqual(full87.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content87=JSON.parse(await fs.readFile(new URL('../../content/daskams/d087.json',import.meta.url)));
const selected87=JSON.parse(await fs.readFile(new URL('../../art/batches/d087-comparison-v001.json',import.meta.url)));
const referenceMap87=JSON.parse(await fs.readFile(new URL('../../content/sources/d087/reference-map.json',import.meta.url)));
const provenance87=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected87.rows.length,10);assert.equal(selected87.review_status,'needs-review');assert.equal(referenceMap87.images.length,10);assert.ok(full87.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full87.reviewNotice.toLowerCase().includes('publishing is not art approval'));
for(const row of full87.rows){
 const stanza=content87.stanzas.find(s=>s.n===row.n),selected=selected87.rows.find(r=>r.n===row.n);assert.ok(stanza&&selected);
 assert.equal(row.commentary,stanza.commentary_en);assert.equal(row.commentarySource,`intake/D087/photo-captions.txt#${row.n}`);assert.equal(stanza.commentary_source,row.commentarySource);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const reference=row.images.find(i=>i.role==='reference'),matte=row.images.find(i=>i.role==='matte');
 const mapped=referenceMap87.images.find(i=>i.stanza===row.n&&i.role==='primary');assert.equal(mapped.path,selected.reference.file);assert.equal(mapped.sha256,selected.reference.sha256);
 for(const role of ['reference','matte'])assert.equal(provenance87.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(reference.displayLabel,'Original reference');assert.equal(matte.version,selected.matte.version);assert.equal(matte.displayLabel,`Landscape candidate ${selected.matte.version}`);
 assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);assert.ok(selected.candidate_status);assert.equal(row.candidateStatus,selected.candidate_status,`D087 S${row.n} candidate disclosure`);
 const acceptedResidual=[1,2,3,4,5,6,8,9,10].includes(row.n);assert.equal(matte.inspectionStatus,acceptedResidual?'historical':'inspected');
 if(acceptedResidual)assert.ok(matte.inspectionLabel.includes('Captain-accepted residual per decision skin-forehead-standing-rule-20261129'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.equal((await feedback(req({...good,daskam:87,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:87,sloka:11}),env)).status,400);
console.log('Passed: D087 has ten unpadded caption-keyed, provenance-backed reference/candidate pairs with exact-checksum reviews, disclosed captain-accepted residuals, unapproved status, and stanza-bounded feedback.');
const full86=data.chapters.find(c=>c.id===86);assert.ok(full86);assert.deepEqual(full86.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content86=JSON.parse(await fs.readFile(new URL('../../content/daskams/d086.json',import.meta.url)));
const selected86=JSON.parse(await fs.readFile(new URL('../../art/batches/d086-comparison-v004.json',import.meta.url)));
const visualReviews86=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url)));
assert.equal(selected86.rows.length,11);assert.equal(selected86.review_status,'needs-review');assert.ok(full86.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full86.rows){
 assert.equal(row.commentarySource,`intake/D086/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content86.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected86.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');
 const independent=visualReviews86.reviews.find(r=>r.chapter===86&&r.sloka===row.n&&r.role==='matte'&&r.file===selected.matte.file&&r.version===selected.matte.version&&r.sha256===selected.matte.sha256);
 assert.ok(independent,`missing exact independent review for D086 stanza ${row.n}`);assert.equal(independent.outcome,'pass');assert.equal(independent.method,'individual-native-resolution');assert.match(independent.reviewer,/independent/i);assert.ok(Number.isFinite(Date.parse(independent.inspected_at)));
 for(const check of ['limbs_hands_feet','attachment_proportions','faces','duplication_fusion','text_artifacts','scene_style_continuity'])assert.equal(independent.checks[check].status,'pass');
 if([2,5,11].includes(row.n)){assert.equal(matte.inspectionStatus,'historical');assert.match(matte.inspectionLabel,/Captain-accepted residual per decision skin-forehead-standing-rule-20261129/i);assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));}
 else{assert.equal(matte.inspectionStatus,'inspected');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));}
}
assert.match(full86.rows[0].candidateStatus,/photo 001.*generic chariot battle/i);assert.match(full86.rows[8].candidateStatus,/photo 009.*Bhishma/i);
assert.equal((await feedback(req({...good,daskam:86,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:86,sloka:12}),env)).status,400);
console.log('Passed: D086 has eleven caption-mapped, exact-hash reference/candidate pairs with unpadded #N commentary keys, disclosed source mismatches and unapproved landscape selections.');

const full78=data.chapters.find(c=>c.id===78);assert.ok(full78);assert.deepEqual(full78.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content78=JSON.parse(await fs.readFile(new URL('../../content/daskams/d078.json',import.meta.url)));
const selected78=JSON.parse(await fs.readFile(new URL('../../art/batches/d078-comparison-v001.json',import.meta.url)));
const referenceMap78=JSON.parse(await fs.readFile(new URL('../../content/sources/d078/reference-map.json',import.meta.url)));
const provenance78=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const approval78=JSON.parse(await fs.readFile(new URL('../../art/approved/d078.json',import.meta.url),'utf8').catch(error=>{
 if(error.code==='ENOENT')return 'null';
 throw error;
}));
assert.match(full78.reviewNotice,/unapproved/i);assert.match(full78.reviewNotice,/publishing does not approve art/i);
assert.match(full78.reviewNotice,/S002 v004 retains its accepted forehead residual/i);
assert.match(full78.reviewNotice,/S003 v006.*permitted matte ochre hairline ornament/i);
assert.deepEqual(full78.rows.filter(row=>row.images.some(i=>i.role==='matte'&&i.inspectionStatus==='historical')).map(row=>row.n),[1,2,3,4,7,9,10]);
const page78=renderChapter(full78);
for(const row of full78.rows){
 assert.equal(row.commentarySource,`intake/D078/photo-captions.txt#${row.n}`);
 const stanza=content78.stanzas.find(s=>s.n===row.n);assert.equal(row.commentary,stanza.commentary_en);assert.equal(stanza.commentary_source,row.commentarySource);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected78.rows.find(r=>r.n===row.n);assert.ok(selected);
 assert.ok(!approval78?.stanzas.some(({n,landscape})=>
  n===row.n&&landscape.sha256===selected.matte.sha256&&['approved','approved-legacy'].includes(landscape.status)
 ),`D078 S${row.n} selected landscape is art-approved`);
 const [reference,matte]=row.images;
 const primary=referenceMap78.images.find(image=>image.stanza===row.n&&image.role==='primary');
 assert.ok(primary,`D078 S${row.n} has no primary reference mapping`);
 const shown=provenance78.find(p=>p.key===reference.key);
 assert.equal(shown?.source,primary.path,`D078 S${row.n} reference path`);
 assert.equal(shown.sourceHash,primary.sha256,`D078 S${row.n} reference SHA-256`);
 assert.equal(provenance78.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);
 const stanzaPage=page78.split(`<section class="sloka" id="s${String(row.n).padStart(3,'0')}">`)[1]?.split('</section>')[0];
 assert.ok(stanzaPage?.includes(`src="/narayaneeyam/${reference.key}"`),`D078 S${row.n} is missing its rendered reference photo`);
 assert.ok(stanzaPage.includes(`src="/narayaneeyam/${matte.key}"`),`D078 S${row.n} is missing its rendered painting`);
 assert.equal(matte.version,selected.matte.version);
 assert.equal(matte.displayLabel,`Landscape candidate ${selected.matte.version}`,`D078 S${row.n} candidate version label`);
 assert.ok(['inspected','historical'].includes(matte.inspectionStatus));assert.ok(matte.inspectionLabel);if(matte.inspectionStatus==='historical')assert.match(matte.inspectionLabel,/captain-accepted residual/i);else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.equal((await feedback(req({...good,daskam:78,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:78,sloka:11}),env)).status,400);

const full82=data.chapters.find(c=>c.id===82);assert.ok(full82);assert.deepEqual(full82.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content82=JSON.parse(await fs.readFile(new URL('../../content/daskams/d082.json',import.meta.url)));
const selected82=JSON.parse(await fs.readFile(new URL('../../art/batches/d082-comparison-v001.json',import.meta.url)));
const referenceMap82=JSON.parse(await fs.readFile(new URL('../../content/sources/d082/reference-map.json',import.meta.url)));
const provenance82=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected82.rows.length,10);assert.equal(selected82.review_status,'needs-review');
assert.equal(selected82.plan_sha256,createHash('sha256').update(await fs.readFile(new URL('../../art/plans/d082.json',import.meta.url))).digest('hex'));
assert.ok(full82.reviewNotice.toLowerCase().includes('unapproved'));
assert.ok(full82.reviewNotice.toLowerCase().includes('publishing does not approve art'));
assert.match(full82.reviewNotice,/S005 v006 passes the independent tie-break/i);
const residual82=new Set([1,2,3,4,5,6,7,10]);
for(const row of full82.rows){
 const stanza=content82.stanzas.find(s=>s.n===row.n);assert.ok(stanza);
 assert.equal(row.commentarySource,`intake/D082/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,stanza.commentary_en);assert.equal(stanza.commentary_source,row.commentarySource);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected82.rows.find(r=>r.n===row.n);assert.ok(selected);
 const mapped=referenceMap82.images.find(i=>i.stanza===row.n&&i.role==='primary');assert.ok(mapped);
 const [reference,matte]=row.images;
 const source=provenance82.find(p=>p.key===reference.key);assert.ok(source);
 assert.equal(source.source,mapped.path);assert.equal(source.sourceHash,mapped.sha256);
 assert.equal(provenance82.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);
 assert.equal(matte.version,selected.matte.version);
 assert.equal(matte.displayLabel,`Landscape candidate ${selected.matte.version}`);
 assert.equal(matte.inspectionStatus,residual82.has(row.n)?'historical':'inspected');
 if(residual82.has(row.n))assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.equal((await feedback(req({...good,daskam:82,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:82,sloka:11}),env)).status,400);
console.log('Passed: D082 has ten unpadded caption-keyed, exact-hash reference/candidate pairs, independent reviews and disclosed accepted residuals, unapproved status, and stanza-bounded feedback.');

const full77=data.chapters.find(c=>c.id===77);assert.ok(full77);assert.deepEqual(full77.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11,12]);
const content77=JSON.parse(await fs.readFile(new URL('../../content/daskams/d077.json',import.meta.url)));
const selected77=JSON.parse(await fs.readFile(new URL('../../art/batches/d077-comparison-v008.json',import.meta.url)));
const map77=JSON.parse(await fs.readFile(new URL('../../content/sources/d077/reference-map.json',import.meta.url)));
assert.ok(full77.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full77.reviewNotice.toLowerCase().includes('publishing is not art approval'));
for(const row of full77.rows){
 assert.equal(row.commentarySource,`intake/D077/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content77.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected77.rows.find(r=>r.n===row.n);assert.ok(selected);
 const mapped=map77.images.find(i=>i.stanza===row.n&&i.role==='primary');assert.ok(mapped);
 const reference=provenance.find(p=>p.key===row.images.find(i=>i.role==='reference').key);assert.ok(reference);assert.equal(reference.source,mapped.path);assert.equal(reference.sourceHash,mapped.sha256);
 assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role==='matte').key).sourceHash,selected.matte.sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.equal(matte.displayLabel,`Landscape candidate ${selected.matte.version}`);
 if(row.n!==10){assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));}
 else {assert.equal(matte.inspectionStatus,'inspected');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));}
}
assert.equal((await feedback(req({...good,daskam:77,sloka:12}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:77,sloka:13}),env)).status,400);
console.log('Passed: D077 has twelve unpadded caption-mapped, exact-hash reference/candidate pairs with provenance-backed references, eleven disclosed captain-accepted residuals and one independently passed unapproved landscape, and stanza-bounded feedback.');


const full79=data.chapters.find(c=>c.id===79);assert.ok(full79);assert.deepEqual(full79.rows.map(r=>r.n),Array.from({length:12},(_,i)=>i+1));
const content79=JSON.parse(await fs.readFile(new URL('../../content/daskams/d079.json',import.meta.url)));
const selected79=JSON.parse(await fs.readFile(new URL('../../art/batches/d079-comparison-v001.json',import.meta.url)));
const map79=JSON.parse(await fs.readFile(new URL('../../content/sources/d079/reference-map.json',import.meta.url)));
const residualMeasurements79=new Map([
 [1,['median RGB (239.5,138,46), R−B 193.5']],
 [3,['median RGB (203,111,54), R−B 149']],
 [4,['median RGB (212,107,45), R−B 167']],
 [5,['median RGB (230,119,43), R−B 187']],
 [6,['median RGB (222.5,111,36), R−B 185']],
 [7,['median RGB (212,113,43), R−B 169']],
 [8,['RGB (228,135,52), R−B 176']],
 [9,['median RGB (224,126,61), R−B 163','median RGB (198,115,52), R−B 146']],
 [10,['median RGB (191,99,47), pixelwise median R−B 144']],
 [12,['median RGB (191,99,43), R−B 148']],
]);
const page79=renderChapter(full79);
const notice79=page79.match(/<p class="review-notice">([^<]+)<\/p>/i)?.[1];
assert.equal(selected79.rows.length,12);
assert.deepEqual(selected79.rows.map(row=>row.matte.version),['v005','v002','v005','v005','v005','v005','v004','v004','v005','v003','v003','v004']);
assert.equal(selected79.plan_sha256,createHash('sha256').update(await fs.readFile(new URL('../../art/plans/d079.json',import.meta.url))).digest('hex'));
assert.match(notice79,/unapproved/i);assert.match(notice79,/publishing this comparison is not art approval/i);
assert.match(notice79,/S008 v004 also has a captain-accepted skin residual/);
assert.ok(notice79.includes('RGB (228,135,52), R−B 176'));
for(const row of full79.rows){
 assert.equal(row.commentarySource,`intake/D079/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content79.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.equal(content79.stanzas.find(s=>s.n===row.n).commentary_source,row.commentarySource);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected79.rows.find(r=>r.n===row.n);assert.ok(selected);
 const mapped=map79.images.find(i=>i.stanza===row.n&&i.role==='primary');assert.ok(mapped);
 const reference=provenance.find(p=>p.key===row.images.find(i=>i.role==='reference').key);assert.ok(reference);assert.equal(reference.source,mapped.path);assert.equal(reference.sourceHash,mapped.sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.match(matte.displayLabel,/^Landscape candidate v\d{3}$/);
 assert.equal(provenance.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);
 const measurements=residualMeasurements79.get(row.n);assert.equal(matte.inspectionStatus,measurements?'historical':'inspected');
 const card=page79.match(new RegExp('<section class="sloka" id="s'+String(row.n).padStart(3,'0')+'">[\\s\\S]*?</section>'))?.[0];assert.ok(card,'Missing rendered D079 card for stanza '+row.n);
 const candidate=card.match(/<li>.*?<\/li>/g)?.find(entry=>entry.endsWith('<code>'+matte.key+'</code></li>'));assert.ok(candidate,'Missing rendered D079 candidate details for stanza '+row.n);
 if(measurements){assert.ok(candidate.toLowerCase().includes('captain-accepted residual per decision skin-forehead-standing-rule-20261129'));for(const measurement of measurements)assert.ok(candidate.includes(measurement),'Missing D079 stanza '+row.n+' residual '+measurement);}
}
assert.equal((await feedback(req({...good,daskam:79,sloka:12}),env)).status,201);assert.equal((await feedback(req({...good,daskam:79,sloka:13}),env)).status,400);
console.log('Passed: D079 has twelve caption-mapped, exact-hash reference/candidate pairs with unpadded Facebook caption keys, unapproved selections, and stanza-bounded feedback.');

const full73=data.chapters.find(c=>c.id===73);assert.ok(full73);assert.deepEqual(full73.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content73=JSON.parse(await fs.readFile(new URL('../../content/daskams/d073.json',import.meta.url)));
const selected73=JSON.parse(await fs.readFile(new URL('../../art/batches/d073-comparison-v006.json',import.meta.url)));
const provenance73=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const residualMeasurements73=new Map([
 [4,['RGB (185,109,44), R-B 141']],
 [5,['RGB (210,127,63), R-B 147','RGB (212,127,40), R-B 172']],
 [8,['RGB (184,102,37), R-B 147']],
 [9,['RGB (215,117,52), R-B 163']],
]);
const page73=renderChapter(full73);
const notice73=page73.match(/<p class="review-notice">([^<]+)<\/p>/i)?.[1];
assert.equal(selected73.rows.length,10);
assert.match(notice73,/unapproved/i);assert.match(notice73,/publishing is not art approval/i);
for(const row of full73.rows){
 assert.equal(row.commentarySource,`intake/D073/photo-captions.txt#${row.n}`);
 const stanza=content73.stanzas.find(s=>s.n===row.n);assert.equal(row.commentary,stanza.commentary_en);assert.equal(stanza.commentary_source,row.commentarySource);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected73.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance73.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.match(matte.displayLabel,/^Landscape candidate v\d{3}$/);
 const measurements=residualMeasurements73.get(row.n);
 assert.equal(matte.inspectionStatus,measurements?'historical':'inspected');
 const card=page73.match(new RegExp('<section class="sloka" id="s'+String(row.n).padStart(3,'0')+'">[\\s\\S]*?</section>'))?.[0];
 assert.ok(card,'Missing rendered D073 card for stanza '+row.n);
 const candidate=card.match(/<li>.*?<\/li>/g)?.find(entry=>entry.endsWith('<code>'+matte.key+'</code></li>'));
 assert.ok(candidate,'Missing rendered D073 candidate details for stanza '+row.n);
 if(measurements){
  assert.match(candidate,/captain-accepted residual per decision skin-forehead-standing-rule-20261129/i);
  for(const measurement of measurements)assert.ok(candidate.includes(measurement),'Missing D073 stanza '+row.n+' measurement '+measurement);
 }else assert.match(candidate,/visually inspected candidate .*not art approval/i);
}
assert.equal((await feedback(req({...good,daskam:73,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:73,sloka:11}),env)).status,400);
console.log('Passed: D073 has ten caption-mapped, exact-hash reference/candidate pairs with inspected, unapproved selections, disclosed residuals, and stanza-bounded feedback.');
const full74=data.chapters.find(c=>c.id===74);assert.ok(full74);assert.deepEqual(full74.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content74=JSON.parse(await fs.readFile(new URL('../../content/daskams/d074.json',import.meta.url)));
const selected74=JSON.parse(await fs.readFile(new URL('../../art/batches/d074-comparison-v003.json',import.meta.url)));
const provenance74=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected74.rows.length,10);assert.equal(selected74.review_status,'needs-review');assert.ok(full74.reviewNotice.toLowerCase().includes('unapproved'));
assert.ok(full74.reviewNotice.includes('Stanza 10: the reference photo is shown for comparison only; it was not used as a generation input because it does not match the stanza.'));
const residual74=new Set([1,2,3,7,9,10]);
for(const row of full74.rows){
 assert.equal(row.commentarySource,`intake/D074/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content74.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected74.rows.find(r=>r.n===row.n);
 assert.ok(selected);assert.ok(selected.candidate_status);
 for(const role of ['reference','matte'])assert.equal(provenance74.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);
 assert.equal(matte.inspectionStatus,residual74.has(row.n)?'historical':'inspected');
 if(residual74.has(row.n)){assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);assert.equal(selected.independent_review.plan_sha256,selected74.plan_sha256);assert.equal(selected.independent_review.outcome,row.n===2?'pass':'needs-fix');assert.equal(selected.residual_decision_id,'skin-forehead-standing-rule-20261129');}
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
 if(selected.independent_review){assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);assert.equal(selected.independent_review.plan_sha256,selected74.plan_sha256);}
}
assert.deepEqual(selected74.rows.map(row=>row.matte.version),['v007','v005','v006','v004','v006','v004','v006','v003','v008','v007']);
assert.equal((await feedback(req({...good,daskam:74,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:74,sloka:11}),env)).status,400);
console.log('Passed: D074 has ten unpadded caption-keyed exact-hash reference/candidate pairs, disclosed skin and anatomy residuals, unapproved status and stanza-bounded feedback.');

const full75=data.chapters.find(c=>c.id===75);assert.ok(full75);assert.deepEqual(full75.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content75=JSON.parse(await fs.readFile(new URL('../../content/daskams/d075.json',import.meta.url)));
const referenceMap75=JSON.parse(await fs.readFile(new URL('../../content/sources/d075/reference-map.json',import.meta.url)));
const selected75=JSON.parse(await fs.readFile(new URL('../../art/batches/d075-comparison-v001.json',import.meta.url)));
const {reviews:reviews75}=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url)));
const provenance75=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const planPath75='art/plans/d075.json';
assert.equal(selected75.rows.length,10);
assert.equal(selected75.plan_sha256,createHash('sha256').update(await fs.readFile(new URL(`../../${planPath75}`,import.meta.url))).digest('hex'));
const page75=renderChapter(full75,full75.revision,'/narayaneeyam/',true,data.chapters);
assert.match(page75,/unapproved/i);assert.match(page75,/publishing is not art approval/i);
assert.match(page75,/caption #3 says the elephant dies[\s\S]*canonical Sanskrit says the tusk is removed while it is alive/i);assert.match(page75,/four nosloka photos remain unmapped/i);
assert.match(page75,/photo #10 shows an embrace and omits Ugrasena and Uddhava\. The candidate follows the canonical salutation and Mathura hall scene/i);
const residual75=new Map([[1,'skin-forehead-standing-rule-20261129'],[2,'skin-forehead-standing-rule-20261129'],[3,'skin-forehead-standing-rule-20261129'],[4,'content-touchup-standing-rule-20261129'],[5,'skin-forehead-standing-rule-20261129'],[7,'content-touchup-standing-rule-20261129'],[9,'skin-forehead-standing-rule-20261129'],[10,'skin-forehead-standing-rule-20261129']]);
for(const row of full75.rows){
 assert.equal(row.commentarySource,`intake/D075/photo-captions.txt#${row.n}`);
 const stanza=content75.stanzas.find(s=>s.n===row.n);assert.equal(row.commentary,stanza.commentary_en);assert.equal(stanza.commentary_source,row.commentarySource);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected75.rows.find(r=>r.n===row.n);assert.ok(selected);assert.equal(selected.commentarySource,row.commentarySource);
 const [reference,matte]=row.images;
 const primary=referenceMap75.images.find(photo=>photo.stanza===row.n&&photo.role==='primary');
 assert.ok(primary,`D075 S${row.n} is missing its mapped primary reference`);
 const referenceProvenance=provenance75.find(asset=>asset.key===reference.key);
 assert.equal(referenceProvenance?.source,primary.path,`D075 S${row.n} reference source path`);
 assert.equal(referenceProvenance.sourceHash,primary.sha256,`D075 S${row.n} reference source hash`);
 const candidateProvenance=provenance75.find(asset=>asset.key===matte.key);
 assert.equal(candidateProvenance?.source,selected.matte.file,`D075 S${row.n} candidate source path`);
 assert.equal(candidateProvenance.sourceHash,selected.matte.sha256,`D075 S${row.n} candidate source hash`);
 assert.equal(matte.version,selected.matte.version);assert.match(matte.displayLabel,/^Landscape candidate v\d{3}$/);
 const stanzaPage=page75.split(`<section class="sloka" id="s${String(row.n).padStart(3,'0')}">`)[1]?.split('</section>')[0];
 assert.ok(stanzaPage?.includes(escapeHtml(matte.inspectionLabel)),`D075 S${row.n} is missing its rendered inspection disclosure`);
 const review=reviews75.find(review=>review.chapter===75&&review.sloka===row.n&&review.role==='matte'&&review.file===selected.matte.file&&review.version===selected.matte.version&&review.sha256===selected.matte.sha256);
 assert.ok(review,`D075 S${row.n} is missing its exact canonical review`);
 assert.equal(review.outcome,residual75.has(row.n)?'needs-fix':'pass');
 const independent=selected.independent_review;
 assert.ok(independent);
 assert.equal(independent.candidate_sha256,review.sha256);
 assert.equal(independent.outcome,review.outcome);
 assert.equal(independent.reviewer,review.reviewer);
 assert.equal(independent.inspected_at,review.inspected_at);
 assert.equal(independent.plan_sha256,selected75.plan_sha256);
 assert.equal(review.contracts.find(contract=>contract.path===planPath75)?.sha256,independent.plan_sha256);
 const report=review.evidence[0];
 assert.ok(report,`D075 S${row.n} is missing its independent report binding`);
 assert.equal(independent.report,report.path);
 assert.equal(independent.report_sha256,report.sha256);
 const reportBytes=await fs.readFile(new URL(`../../${report.path}`,import.meta.url));
 assert.equal(createHash('sha256').update(reportBytes).digest('hex'),report.sha256);
 if(residual75.has(row.n)){assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));assert.equal(selected.residual_decision_id,residual75.get(row.n));}
 else {assert.equal(matte.inspectionStatus,'inspected');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));}
}
assert.equal((await feedback(req({...good,daskam:75,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:75,sloka:11}),env)).status,400);
console.log('Passed: D075 has ten unpadded caption-keyed exact-hash reference/candidate pairs, unapproved status and stanza-bounded feedback.');

const full71=data.chapters.find(c=>c.id===71);assert.ok(full71);assert.deepEqual(full71.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content71=JSON.parse(await fs.readFile(new URL('../../content/daskams/d071.json',import.meta.url)));
const selected71=JSON.parse(await fs.readFile(new URL('../../art/batches/d071-comparison-v006.json',import.meta.url)));
const provenance71=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected71.rows.length,10);assert.equal(selected71.review_status,'needs-review');assert.ok(full71.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full71.rows){
 assert.equal(row.commentarySource,`intake/D071/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content71.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected71.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance71.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');
 assert.equal(matte.inspectionStatus,[4,6,9].includes(row.n)?'historical':'inspected');
 if([4,6,9].includes(row.n))assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.equal((await feedback(req({...good,daskam:71,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:71,sloka:11}),env)).status,400);
console.log('Passed: D071 has ten unpadded caption-keyed exact-hash reference/candidate pairs, three disclosed captain-accepted residual labels, unapproved status and stanza-bounded feedback.');

const full68=data.chapters.find(c=>c.id===68);assert.ok(full68);assert.deepEqual(full68.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content68=JSON.parse(await fs.readFile(new URL('../../content/daskams/d068.json',import.meta.url)));
const selected68=JSON.parse(await fs.readFile(new URL('../../art/batches/d068-comparison-v001.json',import.meta.url)));
const plan68Bytes=await fs.readFile(new URL('../../art/plans/d068.json',import.meta.url));const plan68=JSON.parse(plan68Bytes);
const sourceMap68=JSON.parse(await fs.readFile(new URL('../../content/sources/d068/reference-map.json',import.meta.url)));
const provenance68=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected68.rows.length,10);assert.equal(selected68.review_status,'needs-review');assert.ok(full68.reviewNotice.toLowerCase().includes('unapproved'));
assert.equal(selected68.plan_sha256,createHash('sha256').update(plan68Bytes).digest('hex'));assert.equal(selected68.candidate_history.length,26);assert.deepEqual(sourceMap68.missing_stanzas,[]);assert.deepEqual(sourceMap68.unmapped,[]);assert.equal(sourceMap68.stanza_corrections[0].stanzas[0],8);
assert.equal(selected68.rows.find(r=>r.n===8).reference.file,'intake/D068/010.jpg');assert.equal(selected68.rows.find(r=>r.n===10).reference.file,'intake/D068/010-2.jpg');
for(const row of full68.rows){
 const captionSource=row.n===8?'content/sources/d068/photo-captions.txt#8':`intake/D068/photo-captions.txt#${row.n}`;
 assert.equal(row.commentarySource,captionSource);
 const stanza=content68.stanzas.find(s=>s.n===row.n);assert.equal(row.commentary,stanza.commentary_en);assert.equal(stanza.commentary_source,captionSource);
 const selected=selected68.rows.find(r=>r.n===row.n);assert.ok(selected);
 assert.equal(selected.caption_source,captionSource);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const expected=[selected.reference,selected.matte];
 for(const [index,item] of expected.entries()){const image=row.images[index];assert.equal(provenance68.find(p=>p.key===image.key).sourceHash,item.sha256);if(image.role==='alternate')assert.equal(image.version,item.version);}
 const matte=row.images.find(i=>i.role==='matte');
 if(row.n===9||row.n===10){assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));}
 else{assert.equal(matte.inspectionStatus,'inspected');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));}
}
assert.equal((await feedback(req({...good,daskam:68,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:68,sloka:11}),env)).status,400);

const full69=data.chapters.find(c=>c.id===69);assert.ok(full69);assert.deepEqual(full69.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content69=JSON.parse(await fs.readFile(new URL('../../content/daskams/d069.json',import.meta.url)));
const selected69=JSON.parse(await fs.readFile(new URL('../../art/batches/d069-comparison-v004.json',import.meta.url)));
const provenance69=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected69.rows.length,11);assert.equal(selected69.review_status,'needs-review');assert.ok(full69.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full69.reviewNotice.toLowerCase().includes('publishing is not art approval'));assert.equal(selected69.artwork_approval,'not-approved');assert.equal(selected69.approval_manifest_updated,false);assert.equal(selected69.portrait_status,'paused');
assert.equal(selected69.plan_sha256,'9c30e63fb34d2ed95235b7a0198399ee4f93e12e88f78538e2cf37b283d26d45');
for(const row of full69.rows){
 assert.equal(row.commentarySource,`intake/D069/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content69.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected69.rows.find(r=>r.n===row.n);assert.ok(selected);assert.ok(selected.candidate_status);
 for(const role of ['reference','matte'])assert.equal(provenance69.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);
 assert.equal(matte.inspectionStatus,[1,4,7,8].includes(row.n)?'historical':'inspected');
 assert.ok(selected.independent_review);assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);assert.equal(selected.independent_review.plan_sha256,selected69.plan_sha256);
 if([1,4,7,8].includes(row.n)){assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));assert.equal(selected.independent_review.outcome,'needs-fix');}
 else {assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));assert.equal(selected.independent_review.outcome,'pass');}
}
assert.equal((await feedback(req({...good,daskam:69,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:69,sloka:12}),env)).status,400);

const full70=data.chapters.find(c=>c.id===70);assert.ok(full70);assert.deepEqual(full70.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content70=JSON.parse(await fs.readFile(new URL('../../content/daskams/d070.json',import.meta.url)));
const selected70=JSON.parse(await fs.readFile(new URL('../../art/batches/d070-comparison-v003.json',import.meta.url)));
const sourceMap70=JSON.parse(await fs.readFile(new URL('../../content/sources/d070/reference-map.json',import.meta.url)));
const provenance70=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected70.rows.length,10);assert.equal(selected70.review_status,'needs-review');assert.ok(full70.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full70.reviewNotice.toLowerCase().includes('publishing does not approve artwork'));
assert.equal(selected70.source_mapping_sha256,createHash('sha256').update(await fs.readFile(new URL('../../content/sources/d070/reference-map.json',import.meta.url))).digest('hex'));
assert.deepEqual(sourceMap70.missing_stanzas,[]);assert.equal(selected70.rows.find(r=>r.n===9).reference.file,'intake/D070/005-2.jpg');
const residual70=new Set([1,2,3,4,5,9]);
for(const row of full70.rows){
 const selected=selected70.rows.find(r=>r.n===row.n);assert.ok(selected);assert.ok(selected.candidate_status);
 const stanza=content70.stanzas.find(s=>s.n===row.n);assert.ok(stanza);
 assert.equal(row.commentary,stanza.commentary_en);
 const captionSource=row.n===9?'content/sources/d070/photo-captions.txt#9':`intake/D070/photo-captions.txt#${row.n}`;
 assert.equal(row.commentarySource,captionSource);
 assert.equal(stanza.commentary_source,captionSource);
 assert.equal(selected.caption_source,captionSource);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const role of ['reference','matte'])assert.equal(provenance70.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);
 assert.equal(matte.inspectionStatus,residual70.has(row.n)?'historical':'inspected');
 if(residual70.has(row.n))assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
 assert.ok(selected.independent_review);assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);assert.equal(selected.independent_review.plan_sha256,selected70.plan_sha256);
 assert.equal(selected.independent_review.outcome,residual70.has(row.n)?'needs-fix':'pass');
 if(residual70.has(row.n))assert.ok(selected.residual_decision_id);
 else assert.equal(selected.residual_decision_id,undefined);
}
assert.equal((await feedback(req({...good,daskam:70,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:70,sloka:11}),env)).status,400);
console.log('Passed: D070 has ten unpadded caption-keyed, provenance-backed landscape pairs, six disclosed captain-accepted historical residuals, unapproved status, and stanza-bounded feedback.');


const full59=data.chapters.find(c=>c.id===59);assert.ok(full59);assert.deepEqual(full59.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content59=JSON.parse(await fs.readFile(new URL('../../content/daskams/d059.json',import.meta.url)));
const selected59=JSON.parse(await fs.readFile(new URL('../../art/batches/d059-comparison-v002.json',import.meta.url)));
const provenance59=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected59.rows.length,10);assert.equal(selected59.review_status,'needs-review');assert.ok(full59.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full59.rows){
 assert.equal(row.commentarySource,`intake/D059/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content59.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected59.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance59.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');
 assert.equal(matte.inspectionStatus,[1,2,5,7,10].includes(row.n)?'historical':'inspected');
 if([1,2,5,7,10].includes(row.n))assert.ok(matte.inspectionLabel.includes('Captain-accepted residual per decision skin-forehead-standing-rule-20261129'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.ok(selected59.review_notice.toLowerCase().includes('publishing is not art approval'));
assert.equal((await feedback(req({...good,daskam:59,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:59,sloka:11}),env)).status,400);
const full25=data.chapters.find(c=>c.id===25);assert.ok(full25);assert.deepEqual(full25.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content25=JSON.parse(await fs.readFile(new URL('../../content/daskams/d025.json',import.meta.url)));
const selected25=JSON.parse(await fs.readFile(new URL('../../art/batches/d025-comparison-v005.json',import.meta.url)));
assert.equal(selected25.rows.length,10);assert.equal(selected25.review_status,'needs-review');assert.ok(full25.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full25.reviewNotice.toLowerCase().includes('not art approval'));
for(const row of full25.rows){
 assert.equal(row.commentarySource,`intake/D025/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content25.stanzas.find(s=>s.n===row.n).commentary_en);
 const selected=selected25.rows.find(r=>r.n===row.n);assert.ok(selected);
 const references=selected.references||[selected.reference];
 assert.deepEqual(row.images.map(i=>i.role),[...references.map(()=> 'reference'),'matte',...(selected.alternates||[]).map(()=> 'alternate')]);
 const referenceRows=row.images.filter(i=>i.role==='reference');assert.equal(referenceRows.length,references.length);
 for(const [index,reference] of references.entries())assert.equal(provenance.find(p=>p.key===referenceRows[index].key).sourceHash,reference.sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(provenance.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);assert.equal(matte.version,selected.matte.version);const residual=[1,2,3,5,6,7,8,9,10].includes(row.n);
 assert.equal(matte.inspectionStatus,residual?'historical':'inspected');
 if(residual&&row.n>=5)assert.equal(matte.inspectionLabel,OWNER);
 else if(residual){assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.includes(selected.standing_rule_acceptance.decision_id));}
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.equal((await feedback(req({...good,daskam:25,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:25,sloka:11}),env)).status,400);
const full26=data.chapters.find(c=>c.id===26);assert.ok(full26);assert.deepEqual(full26.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content26=JSON.parse(await fs.readFile(new URL('../../content/daskams/d026.json',import.meta.url)));
const selected26=JSON.parse(await fs.readFile(new URL('../../art/batches/d026-comparison-v001.json',import.meta.url)));
const provenance26=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected26.rows.length,10);assert.equal(selected26.review_status,'needs-review');assert.ok(full26.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full26.rows){
 assert.equal(row.commentarySource,`intake/D026/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content26.stanzas.find(s=>s.n===row.n).commentary_en);
 const selected=selected26.rows.find(r=>r.n===row.n);
 assert.deepEqual(row.images.map(i=>i.role),[...selected.references.map(()=> 'reference'),'matte']);
 const references=row.images.filter(i=>i.role==='reference');assert.equal(references.length,selected.references.length);
 for(const [index,reference] of selected.references.entries())assert.equal(provenance26.find(p=>p.key===references[index].key).sourceHash,reference.sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(provenance26.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);assert.equal(matte.version,selected.matte.version);const residual=[1,5,9,10].includes(row.n);assert.equal(matte.inspectionStatus,residual?'historical':'inspected');if(residual){assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.includes(selected.standing_rule_acceptance.decision_id));}else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.ok(full26.rows[0].images.filter(i=>i.role==='reference').length===2);assert.ok(full26.rows[1].images.filter(i=>i.role==='reference').length===2);assert.ok(full26.rows[4].images.filter(i=>i.role==='reference').length===2);assert.ok(full26.rows[8].images.filter(i=>i.role==='reference').length===2);
assert.equal((await feedback(req({...good,daskam:26,sloka:10}),env)).status,201);assert.equal((await feedback(req({...good,daskam:26,sloka:11}),env)).status,400);
console.log('Passed: D026 has ten unapproved, exact-hash landscape candidates; mapped Facebook captions use unpadded #N sources and every supplied stanza photo is compared.');
const full19=data.chapters.find(c=>c.id===19);assert.ok(full19);assert.deepEqual(full19.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content19=JSON.parse(await fs.readFile(new URL('../../content/daskams/d019.json',import.meta.url)));
const selected19=JSON.parse(await fs.readFile(new URL('../../art/batches/d019-comparison-v003.json',import.meta.url)));
const provenance19=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected19.rows.length,10);assert.equal(selected19.review_status,'needs-review');assert.ok(full19.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full19.reviewNotice.toLowerCase().includes('does not approve artwork'));
for(const row of full19.rows){
 assert.equal(row.commentarySource,`intake/D019/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content19.stanzas.find(s=>s.n===row.n).commentary_en);
 const selected=selected19.rows.find(r=>r.n===row.n);assert.ok(selected);
 const references=selected.references||[selected.reference];
 assert.equal(new Set(references.map(r=>r.version)).size,references.length);
 assert.deepEqual(row.images.map(i=>i.role),[...references.map(()=> 'reference'),'matte',...(selected.alternates||[]).map(()=> 'alternate')]);
 for(const [index,reference] of references.entries())assert.equal(provenance19.find(p=>p.key===row.images.filter(i=>i.role==='reference')[index].key).sourceHash,reference.sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(provenance19.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);assert.equal(matte.version,selected.matte.version);
 assert.equal(matte.inspectionStatus,[5,7,9,10].includes(row.n)?'historical':'inspected');
 if([5,7,9,10].includes(row.n))assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
 for(const [index,alternate] of (selected.alternates||[]).entries()){
  const image=row.images.filter(i=>i.role==='alternate')[index];assert.equal(provenance19.find(p=>p.key===image.key).sourceHash,alternate.sha256);assert.equal(image.version,alternate.version);
 }
}
assert.deepEqual(selected19.rows[8].alternates,[]);assert.equal(selected19.rows[8].unselected_candidates[0].file,'artifacts/d019/s009/landscape/candidate-v006.png');assert.equal(selected19.rows[8].unselected_candidates[0].sha256,'ecd94747565fcc23a32af6904e97e5c948ec636af691c6ab328222d3159d7404');
assert.equal((await feedback(req({...good,daskam:19,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:19,sloka:11}),env)).status,400);
console.log('Passed: D019 has ten unpadded caption-keyed, provenance-backed landscape comparisons, exact captain-accepted S005/S007/S009/S010 residuals, an unselected S009 v006 alternate, unapproved status, and stanza-bounded feedback.');
const full21=data.chapters.find(c=>c.id===21);assert.ok(full21);assert.deepEqual(full21.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11,12]);
const content21=JSON.parse(await fs.readFile(new URL('../../content/daskams/d021.json',import.meta.url)));
const selected21=JSON.parse(await fs.readFile(new URL('../../art/batches/d021-comparison-v006.json',import.meta.url)));
const provenance21=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected21.rows.length,12);assert.equal(selected21.review_status,'needs-review');assert.ok(full21.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full21.reviewNotice.toLowerCase().includes('not art approval'));
for(const row of full21.rows){
 const selected=selected21.rows.find(r=>r.n===row.n);assert.ok(selected);
 const stanza=content21.stanzas.find(s=>s.n===row.n);
 assert.equal(row.commentary,stanza.commentary_en);
 assert.equal(row.commentarySource,`intake/D021/photo-captions.txt#${row.n}`);assert.equal(stanza.commentary_source,`intake/D021/photo-captions.txt#${row.n}`);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const role of ['reference','matte'])assert.equal(provenance21.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);
 const residual=[5,12].includes(row.n);
 assert.equal(selected.independent_review.outcome,residual?'needs-fix':'pass');
 assert.equal(matte.inspectionStatus,residual?'historical':'inspected');
 assert.ok(matte.inspectionLabel.toLowerCase().includes(residual?'captain-accepted residual':'not art approval'));
 assert.deepEqual(selected.alternates,[]);
}
assert.equal(selected21.rows[9].matte.version,'v006');assert.equal(selected21.rows[9].matte.sha256,'7765981f40066e5b8108af6c5a00fb11f9bd694e2879cc7fcfd6a33f46f17506');
assert.equal((await feedback(req({...good,daskam:21,sloka:12}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:21,sloka:13}),env)).status,400);
console.log('Passed: D021 has twelve exact-hash, caption-mapped unapproved landscape comparisons with provenance-backed references, independent verdicts, disclosed captain-accepted residuals, no displayed alternates and stanza-bounded feedback.');
const full2=data.chapters.find(c=>c.id===2);assert.ok(full2);assert.deepEqual(full2.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content2=JSON.parse(await fs.readFile(new URL('../../content/daskams/d002.json',import.meta.url)));
const selected2=JSON.parse(await fs.readFile(new URL('../../art/batches/d002-comparison-v011.json',import.meta.url)));
const provenance2=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected2.rows.length,10);assert.equal(selected2.review_status,'needs-review');
for(const row of full2.rows){
 const stanza=content2.stanzas.find(s=>s.n===row.n);
 assert.equal(row.commentarySource,stanza.commentary_source);assert.equal(row.commentary,stanza.commentary_en);
 assert.match(row.commentarySource,/COMMENTRY\.txt#(?:[1-9]|10)$/);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected2.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance2.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);
 const residual=[2,3,4,5,6,9,10].includes(row.n);assert.equal(matte.inspectionStatus,residual?'historical':'inspected');
 if(residual)assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.deepEqual(full2.rows.map(r=>r.images.find(i=>i.role==='matte').version),['v009','v009','v009','v008','v009','v012','v011','v010','v010','v012']);
assert.equal((await feedback(req({...good,daskam:2,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:2,sloka:11}),env)).status,400);
console.log('Passed: D002 serves the v011 temple-mural set: ten commentary-mapped, exact-hash reference/candidate pairs with three inspected passes, seven disclosed captain-accepted residuals, unapproved status and stanza-bounded feedback.');
const full15=data.chapters.find(c=>c.id===15);assert.ok(full15);assert.deepEqual(full15.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content15=JSON.parse(await fs.readFile(new URL('../../content/daskams/d015.json',import.meta.url)));
const selected15=JSON.parse(await fs.readFile(new URL('../../art/batches/d015-comparison-v005.json',import.meta.url)));
assert.equal(selected15.rows.length,10);assert.equal(selected15.review_status,'needs-review');assert.ok(full15.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full15.reviewNotice.toLowerCase().includes('publishing is not art approval'));
for(const row of full15.rows){
 assert.equal(row.commentarySource,`intake/D015/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content15.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected15.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');
 assert.equal(matte.version,selected.matte.version);
 assert.equal(matte.inspectionStatus,[1,2,3,4,5,8,9,10].includes(row.n)?'historical':'inspected');
 if([1,2,3,4,5,8,9,10].includes(row.n))assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
}
assert.equal(selected15.rows[0].matte.version,'v010');assert.equal(selected15.rows[0].matte.sha256,'8102bec4089873b15966a8a7eb13292d756fec5ed0a4466ce730d50713fd604d');
assert.ok(full15.rows[0].images.find(i=>i.role==='matte').inspectionLabel.toLowerCase().includes('devahuti'));
assert.equal((await feedback(req({...good,daskam:15,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:15,sloka:11}),env)).status,400);
console.log('Passed: D015 has ten unpadded caption-keyed, provenance-backed landscape pairs, with two independent passes, eight disclosed captain-accepted residuals, unapproved status, and stanza-bounded feedback.');

const full53=data.chapters.find(c=>c.id===53);assert.ok(full53);assert.deepEqual(full53.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content53=JSON.parse(await fs.readFile(new URL('../../content/daskams/d053.json',import.meta.url)));
const selected53=JSON.parse(await fs.readFile(new URL('../../art/batches/d053-comparison-v015.json',import.meta.url)));
assert.equal(selected53.rows.length,10);assert.equal(selected53.review_status,'needs-review');assert.ok(full53.reviewNotice.toLowerCase().includes('unapproved'));
assert.ok(full53.reviewNotice.toLowerCase().includes('not art approval'));
assert.equal(selected53.rows[9].matte.version,'v013');
assert.equal(selected53.rows[9].matte.sha256,'ad79c45f307de44af872cc661a4243bce5cb1e4ef009bd7a84a83cbc8580e90c');
for(const row of full53.rows){
 assert.equal(row.commentarySource,`intake/D053/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content53.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected53.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,[3,10].includes(row.n)?'historical':'inspected');
}
for(const n of [3,10])assert.ok(full53.rows[n-1].images.find(i=>i.role==='matte').inspectionLabel.toLowerCase().includes('historical review material'));
assert.equal((await feedback(req({...good,daskam:53,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:53,sloka:11}),env)).status,400);
console.log('Passed: D053 has ten caption-mapped, exact-hash reference/candidate pairs with independent inspections or disclosed captain-accepted historical selections, unapproved status, and stanza-bounded feedback.');

console.log('Passed: D062 has ten caption-mapped, exact-hash reference/candidate pairs with inspected, unapproved selections and stanza-bounded feedback.');

const full90=data.chapters.find(c=>c.id===90);assert.ok(full90);assert.deepEqual(full90.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content90=JSON.parse(await fs.readFile(new URL('../../content/daskams/d090.json',import.meta.url)));
const selected90=JSON.parse(await fs.readFile(new URL('../../art/batches/d090-comparison-v003.json',import.meta.url)));
const provenance90=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected90.rows.length,11);assert.equal(selected90.review_status,'needs-review');assert.ok(full90.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full90.reviewNotice.toLowerCase().includes('publishing is not art approval'));
for(const row of full90.rows){
 assert.equal(row.commentarySource,`intake/D090/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content90.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected90.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance90.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);
 const residual=[1,2,5,6,7,8,11].includes(row.n);
 assert.equal(matte.inspectionStatus,residual?'historical':'inspected');
 assert.ok(matte.inspectionLabel.toLowerCase().includes(residual?'captain-accepted residual':'not art approval'));
}
assert.equal((await feedback(req({...good,daskam:90,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:90,sloka:12}),env)).status,400);
console.log('Passed: D090 has eleven caption-mapped, exact-hash reference/candidate pairs with disclosed residual labels, unapproved status, and stanza-bounded feedback.');

const full81=data.chapters.find(c=>c.id===81);assert.ok(full81);assert.deepEqual(full81.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content81=JSON.parse(await fs.readFile(new URL('../../content/daskams/d081.json',import.meta.url)));
const selected81=JSON.parse(await fs.readFile(new URL('../../art/batches/d081-comparison-v001.json',import.meta.url)));
const references81=await referenceMap(fileURLToPath(new URL('../../',import.meta.url)),81);
const {reviews:visualReviews81}=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url)));
assert.equal(selected81.review_status,'needs-review');assert.ok(full81.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full81.reviewNotice.toLowerCase().includes('publishing is not art approval'));
assert.equal(full81.rows.find(r=>r.n===9).title,'Krishna returns the earrings to Aditi and takes the Pārijāta tree');
const residual81=new Set([1,2,3,4,9]);
const rendered81=[['/narayaneeyam/',true],['./',false]].map(([base,live])=>({
 base,html:renderChapter(full81,full81.revision,base,live),
}));
for(const row of full81.rows){
 const stanza=content81.stanzas.find(s=>s.n===row.n);assert.ok(stanza);
 assert.equal(row.commentarySource,`content/sources/d081/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,stanza.commentary_en);
 const selected=selected81.rows.find(r=>r.n===row.n);assert.ok(selected);
 const expectedReferences=references81.get(row.n);
 assert.ok(expectedReferences,`Missing canonical references for D081 stanza ${row.n}`);
 assert.deepEqual(row.images.map(i=>i.role),[...expectedReferences.map(()=> 'reference'),'matte']);
 const referenceImages=row.images.filter(i=>i.role==='reference');
 const actualReferences=referenceImages.map(image=>{
  const asset=provenance.find(p=>p.key===image.key);
  assert.ok(asset,`Missing provenance for ${image.key}`);
  return {file:asset.source,sha256:asset.sourceHash};
 });
 assert.deepEqual(actualReferences,expectedReferences,`Reference provenance for D081 stanza ${row.n}`);
 const stanzaId=`s${String(row.n).padStart(3,'0')}`;
 for(const {base,html} of rendered81){
  const section=html.split(`<section class="sloka" id="${stanzaId}">`)[1]?.split('</section>',1)[0];
  assert.ok(section,`Missing rendered D081 stanza ${row.n} on ${base}`);
  const imageSources=Array.from(section.matchAll(/<figure class="reference">\s*<a\b[^>]*>\s*<img\b[^>]*\bsrc="([^"]+)"/g),match=>match[1]);
  assert.deepEqual(imageSources,referenceImages.map(image=>base+image.key),`Visible references for D081 stanza ${row.n} on ${base}`);
 }
 const matte=row.images.at(-1);assert.equal(provenance.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);
 assert.equal(matte.version,selected.matte.version);
 const independent=selected.independent_review;assert.ok(independent);assert.equal(independent.candidate_sha256,selected.matte.sha256);assert.equal(independent.plan_sha256,selected81.plan_sha256);
 const exactReview=visualReviews81.find(r=>r.chapter===81&&r.sloka===row.n);assert.ok(exactReview);assert.equal(exactReview.file,selected.matte.file);assert.equal(exactReview.version,selected.matte.version);assert.equal(exactReview.sha256,selected.matte.sha256);assert.equal(exactReview.outcome,independent.outcome);assert.equal(exactReview.inspected_at,independent.inspected_at);assert.equal(independent.report_sha256,exactReview.evidence[0].sha256);
 if(residual81.has(row.n)){assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));assert.ok(matte.inspectionLabel.includes('skin-forehead-standing-rule-20261129'));assert.equal(independent.outcome,'needs-fix');assert.equal(selected.residual_decision_id,'skin-forehead-standing-rule-20261129');assert.equal(selected.standing_rule_acceptance.file,selected.matte.file);assert.equal(selected.standing_rule_acceptance.sha256,selected.matte.sha256);assert.equal(selected.standing_rule_acceptance.plan_sha256,selected81.plan_sha256);}
 else {assert.equal(matte.inspectionStatus,'inspected');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));assert.equal(independent.outcome,'pass');}
}
assert.deepEqual(full81.rows.map(r=>r.images.filter(i=>i.role==='reference').length),[1,1,2,1,1,1,1,1,1,2]);
assert.deepEqual(full81.rows.map(r=>r.images.find(i=>i.role==='matte').version),['v004','v004','v003','v004','v003','v003','v003','v003','v005','v003']);
assert.equal((await feedback(req({...good,daskam:81,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:81,sloka:11}),env)).status,400);
console.log('Passed: D081 has ten unpadded caption-keyed, provenance-backed landscape comparisons, five exact independent passes and five disclosed captain-accepted historical residuals, including both S003 and S010 reference pairs, unapproved status and stanza-bounded feedback.');

const full61=data.chapters.find(c=>c.id===61);assert.ok(full61);assert.deepEqual(full61.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content61=JSON.parse(await fs.readFile(new URL('../../content/daskams/d061.json',import.meta.url)));
const selected61=JSON.parse(await fs.readFile(new URL('../../art/batches/d061-comparison-v001.json',import.meta.url)));
assert.equal(selected61.rows.length,10);assert.equal(selected61.review_status,'needs-review');assert.ok(full61.reviewNotice.toLowerCase().includes('unapproved'));
const residual61=new Set([1,3,5,6,8]);
for(const row of full61.rows){
 assert.equal(row.commentarySource,`intake/D061/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content61.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected61.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');
 assert.equal(matte.inspectionStatus,residual61.has(row.n)?'historical':'inspected');
 if(residual61.has(row.n))assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
}
assert.equal((await feedback(req({...good,daskam:61,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:61,sloka:11}),env)).status,400);
console.log('Passed: D061 has ten caption-mapped, exact-hash reference/candidate pairs with inspected, unapproved selections and stanza-bounded feedback.');

const full60=data.chapters.find(c=>c.id===60);assert.ok(full60);assert.deepEqual(full60.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content60=JSON.parse(await fs.readFile(new URL('../../content/daskams/d060.json',import.meta.url)));
const selected60=JSON.parse(await fs.readFile(new URL('../../art/batches/d060-comparison-v002.json',import.meta.url)));
const provenance60=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected60.rows.length,11);assert.equal(selected60.review_status,'needs-review');assert.ok(full60.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full60.reviewNotice.toLowerCase().includes('publishing does not approve artwork'));
for(const row of full60.rows){
 assert.equal(row.commentarySource,`intake/D060/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content60.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected60.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance60.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);
 if([3,6,11].includes(row.n)){assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));}
 else assert.equal(matte.inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:60,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:60,sloka:12}),env)).status,400);
console.log('Passed: D060 has eleven unpadded caption-keyed, exact-hash reference/candidate pairs with provenance-backed assets, disclosed skin residuals, unapproved status, and stanza-bounded feedback.');
const full1=data.chapters.find(c=>c.id===1);assert.ok(full1);assert.deepEqual(full1.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content1=JSON.parse(await fs.readFile(new URL('../../content/daskams/d001.json',import.meta.url)));
const selected1=JSON.parse(await fs.readFile(new URL('../../art/batches/d001-comparison-v002.json',import.meta.url)));
const provenance1=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected1.rows.length,10);assert.equal(selected1.review_status,'needs-review');assert.ok(full1.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full1.reviewNotice.toLowerCase().includes('does not approve artwork'));
for(const row of full1.rows){
 const stanza=content1.stanzas.find(s=>s.n===row.n);assert.ok(stanza);
 assert.equal(row.commentarySource,stanza.commentary_source);
 assert.equal(row.commentary,stanza.commentary_en);assert.equal(row.editorialStatus,stanza.review_status);
 const selected=selected1.rows.find(r=>r.n===row.n);assert.ok(selected);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const role of ['reference','matte'])assert.equal(provenance1.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);
 assert.equal(matte.inspectionStatus,'historical');
 if([1,2,5,6].includes(row.n))assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('commissioned audit outcome')&&matte.inspectionLabel.toLowerCase().includes('pass'));
}
assert.deepEqual(selected1.rows.filter(r=>[1,2,5,6].includes(r.n)).map(r=>r.matte.version),['v005','v007','v007','v005']);
assert.equal((await feedback(req({...good,daskam:1,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:1,sloka:11}),env)).status,400);
console.log('Passed: D001 has ten caption-mapped, exact-hash landscape comparisons; S001/S002/S005/S006 carry exact captain-accepted residual labels, and all selections remain unapproved.');

const full23=data.chapters.find(c=>c.id===23);assert.ok(full23);assert.deepEqual(full23.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content23=JSON.parse(await fs.readFile(new URL('../../content/daskams/d023.json',import.meta.url)));
const selected23=JSON.parse(await fs.readFile(new URL('../../art/batches/d023-comparison-v006.json',import.meta.url)));
const provenance23=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected23.rows.length,11);assert.equal(selected23.review_status,'unapproved');assert.ok(full23.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full23.reviewNotice.toLowerCase().includes('publishing is not art approval'));
for(const row of full23.rows){
 assert.equal(row.commentarySource,`intake/D023/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content23.stanzas.find(s=>s.n===row.n).commentary_en);
 const selected=selected23.rows.find(r=>r.n===row.n);assert.ok(selected);
 const references=selected.references||[selected.reference];
 assert.deepEqual(row.images.map(i=>i.role),[...references.map(()=> 'reference'),'matte']);
 for(const [index,reference] of references.entries())assert.equal(provenance23.find(p=>p.key===row.images.filter(i=>i.role==='reference')[index].key).sourceHash,reference.sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(provenance23.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);assert.equal(matte.version,selected.matte.version);
 const residual=[1,2,4,5,6,7,8,9,10,11].includes(row.n);assert.equal(matte.inspectionStatus,residual?'historical':'inspected');
 if(residual)assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.equal((await feedback(req({...good,daskam:23,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:23,sloka:12}),env)).status,400);
console.log('Passed: D023 has eleven unpadded caption-keyed, exact-hash landscape comparisons with provenance-backed references, one inspected pass, ten disclosed captain-accepted residuals, unapproved status, and stanza-bounded feedback.');

const full22=data.chapters.find(c=>c.id===22);assert.ok(full22);assert.deepEqual(full22.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content22=JSON.parse(await fs.readFile(new URL('../../content/daskams/d022.json',import.meta.url)));
const selected22=JSON.parse(await fs.readFile(new URL('../../art/batches/d022-comparison-v005.json',import.meta.url)));
const provenance22=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected22.rows.length,11);assert.equal(selected22.review_status,'needs-review');assert.ok(full22.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full22.reviewNotice.toLowerCase().includes('publishing does not approve artwork'));
for(const row of full22.rows){
 const stanza=content22.stanzas.find(s=>s.n===row.n);const selected=selected22.rows.find(r=>r.n===row.n);assert.ok(selected);
 assert.equal(row.commentarySource,stanza.commentary_source);assert.ok(row.commentarySource.endsWith(`#${row.n}`));assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const role of ['reference','matte'])assert.equal(provenance22.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);
 if([2,4,6,7,9].includes(row.n)){assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));}
 else assert.equal(matte.inspectionStatus,'inspected');
}
for(const n of [6,7,9])assert.equal(selected22.rows.find(r=>r.n===n).reference.label,'No applicable photo reference');
for(const n of [3,8,11])assert.ok(selected22.rows.find(r=>r.n===n).reference.label.toLowerCase().includes('mismatched context photo'));
assert.equal((await feedback(req({...good,daskam:22,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:22,sloka:12}),env)).status,400);
console.log('Passed: D022 has eleven caption-mapped, exact-hash unapproved landscape comparisons, provenance-backed references, disclosed residuals, and stanza-bounded feedback.');

const full24=data.chapters.find(c=>c.id===24);assert.ok(full24);assert.deepEqual(full24.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content24=JSON.parse(await fs.readFile(new URL('../../content/daskams/d024.json',import.meta.url)));
const selected24=JSON.parse(await fs.readFile(new URL('../../art/batches/d024-comparison-v001.json',import.meta.url)));
const provenance24=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const map24=JSON.parse(await fs.readFile(new URL('../../content/sources/d024/reference-map.json',import.meta.url)));
assert.equal(selected24.rows.length,10);assert.equal(selected24.review_status,'needs-review');assert.ok(full24.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full24.reviewNotice.toLowerCase().includes('publishing is not art approval'));
for(const row of full24.rows){
 const selected=selected24.rows.find(r=>r.n===row.n);assert.ok(selected);
 const stanza=content24.stanzas.find(s=>s.n===row.n);
 assert.equal(row.commentarySource,`intake/D024/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,stanza.commentary_en);
 assert.equal(stanza.commentary_source,`intake/D024/photo-captions.txt#${row.n}`);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const reference=row.images.find(i=>i.role==='reference');const matte=row.images.find(i=>i.role==='matte');
 assert.equal(provenance24.find(p=>p.key===reference.key).sourceHash,selected.reference.sha256);
 assert.equal(provenance24.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);
 assert.equal(matte.version,selected.matte.version);
 if([1,2,4,8,9].includes(row.n)){assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));}
 else {assert.equal(matte.inspectionStatus,'inspected');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));}
 const mapped=map24.images.filter(i=>i.stanza===row.n);const primary=mapped.find(i=>i.role==='primary');
 assert.equal(provenance24.find(p=>p.key===reference.key).source,primary.path);
 assert.equal(selected.reference.file,primary.path);
 assert.deepEqual((selected.source_alternates||[]).map(a=>[a.file,a.sha256]),mapped.filter(i=>i.role==='extra').map(i=>[i.path,i.sha256]));
}
assert.equal(full24.rows[3].commentarySource,'intake/D024/photo-captions.txt#4');
assert.equal((await feedback(req({...good,daskam:24,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:24,sloka:11}),env)).status,400);
console.log('Passed: D024 has ten caption-mapped exact-hash reference/candidate pairs with independent inspections, unapproved status, and stanza-bounded feedback.');

const full20=data.chapters.find(c=>c.id===20);assert.ok(full20);assert.deepEqual(full20.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content20=JSON.parse(await fs.readFile(new URL('../../content/daskams/d020.json',import.meta.url)));
const selected20=JSON.parse(await fs.readFile(new URL('../../art/batches/d020-comparison-v006.json',import.meta.url)));
assert.equal(selected20.rows.length,10);assert.equal(selected20.review_status,'needs-review');assert.ok(full20.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full20.reviewNotice.toLowerCase().includes('publishing is not art approval'));
assert.doesNotMatch(full20.reviewNotice,/pending/i);assert.doesNotMatch(full20.description,/await re-review/i);assert.match(full20.reviewNotice,/S004 v006 received a needs-fix verdict in independent review C/);
for(const row of full20.rows){
 assert.equal(row.commentarySource,`intake/D020/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content20.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected20.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').version,selected.matte.version);
 const matte=row.images.find(i=>i.role==='matte');
 assert.equal(matte.inspectionStatus,[1,4].includes(row.n)?'historical':'inspected');
 if([1,4].includes(row.n))assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.equal((await feedback(req({...good,daskam:20,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:20,sloka:11}),env)).status,400);
console.log('Passed: D020 has ten unpadded caption-keyed, exact-hash reference/candidate pairs with reviewed, unapproved selections and stanza-bounded feedback.');



const full16=data.chapters.find(c=>c.id===16);assert.ok(full16);assert.deepEqual(full16.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content16=JSON.parse(await fs.readFile(new URL('../../content/daskams/d016.json',import.meta.url)));
const selected16=JSON.parse(await fs.readFile(new URL('../../art/batches/d016-comparison-v005.json',import.meta.url)));
const provenance16=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected16.rows.length,10);assert.equal(selected16.review_status,'needs-review');assert.ok(full16.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full16.reviewNotice.toLowerCase().includes('publishing is not art approval'));
for(const row of full16.rows){
 assert.equal(row.commentarySource,`intake/D016/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content16.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected16.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance16.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);
 assert.equal(matte.inspectionStatus,[1,8,9,10].includes(row.n)?'historical':'inspected');
 if([1,8,9,10].includes(row.n))assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
}
assert.equal((await feedback(req({...good,daskam:16,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:16,sloka:11}),env)).status,400);
console.log('Passed: D016 has ten unpadded caption-keyed, provenance-backed landscape pairs, six exact independent passes, four disclosed captain-accepted historical residuals, unapproved status, and stanza-bounded feedback.');

const full17=data.chapters.find(c=>c.id===17);assert.ok(full17);assert.deepEqual(full17.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content17=JSON.parse(await fs.readFile(new URL('../../content/daskams/d017.json',import.meta.url)));
const selected17=JSON.parse(await fs.readFile(new URL('../../art/batches/d017-comparison-v003.json',import.meta.url)));
assert.equal(selected17.rows.length,11);assert.equal(selected17.review_status,'needs-review');assert.equal(selected17.artwork_approval,'not-approved');assert.equal(selected17.plan_sha256,'923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807');assert.ok(full17.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full17.reviewNotice.toLowerCase().includes('not art approval'));
assert.ok(full17.reviewNotice.includes('S001, S002, S005, S006, S007, S008 and S010 are captain-accepted historical residuals'));assert.ok(full17.reviewNotice.includes('S003, S004, S009 and S011 carry checksum-bound independent reviews'));
assert.deepEqual(selected17.rows[4].references.map(r=>r.file),['intake/D017/005.jpg','intake/D017/005-2.jpg']);
assert.deepEqual(selected17.rows[5].references.map(r=>r.file),['intake/D017/005-2.jpg','intake/D017/006.jpg']);
assert.deepEqual(selected17.rows[9].references.map(r=>r.file),['intake/D017/010.jpg','intake/D017/010-2.jpg']);
for(const row of full17.rows){
 assert.equal(row.commentarySource,`content/sources/d017/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content17.stanzas.find(s=>s.n===row.n).commentary_en);
 const selected=selected17.rows.find(r=>r.n===row.n);assert.ok(selected);
 const references=selected.references||[selected.reference];
 assert.equal(new Set(references.map(r=>r.version)).size,references.length);
 assert.deepEqual(row.images.map(i=>i.role),[...references.map(()=> 'reference'),'matte']);
 for(const [index,reference] of references.entries())assert.equal(provenance.find(p=>p.key===row.images.filter(i=>i.role==='reference')[index].key).sourceHash,reference.sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(provenance.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);assert.equal(matte.version,selected.matte.version);
 assert.equal(matte.inspectionStatus,[1,2,5,6,7,8,10].includes(row.n)?'historical':'inspected');
 if([1,2,5,6,7,8,10].includes(row.n))assert.ok(matte.inspectionLabel.toLowerCase().includes('historical review material'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.equal((await feedback(req({...good,daskam:17,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:17,sloka:12}),env)).status,400);
console.log('Passed: D017 has eleven caption-mapped, exact-hash reference/candidate rows, including mapped second photos, exact captain-accepted historical labels, unapproved status, and stanza-bounded feedback.');

const full18=data.chapters.find(c=>c.id===18);assert.ok(full18);assert.deepEqual(full18.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content18=JSON.parse(await fs.readFile(new URL('../../content/daskams/d018.json',import.meta.url)));
const selected18=JSON.parse(await fs.readFile(new URL('../../art/batches/d018-comparison-v001.json',import.meta.url)));
const provenance18=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected18.rows.length,10);assert.equal(selected18.review_status,'needs-review');assert.ok(full18.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full18.reviewNotice.toLowerCase().includes('not art approval'));
for(const row of full18.rows){
 assert.equal(row.commentarySource,`intake/D018/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content18.stanzas.find(s=>s.n===row.n).commentary_en);
 const selected=selected18.rows.find(r=>r.n===row.n);assert.ok(selected);
 assert.deepEqual(row.images.map(i=>i.role),[...selected.references.map(()=> 'reference'),'matte']);
 const references=row.images.filter(i=>i.role==='reference');assert.equal(references.length,selected.references.length);
 for(const [index,reference] of selected.references.entries())assert.equal(provenance18.find(p=>p.key===references[index].key).sourceHash,reference.sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(provenance18.find(p=>p.key===matte.key).sourceHash,selected.matte.sha256);assert.equal(matte.version,selected.matte.version);
 if(selected.acceptance_status==='captain-accepted'){
  assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));
  const residual=selected18.captain_accepted_residuals.find(item=>item.n===row.n);assert.ok(residual);assert.equal(residual.sha256,selected.matte.sha256);assert.equal(residual.decision_id,({5:'content-touchup-standing-rule-20261129',8:'skin-forehead-standing-rule-20261129',9:'skin-forehead-standing-rule-20261129'})[row.n]);assert.ok(residual.status.toLowerCase().includes('captain-accepted residual'));
 }else assert.equal(matte.inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:18,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:18,sloka:11}),env)).status,400);
console.log('Passed: D018 has ten unpadded caption-keyed, provenance-backed landscape comparisons, seven inspected selections and three exact captain-accepted residuals, unapproved status, and stanza-bounded feedback.');
const full51=data.chapters.find(c=>c.id===51);assert.ok(full51);assert.deepEqual(full51.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content51=JSON.parse(await fs.readFile(new URL('../../content/daskams/d051.json',import.meta.url)));
const selected51=JSON.parse(await fs.readFile(new URL('../../art/batches/d051-comparison-v018.json',import.meta.url)));
const provenance51=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected51.rows.length,10);assert.equal(selected51.review_status,'needs-review');assert.ok(full51.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full51.rows){
 assert.equal(row.commentarySource,`intake/D051/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content51.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected51.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance51.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.match(selected.matte.file,/^artifacts\/d051\/s\d{3}\/landscape\/candidate-v\d{3}\.png$/);
 const matte51=row.images.find(i=>i.role==='matte');
 if(row.n===6){assert.equal(matte51.inspectionStatus,'historical');assert.ok(matte51.inspectionLabel.includes('Captain-accepted residual per decision d051-s6-call: small ochre forehead stroke on Krishna.'));}
 else assert.equal(matte51.inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:51,sloka:10}),env)).status,201);assert.equal((await feedback(req({...good,daskam:51,sloka:11}),env)).status,400);
console.log('Passed: D051 has ten caption-mapped, exact-hash reference/candidate pairs, with inspected or exact captain-accepted residual labels, unapproved status, and stanza-bounded feedback.');

const full55=data.chapters.find(c=>c.id===55);assert.ok(full55);assert.deepEqual(full55.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content55=JSON.parse(await fs.readFile(new URL('../../content/daskams/d055.json',import.meta.url)));
const selected55=JSON.parse(await fs.readFile(new URL('../../art/batches/d055-comparison-v016.json',import.meta.url)));
const provenance55=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected55.rows.length,10);assert.equal(selected55.review_status,'needs-review');assert.ok(full55.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full55.rows){
 assert.equal(row.commentarySource,`intake/D055/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content55.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected55.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance55.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte55=row.images.find(i=>i.role==='matte');
 assert.equal(matte55.inspectionStatus,[3,10].includes(row.n)?'historical':'inspected');
}
assert.equal(selected55.rows[2].matte.version,'v005');
assert.equal(selected55.rows[2].matte.sha256,'a2ebc835f4f223baf228956a89477c2926c91326da2589c6fa6248664e828c3e');
assert.equal(selected55.rows[9].matte.version,'v011');
assert.equal(selected55.rows[9].matte.sha256,'c243add38038aac9386b578e034462d4699998f6c64b193808d5b9d6918a681c');
for(const n of [3,10])assert.ok(full55.rows[n-1].images.find(i=>i.role==='matte').inspectionLabel.toLowerCase().includes('captain-accepted residual'));
assert.ok(full55.reviewNotice.toLowerCase().includes('publishing is not art approval'));
assert.equal((await feedback(req({...good,daskam:55,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:55,sloka:11}),env)).status,400);
console.log('Passed: D055 has ten unpadded caption-keyed, exact-hash reference/candidate pairs with 8 inspected and 2 captain-accepted historical unapproved selections and stanza-bounded feedback.');


const full58=data.chapters.find(c=>c.id===58);assert.ok(full58);assert.deepEqual(full58.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content58=JSON.parse(await fs.readFile(new URL('../../content/daskams/d058.json',import.meta.url)));
const selected58=JSON.parse(await fs.readFile(new URL('../../art/batches/d058-comparison-v006.json',import.meta.url)));
const provenance58=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected58.rows.length,10);assert.equal(selected58.review_status,'needs-review');assert.ok(full58.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full58.rows){
 assert.equal(row.commentarySource,`content/sources/d058/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content58.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected58.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance58.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.ok(full58.reviewNotice.toLowerCase().includes('publication is not art approval'));
assert.equal((await feedback(req({...good,daskam:58,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:58,sloka:11}),env)).status,400);
console.log('Passed: D058 has ten caption-keyed, exact-hash reference/candidate pairs with inspected, unapproved selections and stanza-bounded feedback.');

const full56=data.chapters.find(c=>c.id===56);assert.ok(full56);assert.deepEqual(full56.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content56=JSON.parse(await fs.readFile(new URL('../../content/daskams/d056.json',import.meta.url)));
const selected56=JSON.parse(await fs.readFile(new URL('../../art/batches/d056-comparison-v001.json',import.meta.url)));
const provenance56=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected56.rows.length,10);assert.equal(selected56.review_status,'needs-review');assert.ok(full56.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full56.reviewNotice.toLowerCase().includes('publishing is not art approval'));assert.equal(selected56.artwork_approval,'not-approved');assert.equal(selected56.approval_manifest_updated,false);assert.equal(selected56.portrait_status,'paused');
for(const row of full56.rows){
 assert.equal(row.commentarySource,`intake/D056/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content56.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected56.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance56.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');
 if(row.n===2){assert.equal(matte.inspectionStatus,'historical');assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual per decision d056-s2-call'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));}
 else {assert.equal(matte.inspectionStatus,'inspected');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));}
}
assert.equal((await feedback(req({...good,daskam:56,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:56,sloka:11}),env)).status,400);
console.log('Passed: D056 has ten caption-mapped, provenance-backed reference/candidate pairs with exact versions, unapproved status, tracked commentary, and stanza-bounded feedback.');

const full57=data.chapters.find(c=>c.id===57);assert.ok(full57);assert.deepEqual(full57.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content57=JSON.parse(await fs.readFile(new URL('../../content/daskams/d057.json',import.meta.url)));
const selected57=JSON.parse(await fs.readFile(new URL('../../art/batches/d057-comparison-v006.json',import.meta.url)));
const provenance57=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const visualReviews57=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url)));
const hash57=bytes=>createHash('sha256').update(bytes).digest('hex');
assert.equal(selected57.rows.length,11);assert.equal(selected57.review_status,'needs-review');assert.equal(selected57.artwork_approval,'not-approved');assert.equal(selected57.plan_sha256,'b51505d5cc24ec8e742ae2e892af7db1f58425ffc6dbe6ace812e97a4fdef831');assert.equal(selected57.review_request_id,'d057-independent-review-v004-targeted');assert.match(selected57.visual_review_status,/independent review e passed all 11 exact-checksum landscape selections/i);assert.ok(full57.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(selected57.review_notice.toLowerCase().includes('publication is not art approval'));
for(const row of full57.rows){
 const stanza=content57.stanzas.find(s=>s.n===row.n);assert.equal(row.commentarySource,`content/sources/d057/photo-captions.txt#${row.n}`);assert.equal(row.commentarySource,stanza.commentary_source);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);const selected=selected57.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance57.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);const ownerApproved57=[1,2,4,7,9,11].includes(row.n);assert.equal(matte.inspectionStatus,[1,7,11].includes(row.n)?'historical':'inspected');assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval')||matte.inspectionLabel===OWNER);
 assert.ok(selected.candidate_status);if(!ownerApproved57){assert.equal(selected.independent_review.outcome,'pass');assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);assert.equal(selected.independent_review.plan_sha256,selected57.plan_sha256);}
 const review=visualReviews57.reviews.find(r=>r.chapter===57&&r.sloka===row.n&&r.role==='matte'&&r.sha256===selected.matte.sha256);
 if(row.n===11){assert.equal(review,undefined);assert.equal(matte.inspectionLabel,OWNER);assert.match(row.candidateStatus,/No visual-inspection record is committed for these exact bytes/);continue;}
 assert.ok(review);assert.equal(review.file,selected.matte.file);assert.equal(review.version,selected.matte.version);assert.equal(review.sha256,selected.matte.sha256);if(!ownerApproved57){assert.equal(review.outcome,'pass');assert.equal(review.reviewer,'Firstmate-dispatched independent reviewer (review E)');assert.equal(review.inspected_at,'2026-11-28T22:59:00Z');assert.deepEqual(Object.values(review.checks).map(c=>c.status),['pass','pass','pass','pass','pass','pass']);}else if([2,4,9].includes(row.n))assert.equal(review.outcome,'pass');
 for(const evidence of review.evidence){const bytes=await fs.readFile(new URL('../../'+evidence.path,import.meta.url));assert.equal(hash57(bytes),evidence.sha256);}
}
assert.match(selected57.rows.find(r=>r.n===3).candidate_status,/R-B 94/);assert.match(selected57.rows.find(r=>r.n===5).candidate_status,/red-sash, pale-wrap disguised Pralamba is on Krishna's team/i);
assert.equal((await feedback(req({...good,daskam:57,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);assert.equal((await feedback(req({...good,daskam:57,sloka:12}),env)).status,400);
console.log('Passed: D057 has eleven caption-mapped, exact-hash independently reviewed and unapproved landscape comparisons with stanza-bounded feedback.');

const full52=data.chapters.find(c=>c.id===52);assert.ok(full52);assert.deepEqual(full52.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content52=JSON.parse(await fs.readFile(new URL('../../content/daskams/d052.json',import.meta.url)));
const selected52=JSON.parse(await fs.readFile(new URL('../../art/batches/d052-comparison-v017.json',import.meta.url)));
const sourceMap52=JSON.parse(await fs.readFile(new URL('../../content/sources/d052/reference-map.json',import.meta.url)));
assert.equal(selected52.rows.length,10);assert.equal(selected52.review_status,'needs-review');assert.equal(selected52.artwork_approval,false);assert.equal(selected52.approval_manifest_updated,false);assert.equal(selected52.portrait_status,'paused');assert.ok(full52.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full52.reviewNotice.toLowerCase().includes('publishing is not art approval'));
for(const row of full52.rows){
 assert.equal(row.commentarySource,`intake/D052/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content52.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected52.rows.find(r=>r.n===row.n);assert.ok(selected);
 const source=sourceMap52.references.find(r=>r.stanza===row.n);assert.ok(source);assert.equal(selected.reference.file,source.path);assert.equal(selected.reference.sha256,source.sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);const acceptedResidual=[1,3,7,10].includes(row.n);assert.equal(matte.inspectionStatus,acceptedResidual?'historical':'inspected');assert.ok(matte.inspectionLabel);if(acceptedResidual)assert.match(matte.inspectionLabel,/Captain-accepted residual/);else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));assert.ok(selected.candidate_status);
 if([4,5,6,10].includes(row.n)){assert.equal(selected.independent_review.candidate_sha256,selected.matte.sha256);assert.equal(selected.independent_review.plan_sha256,selected52.plan_sha256);assert.match(selected.independent_review.report_sha256,/^[a-f0-9]{64}$/);}
}
for(const n of [4,5,6]){const selected=selected52.rows.find(r=>r.n===n);assert.equal(selected.independent_review.outcome,'pass');assert.match(selected.candidate_status,/Independent Review F passed exact candidate/);}
for(const n of [2,8,9]){const selected=selected52.rows.find(r=>r.n===n);const independent=selected.independent_review;assert.equal(independent.outcome,'pass');assert.equal(independent.candidate_sha256,selected.matte.sha256);assert.equal(independent.plan_sha256,selected52.plan_sha256);assert.equal(independent.report_sha256,createHash('sha256').update(await fs.readFile(new URL(`../../${independent.report}`,import.meta.url))).digest('hex'));assert.doesNotMatch(selected.candidate_status,/pending/i);}
assert.equal(selected52.plan_selection_reconciliation.plan_sha256,createHash('sha256').update(await fs.readFile(new URL('../../art/plans/d052.json',import.meta.url))).digest('hex'));
const failed10=selected52.rows.find(r=>r.n===10);assert.equal(failed10.independent_review.outcome,'needs-fix');assert.match(failed10.candidate_status,/R-B157/);assert.match(failed10.candidate_status,/captain decision d052-s10-call A/i);assert.match(failed10.candidate_status,/Gonahead and finish/);assert.equal(selected52.captain_decision.decision_id,'d052-s10-call A');assert.equal(selected52.captain_decision.captain_words,'Gonahead and finish');
assert.equal((await feedback(req({...good,daskam:52,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:52,sloka:11}),env)).status,400);
console.log('Passed: D052 has ten caption-mapped, provenance-backed reference/candidate pairs with exact versions, unapproved status, tracked commentary, and stanza-bounded feedback.');

const full97=data.chapters.find(c=>c.id===97);assert.ok(full97);assert.deepEqual(full97.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content97=JSON.parse(await fs.readFile(new URL('../../content/daskams/d097.json',import.meta.url)));
const selected97=JSON.parse(await fs.readFile(new URL('../../art/batches/d097-comparison-v013.json',import.meta.url)));
const provenance97=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const visualReviews97=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url)));
const imageHash97=bytes=>createHash('sha256').update(bytes).digest('hex');
assert.equal(selected97.rows.length,10);assert.equal(selected97.review_status,'needs-review');assert.equal(selected97.artwork_approval,'not-approved');assert.equal(selected97.plan_sha256,'d034006eb1e0cc41d6988e60886b96abc70327ad3e7e015abd56f36fd79b34b2');assert.equal(selected97.review_request_id,'d097-independent-review-v010');assert.match(selected97.visual_review_status,/all ten selected versions passed independent exact-checksum review/i);assert.ok(full97.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full97.reviewNotice.toLowerCase().includes('captions are empty'));assert.ok(selected97.review_notice.toLowerCase().includes('none is art-approved'));
for(const row of full97.rows){
 const stanza=content97.stanzas.find(s=>s.n===row.n);assert.equal(row.commentarySource,`content/sources/d097/COMMENTRY.txt#${row.n}`);assert.equal(row.commentary,stanza.commentary_en);
 const selected=selected97.rows.find(r=>r.n===row.n);assert.deepEqual(row.images.map(i=>i.role),selected.reference?['reference','matte']:['matte']);
 for(const role of row.images.map(i=>i.role)){const selectedImage=role==='reference'?selected.reference:selected.matte;assert.equal(provenance97.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selectedImage.sha256);}
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');assert.ok(row.images.find(i=>i.role==='matte').inspectionLabel.toLowerCase().includes('not art approval'));
 const independent=selected.independent_review;assert.equal(independent.outcome,'pass');assert.equal(independent.plan_sha256,selected97.plan_sha256);assert.equal(independent.report_sha256,imageHash97(await fs.readFile(new URL(`../../${independent.report}`,import.meta.url))));
 const candidateReview=visualReviews97.reviews.find(r=>r.chapter===97&&r.sloka===row.n&&r.role==='matte'&&r.file===selected.matte.file&&r.version===selected.matte.version&&r.sha256===selected.matte.sha256);assert.ok(candidateReview);assert.equal(candidateReview.outcome,'pass');assert.equal(candidateReview.inspected_at,independent.inspected_at);assert.equal(candidateReview.reviewer,`Independent reviewer ${independent.reviewer_id}`);assert.ok(candidateReview.contracts.some(c=>c.path==='art/plans/d097.json'&&c.sha256===selected97.plan_sha256));
}
assert.equal((await feedback(req({...good,daskam:97,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:97,sloka:11}),env)).status,400);
console.log('Passed: D097 has ten stanza-bound comparison rows, exact-hash mapped references and unapproved candidates, tracked commentary sources and stanza-bounded feedback.');

const full30=data.chapters.find(c=>c.id===30);assert.ok(full30);assert.deepEqual(full30.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content30=JSON.parse(await fs.readFile(new URL('../../content/daskams/d030.json',import.meta.url)));
const selected30=JSON.parse(await fs.readFile(new URL('../../art/batches/d030-comparison-v019.json',import.meta.url)));
assert.equal(selected30.rows.length,10);assert.equal(selected30.review_status,'needs-review');assert.ok(full30.reviewNotice.toLowerCase().includes('unapproved'));assert.equal(selected30.rows[3].matte.version,'v015');assert.equal(selected30.rows[4].matte.version,'v023');assert.equal(selected30.rows[5].matte.version,'v024');assert.equal(selected30.publication_exceptions,undefined);assert.equal(selected30.rows[7].matte.version,'v009');assert.equal(selected30.rows[8].matte.version,'v014');assert.equal(selected30.rows[8].producer_review.outcome,'uncertain');assert.equal(selected30.rows[9].matte.version,'v009');
const referenceFiles30={1:'intake/D030/001.jpg',2:'intake/D030/002.jpg',3:'intake/D030/003.jpg',4:'intake/D030/004.jpg',5:'intake/D030/006.jpg',6:'intake/D030/007.jpg',7:'intake/D030/008.jpg',8:'intake/D030/009.jpg',9:'intake/D030/010.jpg',10:'artifacts/d030/no-reference-s010.svg'};
for(const row of full30.rows){
 const stanza=content30.stanzas.find(s=>s.n===row.n);assert.equal(row.commentarySource,`intake/D030/photo-captions.txt#${row.n}`);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected30.rows.find(r=>r.n===row.n);assert.ok(selected);
 assert.equal(selected.reference.file,referenceFiles30[row.n]);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.match(selected.matte.file,/^artifacts\/d030\/s\d{3}\/landscape\/candidate-v\d{3}\.png$/);
 if([4,5,6].includes(row.n)){assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'historical');assert.equal(row.images.find(i=>i.role==='matte').inspectionLabel,OWNER);}else if([1,3,7,8].includes(row.n)){assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'historical');assert.equal(row.images.find(i=>i.role==='matte').inspectionLabel,OWNER);}else assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.equal(selected30.rows[9].reference.file,'artifacts/d030/no-reference-s010.svg');
assert.equal(selected30.rows[9].reference.displayLabel,'No photo reference');
assert.ok(selected30.rows[9].candidate_status.includes('no photo is mapped'));
assert.equal((await feedback(req({...good,daskam:30,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:30,sloka:11}),env)).status,400);
console.log('Passed: D030 has ten caption-mapped rows, an explicit no-photo stanza 10 reference, version-pinned unapproved landscapes, provenance-backed references, and stanza-bounded feedback.');

const full49=data.chapters.find(c=>c.id===49);assert.ok(full49);assert.deepEqual(full49.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content49=JSON.parse(await fs.readFile(new URL('../../content/daskams/d049.json',import.meta.url)));
const selected49=JSON.parse(await fs.readFile(new URL('../../art/batches/d049-comparison-v014.json',import.meta.url)));
assert.equal(selected49.rows.length,10);assert.equal(selected49.review_status,'needs-review');assert.ok(full49.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full49.rows){
 assert.equal(row.commentarySource,`intake/D049/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content49.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected49.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.match(selected.matte.file,/^artifacts\/d049\/s\d{3}\/landscape\/candidate-v\d{3}\.png$/);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
 const refLabel=row.images.find(i=>i.role==='reference').displayLabel;
 assert.equal(refLabel,[1,3,4,6].includes(row.n)?'Mismatched context photo (excluded from scene derivation)':[2,5].includes(row.n)?'Broad context reference (environment only)':'Thematic reference');
}
const previous49=JSON.parse(await fs.readFile(new URL('../../art/batches/d049-comparison-v013.json',import.meta.url)));
for(const row of selected49.rows)assert.equal(row.matte.sha256,previous49.rows.find(r=>r.n===row.n).matte.sha256);
assert.ok(full49.reviewNotice.includes('excluded from scene derivation'));
const page49=renderChapter(full49,full49.revision,'/narayaneeyam/',true,data.chapters);
for(const row of full49.rows){const ref=row.images.find(i=>i.role==='reference');assert.equal(!!ref.excluded,[1,3,4,6].includes(row.n));assert.equal(page49.includes(`src="/narayaneeyam/${ref.key}"`),!ref.excluded);}
assert.ok(full49.rows[0].images.find(i=>i.role==='matte').inspectionLabel.includes('not art approval'));
assert.equal((await feedback(req({...good,daskam:49,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:49,sloka:11}),env)).status,400);
console.log('Passed: D049 has ten source-mapped reference rows, exact-checksum unapproved landscape candidates, separately attributed commentary, and stanza-bounded feedback.');

const full100=data.chapters.find(c=>c.id===100);assert.ok(full100);assert.deepEqual(full100.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content100=JSON.parse(await fs.readFile(new URL('../../content/daskams/d100.json',import.meta.url)));
const selected100=JSON.parse(await fs.readFile(new URL('../../art/batches/d100-comparison-v001.json',import.meta.url)));
assert.equal(selected100.rows.length,11);assert.equal(selected100.review_status,'needs-review');assert.ok(full100.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full100.rows){
 assert.equal(row.commentarySource,`intake/D100/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content100.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected100.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:100,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:100,sloka:12}),env)).status,400);
console.log('Passed: D100 has eleven caption-mapped, exact-hash reference/candidate pairs with inspected, unapproved selections and stanza-bounded feedback.');

const full91=data.chapters.find(c=>c.id===91);assert.ok(full91);assert.deepEqual(full91.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content91=JSON.parse(await fs.readFile(new URL('../../content/daskams/d091.json',import.meta.url)));
const selected91=JSON.parse(await fs.readFile(new URL('../../art/batches/d091-comparison-v001.json',import.meta.url)));
const provenance91=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected91.rows.length,10);assert.equal(selected91.review_status,'needs-review');assert.equal(selected91.artwork_approval,'not-approved');assert.equal(selected91.approval_manifest_updated,false);assert.equal(selected91.portrait_status,'paused');
assert.ok(full91.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full91.reviewNotice.toLowerCase().includes('publishing this comparison is not art approval'));
for(const row of full91.rows){
 const stanza=content91.stanzas.find(s=>s.n===row.n);assert.equal(row.commentarySource,`intake/D091/photo-captions.txt#${row.n}`);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);const selected=selected91.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance91.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.equal(matte.inspectionStatus,[1,4,9].includes(row.n)?'historical':'inspected');
 assert.ok(selected.candidate_status);assert.ok(selected.candidate_status.toLowerCase().includes('unapproved'));
 if([1,4,9].includes(row.n))assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual per decision skin-forehead-standing-rule-20261129'));
 else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
}
assert.match(selected91.rows.find(r=>r.n===1).candidate_status,/R-B 151/);for(const n of [4,9])assert.match(selected91.rows.find(r=>r.n===n).candidate_status,/forehead/);
assert.equal((await feedback(req({...good,daskam:91,sloka:10}),env)).status,201);assert.equal((await feedback(req({...good,daskam:91,sloka:11}),env)).status,400);
console.log('Passed: D091 has ten caption-mapped exact-hash comparisons with provenance-backed unapproved selections and stanza-bounded feedback.');

const full76=data.chapters.find(c=>c.id===76);assert.ok(full76);assert.deepEqual(full76.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content76=JSON.parse(await fs.readFile(new URL('../../content/daskams/d076.json',import.meta.url)));
const map76=JSON.parse(await fs.readFile(new URL('../../content/sources/d076/reference-map.json',import.meta.url)));
const plan76=JSON.parse(await fs.readFile(new URL('../../art/plans/d076.json',import.meta.url)));
const selected76=JSON.parse(await fs.readFile(new URL('../../art/batches/d076-comparison-v004.json',import.meta.url)));
const provenance76=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
const visualReviews76=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url)));
assert.equal(selected76.rows.length,11);assert.equal(selected76.review_status,'needs-review');assert.equal(selected76.artwork_approval,'not-approved');assert.equal(selected76.approval_manifest_updated,false);assert.equal(selected76.plan_sha256,createHash('sha256').update(await fs.readFile(new URL('../../art/plans/d076.json',import.meta.url))).digest('hex'));assert.ok(full76.reviewNotice.toLowerCase().includes('unapproved'));assert.ok(full76.reviewNotice.toLowerCase().includes('publishing is not art approval'));
for(const row of full76.rows){
 assert.equal(row.commentarySource,`intake/D076/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content76.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected76.rows.find(r=>r.n===row.n);assert.ok(selected);
 const mapped=map76.images.find(i=>i.stanza===row.n&&i.role==='primary');assert.equal(selected.reference.file,mapped.path);assert.equal(selected.reference.sha256,mapped.sha256);assert.equal(selected.reference.displayLabel,'Original reference');
 for(const role of ['reference','matte'])assert.equal(provenance76.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const matte=row.images.find(i=>i.role==='matte');assert.equal(matte.version,selected.matte.version);assert.equal(selected.matte.displayLabel,`Landscape candidate ${selected.matte.version}`);assert.equal(matte.displayLabel,selected.matte.displayLabel);assert.ok(plan76.stanzas.some(s=>s.n===row.n));
 const accepted=[1,3,4,6,11].includes(row.n);const residualDecision={1:'skin-forehead-standing-rule-20261129',3:'skin-forehead-standing-rule-20261129',4:'skin-forehead-standing-rule-20261129',6:'skin-forehead-standing-rule-20261129',11:'content-touchup-standing-rule-20261129'};assert.equal(matte.inspectionStatus,accepted?'historical':'inspected');
 assert.ok(matte.inspectionLabel);if(accepted){assert.ok(matte.inspectionLabel.toLowerCase().includes('captain-accepted residual'));assert.ok(matte.inspectionLabel.toLowerCase().includes('not cleared for final publication'));assert.equal(selected.residual_decision_id,residualDecision[row.n]);}else assert.ok(matte.inspectionLabel.toLowerCase().includes('not art approval'));
 const independent=selected.independent_review;assert.equal(independent.outcome,accepted?'needs-fix':'pass');assert.equal(independent.candidate_sha256,selected.matte.sha256);assert.equal(independent.plan_sha256,selected76.plan_sha256);
 const review=visualReviews76.reviews.find(r=>r.chapter===76&&r.sloka===row.n&&r.role==='matte'&&r.file===selected.matte.file&&r.version===selected.matte.version&&r.sha256===selected.matte.sha256);assert.ok(review);assert.equal(review.outcome,independent.outcome);assert.equal(independent.inspected_at,review.inspected_at);assert.ok(review.contracts.some(c=>c.path==='art/plans/d076.json'&&c.sha256===selected76.plan_sha256));
 assert.equal(independent.report,review.evidence[0].path);const reportBytes=await fs.readFile(new URL('../../'+independent.report,import.meta.url));assert.equal(createHash('sha256').update(reportBytes).digest('hex'),independent.report_sha256);assert.equal(independent.report_sha256,review.evidence[0].sha256);
}
const inspectionLabel76=n=>full76.rows.find(row=>row.n===n).images.find(image=>image.role==='matte').inspectionLabel;
assert.match(inspectionLabel76(3),/point \(1270,330\) as chariot structure, not Uddhava skin; its R−B 161 reading is invalid as a skin measurement/i);
assert.match(inspectionLabel76(3),/producer gopika upper-arm skin-only patch[^.]+R−B 147[^.]+orange\/copper/i);
assert.match(inspectionLabel76(4),/copper-orange/i);
assert.match(full76.reviewNotice,/S004 v003 has five toes on both Uddhava feet and the foreground gopika foot/i);
assert.match(inspectionLabel76(11),/four separately drawn toes/i);
assert.equal(selected76.rows.find(r=>r.n===4).matte.version,'v003');assert.equal(selected76.rows.find(r=>r.n===8).matte.version,'v002');assert.equal(selected76.rows.find(r=>r.n===9).matte.version,'v003');
assert.equal((await feedback(req({...good,daskam:76,sloka:11}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:76,sloka:12}),env)).status,400);
console.log('Passed: D076 has eleven unpadded caption-keyed, provenance-backed landscape pairs with independent exact-checksum reviews, five disclosed captain-accepted residuals, unapproved status, and stanza-bounded feedback.');
const full46=data.chapters.find(c=>c.id===46);assert.ok(full46);assert.deepEqual(full46.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content46=JSON.parse(await fs.readFile(new URL('../../content/daskams/d046.json',import.meta.url)));
const selected46=JSON.parse(await fs.readFile(new URL('../../art/batches/d046-comparison-v001.json',import.meta.url)));
assert.equal(selected46.rows.length,10);assert.equal(selected46.review_status,'needs-review');assert.ok(full46.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full46.rows){
 assert.equal(row.commentarySource,`intake/D046/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content46.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected46.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.ok(full46.rows[6].images.find(i=>i.role==='matte').inspectionLabel.includes('not art approval'));
assert.equal((await feedback(req({...good,daskam:46,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:46,sloka:11}),env)).status,400);
console.log('Passed: D046 has ten caption-mapped, exact-hash reference/candidate pairs with inspected, unapproved selections and stanza-bounded feedback.');

const full47=data.chapters.find(c=>c.id===47);assert.ok(full47);assert.deepEqual(full47.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content47=JSON.parse(await fs.readFile(new URL('../../content/daskams/d047.json',import.meta.url)));
const selected47=JSON.parse(await fs.readFile(new URL('../../art/batches/d047-comparison-v001.json',import.meta.url)));
const provenance47=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected47.rows.length,10);assert.equal(selected47.review_status,'needs-review');assert.ok(full47.reviewNotice.toLowerCase().includes('unapproved'));
assert.equal(selected47.artwork_approval,'not-approved');assert.equal(selected47.approval_manifest_updated,false);assert.equal(selected47.portrait_status,'paused');
for(const row of full47.rows){
 assert.equal(row.commentarySource,`intake/D047/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content47.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected47.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance47.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').version,selected.matte.version);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.ok(full47.rows[5].images.find(i=>i.role==='matte').inspectionLabel.toLowerCase().includes('not art approval'));
assert.equal((await feedback(req({...good,daskam:47,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:47,sloka:11}),env)).status,400);
console.log('Passed: D047 has ten caption-mapped, exact-hash reference/candidate pairs with independently reviewed, unapproved selections and stanza-bounded feedback.');


const full95=data.chapters.find(c=>c.id===95);assert.ok(full95);assert.deepEqual(full95.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content95=JSON.parse(await fs.readFile(new URL('../../content/daskams/d095.json',import.meta.url)));
const selected95=JSON.parse(await fs.readFile(new URL('../../art/batches/d095-comparison-v006.json',import.meta.url)));
const provenance95=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected95.rows.length,10);assert.equal(selected95.review_status,'needs-review');assert.ok(full95.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full95.rows){
 assert.equal(row.commentarySource,`intake/D095/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content95.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected95.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance95.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:95,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:95,sloka:11}),env)).status,400);
console.log('Passed: D095 has ten caption-mapped, exact-hash reference/candidate pairs with inspected, unapproved selections and stanza-bounded feedback.');
const full94=data.chapters.find(c=>c.id===94);assert.ok(full94);assert.deepEqual(full94.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content94=JSON.parse(await fs.readFile(new URL('../../content/daskams/d094.json',import.meta.url)));
const selected94=JSON.parse(await fs.readFile(new URL('../../art/batches/d094-comparison-v016.json',import.meta.url)));
const previous94=JSON.parse(await fs.readFile(new URL('../../art/batches/d094-comparison-v015.json',import.meta.url)));
const provenance94=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected94.rows.length,10);assert.equal(selected94.review_status,'needs-review');assert.ok(full94.reviewNotice.toLowerCase().includes('unapproved'));
// Captain decision d094-s4-captain-pick: stanza 4 shows landscape v005; the needs-fix review stays disclosed.
const s4=selected94.rows.find(r=>r.n===4);
assert.deepEqual([s4.matte.file,s4.matte.version,s4.matte.sha256],['artifacts/d094/s004/landscape/candidate-v005.png','v005','5a7ada4a8b8d95cddb3d3475b28910647699b1edc7e70316230489fa2fe0ccd9']);
assert.equal(s4.independent_review.outcome,'needs-fix');assert.equal(s4.independent_review.candidate_sha256,s4.matte.sha256);assert.equal(s4.captain_decision.decision_id,'d094-s4-captain-pick');
// Every other stanza, including the separately pending 6 and 8, is unchanged from v015.
for(const row of selected94.rows.filter(r=>r.n!==4))assert.deepEqual(row,previous94.rows.find(r=>r.n===row.n));
assert.equal(selected94.rows.find(r=>r.n===6).matte.version,'v014');assert.equal(selected94.rows.find(r=>r.n===8).matte.version,'v010');
assert.ok(selected94.rows.filter(r=>r.n!==4).every(r=>r.independent_review.outcome==='pass'&&r.independent_review.request_id==='d094-independent-review-v022m'));
for(const row of full94.rows){
 assert.equal(row.commentarySource,`intake/D094/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content94.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const image of row.images)assert.ok(data.assets[image.key]);
 const selected=selected94.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance94.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').version,selected.matte.version);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,row.n===4?'historical':'inspected');
}
assert.match(full94.rows[3].images.find(i=>i.role==='matte').inspectionLabel,/not cleared for final publication\. Captain-accepted residual per decision d094-s4-captain-pick: Bhattathiri's skin reads copper-orange/);
assert.ok(full94.rows[5].images.find(i=>i.role==='matte').inspectionLabel.includes('not art approval'));
assert.equal((await feedback(req({...good,daskam:94,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:94,sloka:11}),env)).status,400);
console.log('Passed: D094 has ten caption-mapped, exact-hash reference/candidate pairs with inspected, unapproved selections and stanza-bounded feedback.');
const full98=data.chapters.find(c=>c.id===98);assert.ok(full98);assert.deepEqual(full98.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11]);
const content98=JSON.parse(await fs.readFile(new URL('../../content/daskams/d098.json',import.meta.url)));
const selected98=JSON.parse(await fs.readFile(new URL('../../art/batches/d098-comparison-v004.json',import.meta.url)));
const provenance98=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected98.rows.length,11);assert.equal(selected98.review_status,'needs-review');assert.ok(full98.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full98.rows){
 assert.equal(row.commentarySource,`intake/D098/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content98.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected98.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance98.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
 assert.ok(row.images.find(i=>i.role==='matte').inspectionLabel.includes('not art approval'));
}
assert.equal((await feedback(req({...good,daskam:98,sloka:11}),env)).status,201);assert.equal((await feedback(req({...good,daskam:98,sloka:12}),env)).status,400);
console.log('Passed: D098 has eleven caption-mapped, exact-hash reference/candidate pairs with independent inspections, unapproved selections and stanza-bounded feedback.');

const full63=data.chapters.find(c=>c.id===63);assert.ok(full63);assert.deepEqual(full63.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content63=JSON.parse(await fs.readFile(new URL('../../content/daskams/d063.json',import.meta.url)));
const selected63=JSON.parse(await fs.readFile(new URL('../../art/batches/d063-comparison-v008.json',import.meta.url)));
assert.equal(selected63.rows.length,10);assert.equal(selected63.review_status,'needs-review');assert.ok(full63.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full63.rows){
 const stanza=content63.stanzas.find(s=>s.n===row.n);const selected=selected63.rows.find(r=>r.n===row.n);
 assert.equal(row.commentarySource,`intake/D063/photo-captions.txt#${row.n}`);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.equal((await feedback(req({...good,daskam:63,sloka:10}),env)).status,201);assert.equal((await feedback(req({...good,daskam:63,sloka:11}),env)).status,400);
console.log('Passed: D063 has ten unapproved, caption-mapped exact-hash reference/candidate pairs with stanza-bounded feedback.');

const full99=data.chapters.find(c=>c.id===99);assert.ok(full99);assert.deepEqual(full99.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content99=JSON.parse(await fs.readFile(new URL('../../content/daskams/d099.json',import.meta.url)));
const selected99=JSON.parse(await fs.readFile(new URL('../../art/batches/d099-comparison-v001.json',import.meta.url)));
const provenance99=JSON.parse(await fs.readFile(new URL('../../artifacts/review-site/asset-provenance.json',import.meta.url)));
assert.equal(selected99.rows.length,10);assert.ok(selected99.review_status.toLowerCase().includes('review'));assert.ok(full99.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full99.rows){
 const stanza=content99.stanzas.find(s=>s.n===row.n);const selected=selected99.rows.find(r=>r.n===row.n);
 assert.equal(row.commentarySource,`intake/D099/photo-captions.txt#${row.n}`);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const role of ['reference','matte'])assert.equal(provenance99.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').version,selected.matte.version);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.ok(full99.rows.every(row=>row.images.find(i=>i.role==='matte').inspectionLabel.toLowerCase().includes('not art approval')));
assert.equal((await feedback(req({...good,daskam:99,sloka:10}),env)).status,201);assert.equal((await feedback(req({...good,daskam:99,sloka:11}),env)).status,400);
console.log('Passed: D099 has ten caption-mapped, exact-hash independent-review candidates, stanza-bounded feedback, and explicit unapproved status.');

const full64=data.chapters.find(c=>c.id===64);assert.ok(full64);assert.deepEqual(full64.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content64=JSON.parse(await fs.readFile(new URL('../../content/daskams/d064.json',import.meta.url)));
const selected64=JSON.parse(await fs.readFile(new URL('../../art/batches/d064-comparison-v001.json',import.meta.url)));
assert.equal(selected64.rows.length,10);assert.equal(selected64.review_status,'needs-review');assert.ok(full64.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full64.rows){
 const stanza=content64.stanzas.find(s=>s.n===row.n);const selected=selected64.rows.find(r=>r.n===row.n);
 assert.equal(row.commentarySource,`intake/D064/photo-captions.txt#${row.n}`);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
assert.ok(full64.rows[5].images.find(i=>i.role==='matte').inspectionLabel.toLowerCase().includes('not art approval'));
assert.equal((await feedback(req({...good,daskam:64,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:64,sloka:11}),env)).status,400);
console.log('Passed: D064 has ten caption-mapped, exact-hash reference/candidate pairs with inspected, unapproved selections and stanza-bounded feedback.');

const full65=data.chapters.find(c=>c.id===65);assert.ok(full65);assert.deepEqual(full65.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9]);
const content65=JSON.parse(await fs.readFile(new URL('../../content/daskams/d065.json',import.meta.url)));
const selected65=JSON.parse(await fs.readFile(new URL('../../art/batches/d065-comparison-v001.json',import.meta.url)));
assert.equal(selected65.rows.length,9);assert.equal(selected65.review_status,'needs-review');assert.ok(full65.reviewNotice.toLowerCase().includes('unapproved'));
assert.equal(selected65.chapter_label,'Dasakam 65');assert.match(selected65.visual_review_status,/independent exact-checksum review is recorded/);
for(const row of full65.rows){
 assert.equal(row.commentarySource,`intake/D065/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content65.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected65.rows.find(r=>r.n===row.n);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
 assert.ok(row.images.find(i=>i.role==='matte').inspectionLabel.includes('not art approval'));
}
assert.equal((await feedback(req({...good,daskam:65,sloka:9}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:65,sloka:10}),env)).status,400);
console.log('Passed: Dasakam 65 has nine unpadded caption-mapped, exact-hash comparisons, producer disclosures, unapproved status, and stanza-bounded feedback.');

const full72=data.chapters.find(c=>c.id===72);assert.ok(full72);assert.deepEqual(full72.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11,12]);
const content72=JSON.parse(await fs.readFile(new URL('../../content/daskams/d072.json',import.meta.url)));
const selected72=JSON.parse(await fs.readFile(new URL('../../art/batches/d072-comparison-v001.json',import.meta.url)));
assert.equal(selected72.rows.length,12);assert.equal(selected72.review_status,'needs-review');assert.ok(full72.reviewNotice.toLowerCase().includes('unapproved'));
for(const row of full72.rows){
 assert.equal(row.commentarySource,`intake/D072/photo-captions.txt#${row.n}`);
 assert.equal(row.commentary,content72.stanzas.find(s=>s.n===row.n).commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected72.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').version,selected.matte.version);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
 assert.ok(row.images.find(i=>i.role==='matte').inspectionLabel.includes('not art approval'));
}
assert.equal((await feedback(req({...good,daskam:72,sloka:12}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:72,sloka:13}),env)).status,400);
console.log('Passed: D072 has twelve unpadded caption-mapped, exact-hash reference/candidate comparisons, inspected but unapproved landscapes, and stanza-bounded feedback.');

const full35=data.chapters.find(c=>c.id===35);assert.ok(full35);assert.deepEqual(full35.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content35=JSON.parse(await fs.readFile(new URL('../../content/daskams/d035.json',import.meta.url)));
const selected35=JSON.parse(await fs.readFile(new URL('../../art/batches/d035-comparison-v001.json',import.meta.url)));
const plan35=JSON.parse(await fs.readFile(new URL('../../art/plans/d035.json',import.meta.url)));
assert.equal(selected35.rows.length,10);assert.equal(selected35.review_status,'needs-review');assert.ok(full35.reviewNotice.includes('unapproved'));
assert.ok(content35.stanzas.every(s=>s.translation_en===''));
for(const row of full35.rows){
 const stanza=content35.stanzas.find(s=>s.n===row.n);assert.equal(row.commentarySource,stanza.commentary_source);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected35.rows.find(r=>r.n===row.n);assert.ok(selected);assert.equal(selected.alternates.length,0);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 const scene=plan35.stanzas.find(s=>s.n===row.n);assert.equal(scene.selected_landscape.file,selected.matte.file);assert.equal(scene.selected_landscape.sha256,selected.matte.sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
for(const [n,versions] of [[1,['v001']],[2,['v001']],[3,[]],[4,['v001','v002','v003']],[5,['v001','v002','v003']],[6,['v001','v002']],[7,['v001','v002']],[8,[]],[9,['v001','v002','v003','v004']],[10,['v001','v002']]]){const row=selected35.rows.find(r=>r.n===n);assert.deepEqual(row.superseded_trials.map(x=>x.version),versions);for(const trial of row.superseded_trials){assert.match(trial.sha256,/^[a-f0-9]{64}$/);assert.ok(!full35.rows.find(r=>r.n===n).images.some(i=>i.version===trial.version));}}
assert.equal((await feedback(req({...good,daskam:35,sloka:10}),env)).status,201);
assert.equal((await feedback(req({...good,daskam:35,sloka:11}),env)).status,400);
console.log('Passed: D035 has ten mapped rows, checksum-pinned candidates, unapproved status, and stanza-bounded feedback.');

const full39=data.chapters.find(c=>c.id===39);assert.ok(full39);assert.deepEqual(full39.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10]);
const content39=JSON.parse(await fs.readFile(new URL('../../content/daskams/d039.json',import.meta.url)));
const selected39=JSON.parse(await fs.readFile(new URL('../../art/batches/d039-comparison-v001.json',import.meta.url)));
assert.equal(selected39.rows.length,10);assert.equal(selected39.review_status,'needs-review');assert.match(full39.reviewNotice,/unapproved|no artwork is approved/);
for(const row of full39.rows){
 const stanza=content39.stanzas.find(s=>s.n===row.n);
 assert.equal(row.commentarySource,stanza.commentary_source);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected39.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
}
const map39=JSON.parse(await fs.readFile(new URL('../../content/sources/d039/reference-map.json',import.meta.url)));
for(const entry of map39.stanza_to_reference_map){
 const row=full39.rows.find(r=>r.n===entry.canonical_stanza);assert.ok(row);
 const [lead,...extra]=entry.references;
 const shown=provenance.find(p=>p.key===row.images.find(i=>i.role==='reference').key);
 assert.equal(shown.source,`intake/${lead.path}`);assert.equal(shown.sourceHash,lead.sha256);
 assert.deepEqual((selected39.rows.find(r=>r.n===entry.canonical_stanza).source_alternates||[]).map(a=>[a.file,a.sha256]),extra.map(r=>[`intake/${r.path}`,r.sha256]));
}
assert.equal(selected39.rows.find(r=>r.n===8).reference.file,'intake/D039/008.jpg');
assert.deepEqual(selected39.rows.find(r=>r.n===8).source_alternates,[{file:'intake/D039/009.jpg',sha256:'00a712e8aa2dd271abc52bc76e375a0971f01c3074f63499ce4da7d68c46420f',caption_number:8,role:'same-stanza source alternate only; not an artwork alternate'}]);
assert.equal((await feedback(req({...good,daskam:39,sloka:10}),env)).status,201);assert.equal(JSON.parse(written.args[8]).length,1);
assert.equal((await feedback(req({...good,daskam:39,sloka:11}),env)).status,400);
console.log('Passed: D039 has ten source-mapped rows, exact S008 duplicate-caption source handling, pinned unapproved landscape candidates, and stanza-bounded feedback.');

const full45=data.chapters.find(c=>c.id===45);assert.ok(full45);assert.deepEqual(full45.rows.map(r=>r.n),[1,2,3,4,5,6,7,8,9,10,11,12]);
const content45=JSON.parse(await fs.readFile(new URL('../../content/daskams/d045.json',import.meta.url)));
const selected45=JSON.parse(await fs.readFile(new URL('../../art/batches/d045-comparison-v010.json',import.meta.url)));
assert.equal(selected45.rows.length,12);assert.equal(selected45.review_status,'needs-review');assert.ok(full45.reviewNotice.toLowerCase().includes('unapproved'));assert.equal(selected45.batch_version,'v010');assert.match(selected45.visual_review_status,/5888750d4fe733ce7815ba5a896629a4f6dec232089ffa895013b7398692ebb5/);assert.equal(selected45.plan_sha256,'5888750d4fe733ce7815ba5a896629a4f6dec232089ffa895013b7398692ebb5');
for(const row of full45.rows){
 const stanza=content45.stanzas.find(s=>s.n===row.n);
 assert.equal(row.commentarySource,`intake/D045/photo-captions.txt#${row.n}`);assert.equal(row.commentary,stanza.commentary_en);
 assert.deepEqual(row.images.map(i=>i.role),['reference','matte']);
 const selected=selected45.rows.find(r=>r.n===row.n);assert.ok(selected);
 for(const role of ['reference','matte'])assert.equal(provenance.find(p=>p.key===row.images.find(i=>i.role===role).key).sourceHash,selected[role].sha256);
 assert.equal(row.images.find(i=>i.role==='matte').version,selected.matte.version);
 assert.equal(row.images.find(i=>i.role==='matte').inspectionStatus,'inspected');
 assert.match(selected.producer_review.sha256,/^[a-f0-9]{64}$/);const producer=JSON.parse(await fs.readFile(new URL('../../art/reviews/visual-reviews.json',import.meta.url))).reviews.find(r=>r.chapter===45&&r.sloka===row.n&&r.file===selected.matte.file);assert.ok(producer);assert.deepEqual(producer.evidence,[{path:selected.producer_review.file,sha256:selected.producer_review.sha256}]);
 const independent=producer.independent_reviews;assert.ok(Array.isArray(independent)&&independent.length);assert.equal(independent.at(-1).outcome,'pass');for(const review of independent){assert.equal(review.candidate_sha256,selected.matte.sha256);assert.equal(review.plan_sha256,selected45.plan_sha256);assert.ok(Date.parse(review.inspected_at));for(const evidence of review.evidence){const bytes=await fs.readFile(new URL('../../'+evidence.path,import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),evidence.sha256);}}if(row.n===8)assert.deepEqual(independent.map(review=>review.outcome),['needs-fix','pass']);
}
assert.equal(selected45.rows.find(r=>r.n===3).reference.file,'intake/D045/003.jpg');
assert.equal(selected45.rows.find(r=>r.n===4).reference.file,'intake/D045/004.jpg');
assert.deepEqual(selected45.rows.find(r=>r.n===4).source_alternates.map(a=>[a.file,a.sha256,a.caption_number]),[['intake/D045/003.jpg',JSON.parse(await fs.readFile(new URL('../../content/sources/d045/reference-map.json',import.meta.url))).references.find(r=>r.stanza===3).sha256,3]]);
assert.deepEqual(selected45.rows.find(r=>r.n===5).source_alternates.map(a=>[a.file,a.sha256,a.caption_number]),[['intake/D045/004.jpg',JSON.parse(await fs.readFile(new URL('../../content/sources/d045/reference-map.json',import.meta.url))).references.find(r=>r.stanza===4).sha256,4]]);
assert.equal((await feedback(req({...good,daskam:45,sloka:12}),env)).status,201);assert.equal((await feedback(req({...good,daskam:45,sloka:13}),env)).status,400);
console.log('Passed: D045 has twelve caption-mapped, exact-hash unapproved landscape pairs and stanza-bounded feedback.');

// The live fixture serves the real locked Worker over HTTP; staleResponses simulate the previous open deployment.
async function withLiveFixture(callback, { staleResponses = {}, override, openFeedback = false } = {}) {
 const stale=new Map(Object.entries(staleResponses).map(([route,responses])=>[route,[...responses]]));
 const server=createServer(async(req,res)=>{
  const chunks=[];for await(const chunk of req)chunks.push(chunk);
  const previous=stale.get(req.url)?.shift();
  if(previous){res.statusCode=200;res.setHeader('content-type','text/html');res.end(previous);return;}
  const open=openFeedback&&req.url==='/narayaneeyam/api/feedback';
  const request=new Request('https://gehariharan.com'+req.url,{method:req.method,headers:open?{...req.headers,origin:'https://gehariharan.com'}:req.headers,body:['GET','HEAD'].includes(req.method)?undefined:Buffer.concat(chunks)});
  let response=open?await feedback(request,env):await worker.fetch(request,env);
  if(override)response=await override(req,response)??response;
  res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try { await callback(`http://127.0.0.1:${server.address().port}/narayaneeyam`); }
 finally { await new Promise((resolve,reject)=>server.close(error=>error?reject(error):resolve())); }
}
let writesBefore=written;
await withLiveFixture(async base=>verifyLivePages(data,{base,retryDelayMs:0}));
assert.equal(written,writesBefore,'lock verification must not persist feedback');
const openPage6=renderChapter(data.chapters.find(c=>c.id===6),undefined,'/narayaneeyam/',true,data.chapters);
await withLiveFixture(async base=>verifyLivePages(data,{base,retryDelayMs:0}),{staleResponses:{'/narayaneeyam/':[renderIndex(data),renderIndex(data)],'/narayaneeyam/d006':[openPage6,openPage6,openPage6]}});
await withLiveFixture(async base=>assert.rejects(verifyLivePages(data,{base,retryDelayMs:0}),/did not converge for GET \/d006: HTTP 200 \(\/d006 is not locked\)/),{staleResponses:{'/narayaneeyam/d006':Array(6).fill(openPage6)}});
await withLiveFixture(async base=>assert.rejects(verifyLivePages(data,{base,retryDelayMs:0}),/\/d008 leaks chapter content/),{override:req=>req.url==='/narayaneeyam/d008'?new Response('This site is locked. content="noindex,nofollow" <section class="sloka">',{status:401,headers:{'cache-control':'no-store','x-robots-tag':'noindex, nofollow'}}):undefined});
await withLiveFixture(async base=>assert.rejects(verifyLivePages(data,{base,retryDelayMs:0}),/\/ is cacheable while locked/),{override:(req,response)=>req.url==='/narayaneeyam/'?new Response('This site is locked.',{status:401,headers:{'x-robots-tag':'noindex'}}):undefined});
const mediaPath='/narayaneeyam/'+Object.keys(data.assets)[0];
await withLiveFixture(async base=>assert.rejects(verifyLivePages(data,{base,retryDelayMs:0}),/returns content while locked/),{override:req=>req.url===mediaPath?new Response('image-bytes',{status:401,headers:{'cache-control':'no-store','x-robots-tag':'noindex'}}):undefined});
await withLiveFixture(async base=>assert.rejects(verifyLivePages(data,{base,retryDelayMs:0}),/GET \/api\/decisions\?daskam=\d+ is not locked/),{override:req=>req.url.startsWith('/narayaneeyam/api/decisions')?new Response('{"decisions":[]}',{status:200,headers:{'cache-control':'no-store','x-robots-tag':'noindex'}}):undefined});
await withLiveFixture(async base=>assert.rejects(verifyLivePages(data,{base,retryDelayMs:0}),/POST \/api\/feedback is not locked/),{override:req=>req.url==='/narayaneeyam/api/feedback'?new Response('',{status:201,headers:{'cache-control':'no-store','x-robots-tag':'noindex'}}):undefined});
writesBefore=written;
await withLiveFixture(async base=>assert.rejects(verifyLivePages(data,{base,retryDelayMs:0}),/did not converge for POST \/api\/feedback: HTTP 400 \(POST \/api\/feedback is not locked\)/),{openFeedback:true});
assert.equal(written,writesBefore,'lock verification must not persist feedback against an open worker');
const extended=structuredClone(data);const additional=structuredClone(extended.chapters.find(c=>c.id===8));additional.id=Math.max(...extended.chapters.map(c=>c.id))+1;additional.title=`Dasakam ${additional.id}`;extended.chapters.push(additional);
await withLiveFixture(async base=>verifyLivePages(extended,{base,retryDelayMs:0}));
console.log('Passed: anonymous live lock verifier accepts the locked Worker for every chapter, media and feedback, waits out a stale open deployment, and rejects open, leaking, cacheable or content-bearing locked responses.');

// Exact-checksum D077 v004 residual labels remain available before the chapter selection lands.
{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d077-v004-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  const residuals=[
   [5,'artifacts/d077/s005/landscape/candidate-v004.png','v004','207e9b01714ffe13f3ef33d4c5ab1089a1c82ab2609aa7e31ce222b89aa8dc68','Akrūra and Balarāma skin reads orange/copper at R−B 136.5 and 119.5 despite both patches below the numeric ceiling; Uddhava skin reads orange/copper at R−B 169. Akrūra retains three undisclosed short horizontal white forehead strokes, Balarāma an undisclosed white U, and Uddhava an undisclosed white stroke.'],
   [9,'artifacts/d077/s009/landscape/candidate-v004.png','v004','7a71ba6813bff6ad44341dcff9fe591d9e1500fe3b8eb42e7402ef07933c73be','Child and Tvaṣṭṛ skin reads orange/copper at R−B 150 and 147, above the ceiling; foreground adult at R−B 133.5 and woman at 140 are at or near tolerance, while the wider human palette leans copper.']
  ];
  for(const [sloka,file,version,sha256,flaw] of residuals){
   const fixture={daskam_id:77,plan_sha256:'225c38782583426835788e854e6ab5bf856314a0323fd8eb2fc053e5b32f717b',rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision skin-forehead-standing-rule-20261129: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 77/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}


// Exact-checksum D086 captain-accepted residual labels remain available before the chapter selection lands.
{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d086-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  const residuals=[
   [2,'artifacts/d086/s002/landscape/candidate-v007.png','v007','045d3995db97036717975bb194d4c9aaa39435c2ecc98201377cbb4af3fd6857','Balarama chest and Salva forearm read orange/copper: Balarama 30x30 patch at (175,425) has median RGB (237.5,148,91), R-B 146.5; Salva 30x30 forearm patch at (1110,370) has median RGB (196,101,39), R-B 157. Adult Krishna retains a short pale vertical forehead mark.'],
   [5,'artifacts/d086/s005/landscape/candidate-v006.png','v006','9eb9b494a34a04cc46a0d78070946ccd6472769f599e4ef99e87e42e369cd404','Adult Krishna retains a short pale vertical forehead streak after the second localized forehead correction.'],
   [11,'artifacts/d086/s011/landscape/candidate-v005.png','v005','bd39389a84e9c6a335af81d34b062d487a7bcb672ea0e230eb281a8495e82d24','Bhishma forearm at (650,635), 30x25 px, median RGB (204,117,46), R-B 158, and Yudhishthira cheek at (1080,365), 25x20 px, median RGB (216,123,3), R-B 213, read orange/copper; three foreground sages have sampled cheek R-B values 168, 155.5, and 164.']
  ];
  for(const [sloka,file,version,sha256,flaw] of residuals){
   const fixture={daskam_id:86,plan_sha256:'5584d5d78b9d12c35479e9442cc22054918aa47a7b3ba399f43b65fe07346f1a',rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision skin-forehead-standing-rule-20261129: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 86/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}

// Exact-checksum D081 captain-accepted residual labels remain available before the chapter selection lands.
{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d081-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  const residuals=[
   [1,"artifacts/d081/s001/landscape/candidate-v004.png","v004","1dfcf66caea53d9574978ebf8013cc2ab8c55a7bf60d993ffabdd1cb9cac7eb8","skin-forehead-standing-rule-20261129","Satyabhāmā’s cheek patch at x=420–439, y=300–319 has median RGB (202,109,39), R−B 163; her face and exposed arm read orange/copper."],
   [2,"artifacts/d081/s002/landscape/candidate-v004.png","v004","e60fd670672cd9c2186efaab3d7e32d89d7c4ccf4aa389fbb71aac496a152c9b","skin-forehead-standing-rule-20261129","A thin pale vertical streak on Krishna's forehead at x=535–541, y=162–176 is neither bare skin nor the contract's small U-shaped namam; Balarāma's torso patch at x=845–868, y=340–363 has median RGB (180,94,37), R−B 143 and reads copper/orange, not warm brown."],
   [3,"artifacts/d081/s003/landscape/candidate-v003.png","v003","e4f66985de7dd2c87d02f0214e17bb26d36644c987a27e3803e6b04a4c28c794","skin-forehead-standing-rule-20261129","Mitravindā’s cheek patch at x=700–713, y=305–318 has median RGB (181,101,42), R−B 139.5; her face and other exposed human skin read orange/copper in the full image."],
   [4,"artifacts/d081/s004/landscape/candidate-v004.png","v004","ba82d3e34584349f59814234f192f586dc4951b8e6d709a4009b87c52c3e5998","skin-forehead-standing-rule-20261129","Satyā’s skin-only cheek patch at x=128–147, y=415–434 has median RGB (207,117,42), R−B 165; her face reads orange/copper and exceeds the approximately 145 ceiling in the Nagnajiti character contract."],
   [9,"artifacts/d081/s009/landscape/candidate-v005.png","v005","dc25ce861520d84b7b0012bca8d80f7a99afe3a3037001e137783f9e9f0f6771","skin-forehead-standing-rule-20261129","Satyabhāmā’s skin-only cheek patch at native pixels (x=180,y=225,w=18,h=18) has median RGB (196,111,47), R−B 149; the clean cheek reads orange/copper and exceeds the warm-brown contract limit of about 145."]
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of residuals){
   const fixture={daskam_id:81,plan_sha256:"5945aa259f79ce6d3b910bf6cdf064d48337eb33595f6a03b74e3577dcb7d267",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,'Historical review material — not cleared for final publication. Captain-accepted residual per decision '+decision_id+': '+flaw+'.');
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp('Missing or stale visual inspection: 81/'+sloka+'/matte/'+version));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}


// Exact-checksum D085 captain-accepted residual labels remain available before the chapter selection lands.
{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d085-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  const residuals=[
   [2, "artifacts/d085/s002/landscape/candidate-v004.png", "v004", "3ba86174d70efe1e6a60a80d0da08712d460257ff7e6b452260c63805103c746", "skin-forehead-standing-rule-20261129", "Narada forearm skin-only patch at (180,450), 22×22 px, median RGB (195,101,41), R−B 153; the independent reviewer found the human skin visibly orange/copper rather than warm brown."],
   [3, "artifacts/d085/s003/landscape/candidate-v005.png", "v005", "c210dadd4013ff29eb0814a3dd74686e9936260f885d4324afd265580fa60141", "content-touchup-standing-rule-20261129", "Two repeated moustached attendant faces at x=1230–1300,y=215–290 and x=1550–1620,y=205–285; Bhima cheek patch at (256,282), 18×18 px, median RGB (200,108,49), R−B 151; Arjuna cheek patch at (470,268), 18×18 px, median RGB (202,106,44), R−B 158; Yudhishthira cheek patch at (1370,276), 18×18 px, median RGB (206,110,48), R−B 158. All three skin patches visibly read orange/copper."],
   [4, "artifacts/d085/s004/landscape/candidate-v004.png", "v004", "4ae7b433dd3d2d5f5cd72c5f4fbd6d71e595506e612db79332eea6da52b656c7", "skin-forehead-standing-rule-20261129", "Jarasandha torso skin-only patch at (1390,470), 20×20 px, median RGB (191,103,49), R−B 142; despite the near-limit measurement, the image visibly reads copper/orange rather than warm brown."],
   [6, "artifacts/d085/s006/landscape/candidate-v004.png", "v004", "b6c786cfa2ac5bb4fcae733d122c9165a6daa13ba885c8bbc775c022b648d914", "skin-forehead-standing-rule-20261129", "Seated elder torso skin-only patch at (450,330), 35×25 px, median RGB (208,112,34), R−B 174; visibly orange/copper."],
   [7, "artifacts/d085/s007/landscape/candidate-v004.png", "v004", "240f58adfa0425df0a4a85525727efaef7f062febfe3d7ac1347b749327fb58e", "skin-forehead-standing-rule-20261129", "Left-side guest torso skin-only patch at (320,330), 35×25 px, median RGB (247,168,80), R−B 167; visibly orange/copper."],
   [8, "artifacts/d085/s008/landscape/candidate-v004.png", "v004", "ba39e97466dc0054682e63706ca9a005b7eea28f5384bfbb7fe7729a3dbc44f1", "skin-forehead-standing-rule-20261129", "Shishupala upper-arm skin-only patch at (350,460), 35×25 px, median RGB (197,99,39), R−B 158; visibly orange/copper."],
   [11, "artifacts/d085/s011/landscape/candidate-v004.png", "v004", "87c0a0c71d0e7da5428a93f574fe2b4952218cf32616ed1571869f3f4053602b", "skin-forehead-standing-rule-20261129", "Krishna has a clear non-U white vertical forehead streak at x=253–258,y=120–134. Bhima upper-arm skin-only patch at (500,270), 40×40 px, median RGB (188,98,37), R−B 151, and Draupadi face patch at (800,195), 40×40 px, median RGB (200,108,49), R−B 151; both visibly orange/copper."],
  ];
  for(const [sloka,file,version,sha256,decision_id,flaw] of residuals){
   const fixture={daskam_id:85,plan_sha256:"e4af994b37ca554d89a8bbc50efbe8528189a4409a593a3c10cc714854d1083a",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 85/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}


// Exact-checksum D086 captain-accepted residual labels are registered before the chapter selection lands.
{
 const residuals = [[2, "artifacts/d086/s002/landscape/candidate-v007.png", "v007", "045d3995db97036717975bb194d4c9aaa39435c2ecc98201377cbb4af3fd6857", "skin-forehead-standing-rule-20261129", "Balarama chest and Salva forearm read orange/copper: Balarama 30x30 patch at (175,425) has median RGB (237.5,148,91), R-B 146.5; Salva 30x30 forearm patch at (1110,370) has median RGB (196,101,39), R-B 157. Adult Krishna retains a short pale vertical forehead mark."], [5, "artifacts/d086/s005/landscape/candidate-v006.png", "v006", "9eb9b494a34a04cc46a0d78070946ccd6472769f599e4ef99e87e42e369cd404", "skin-forehead-standing-rule-20261129", "Adult Krishna retains a short pale vertical forehead streak after the second localized forehead correction."], [11, "artifacts/d086/s011/landscape/candidate-v005.png", "v005", "bd39389a84e9c6a335af81d34b062d487a7bcb672ea0e230eb281a8495e82d24", "skin-forehead-standing-rule-20261129", "Bhishma forearm at (650,635), 30x25 px, median RGB (204,117,46), R-B 158, and Yudhishthira cheek at (1080,365), 25x20 px, median RGB (216,123,3), R-B 213, read orange/copper; three foreground sages have sampled cheek R-B values 168, 155.5, and 164."]];
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d086-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  for(const [sloka,file,version,sha256,decision_id,flaw] of residuals){
   const fixture={daskam_id:86,plan_sha256:"5584d5d78b9d12c35479e9442cc22054918aa47a7b3ba399f43b65fe07346f1a",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 86/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}

// Exact-checksum D087 captain-accepted residual labels are registered before the chapter selection lands.
{
 const residuals=[[1,"artifacts/d087/s001/landscape/candidate-v005.png","v005","31167ef3ae9591ed331831d6eec159d87a93e41d187d0ffd7e8754dcc7deed47","skin-forehead-standing-rule-20261129","Teacher forearm patch (190,380,24,24) has median RGB (217,120,42), R−B 175, and reads orange/copper; teacher has three clear undisclosed white horizontal forehead strokes at approximately (135,220)–(190,255)."],[2,"artifacts/d087/s002/landscape/candidate-v005.png","v005","424e282e21fb87d4b896bfa56c66b04f928ea1781569a29f0f39cb0b5bbdea27","skin-forehead-standing-rule-20261129","Kuchela arm patch (420,400,24,24) has median RGB (189,98,33), R−B 156, orange/copper; wife cheek patch (980,185,18,18) has median RGB (199,106,35), R−B 164, orange/copper."],[3,"artifacts/d087/s003/landscape/candidate-v005.png","v005","c01dd2ae6951808f1316faeee4255edb28adc2a56988a7de5f280d2fb8f573ca","skin-forehead-standing-rule-20261129","Kuchela torso patch (575,245,24,24) has median RGB (191.5,105,29), R−B 162.5, and visibly reads orange/copper."],[4,"artifacts/d087/s004/landscape/candidate-v005.png","v005","29ee1654a89a0d2970ab84c1a5cde10a23e7df8c0d049b0680458f06600f5cec","skin-forehead-standing-rule-20261129","Kuchela arm patch (420,300,24,24) has median RGB (195,95,27), R−B 168, and visibly reads orange/copper."],[5,"artifacts/d087/s005/landscape/candidate-v005.png","v005","f3b428764d1a590296c48e8c371f88c3b0047f744036e25128be9d56e47b1fcd","skin-forehead-standing-rule-20261129","Kuchela cheek patch (560,240,14,14) has median RGB (233.5,143,67.5), R−B 166, orange/copper; Rukmini cheek patch (240,225,14,14) has median RGB (239,135.5,45), R−B 194, orange/copper; Kuchela has three undisclosed white horizontal forehead strokes near (535,190)–(615,245); Rukmini has an undisclosed narrow vertical forehead stroke near (220,175)–(255,205)."],[6,"artifacts/d087/s006/landscape/candidate-v005.png","v005","ab64106b42547735405fd5df328952165745b8f622549ef4b783ea82b669051e","skin-forehead-standing-rule-20261129","Kuchela cheek patch (390,230,14,14) has median RGB (204,111,36), R−B 168, orange/copper; Rukmini cheek patch (1255,220,14,14) has median RGB (177,89,21), R−B 156, orange/copper; Krishna has a pale vertical forehead fleck at approximately (817,197)–(825,213); Rukmini has an undisclosed dark forehead dot/stroke at approximately (1255,165)–(1270,180)."],[8,"artifacts/d087/s008/landscape/candidate-v004.png","v004","b36462218105638e4d292eb546183e8795d159f3bc84f926e86a693a8077f6ba","skin-forehead-standing-rule-20261129","Kuchela torso patch x=497–534,y=432–459 has median RGB (191,109,47), median R−B 143, and reads orange/copper."],[9,"artifacts/d087/s009/landscape/candidate-v006.png","v006","d4a65bc7f9b1c9e52c388e8ae534d62f693c15cf57a8660f54d3f999b9626517","skin-forehead-standing-rule-20261129","Skin-only median R−B: Kuchela cheek 163 and upper arm 170; wife cheek 182; green-sari friend cheek 171; blue-sari friend cheek 178. All five figures read orange/copper."],[10,"artifacts/d087/s010/landscape/candidate-v004.png","v004","751af0e51736c9bf0d52d077433c6edcd243fd59844d67d59a473a5cfb7adeea","skin-forehead-standing-rule-20261129","Kuchela cheek patch x=538–555,y=278–293 has RGB (186.5,102.5,38), R−B 149, and upper-arm patch x=445–472,y=420–451 has RGB (190,104,40), R−B 149; both read orange/copper; shrine Krishna has a dark forehead fleck at x=1398–1415,y=270–284."]];
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d087-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  for(const [sloka,file,version,sha256,decision_id,flaw] of residuals){
   const fixture={daskam_id:87,plan_sha256:"88dee24d9fd6c2166ceda220ae5234a548ab001e45a8d6cfdf260c7518f50160",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 87/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}


// Exact-checksum D089 captain-accepted residual labels are registered before the chapter selection lands.
{
 const residuals=[
  [2, "artifacts/d089/s002/landscape/candidate-v005.png", "v005", "dfc58257905d5a6b4e06f007fff3198c739f82360a54698e44b7a5fbe4b5d914", "skin-forehead-standing-rule-20261129", "Vrikasura skin-only patch [750,270,45,45] median R-B=157 visibly reads orange/copper."],
  [3, "artifacts/d089/s003/landscape/candidate-v005.png", "v005", "4fb718c383eb43b922a918cbdacdb7398f4bba4f429611ae8cf1082d5c6c30e3", "skin-forehead-standing-rule-20261129", "Vrikasura skin-only patch [250,260,45,45] median R-B=141 reads orange/copper rather than warm brown."],
  [4, "artifacts/d089/s004/landscape/candidate-v008.png", "v008", "732ee9ac4ffcd6709e01ae40a53db6ae860e09aa8325c112505a8010341075f6", "skin-forehead-standing-rule-20261129", "Vrikasura skin-only patch [430,520,45,45] median R-B=159 visibly reads orange/copper."],
  [6, "artifacts/d089/s006/landscape/candidate-v005.png", "v005", "1d24e2b8f0f7b48c351a596b60c9ef88d72cc25275c3978b3b675d316c44650d", "skin-forehead-standing-rule-20261129", "Vrikasura skin-only patch [1290,450,45,45] median R-B=164; exposed skin reads orange/copper."],
  [7, "artifacts/d089/s007/landscape/candidate-v006.png", "v006", "656752928f89359e750f52422e168ea413eb84bf4ee3f7e3e06416ea3d98749b", "skin-forehead-standing-rule-20261129", "Bhrigu has three undeclared white horizontal forehead strokes near [463,615,23,15]; Brahma has a red dot and short pale stroke near [985,148,16,20]."],
  [8, "artifacts/d089/s008/landscape/candidate-v005.png", "v005", "1093ad1634006a786f79411bfc8e214baafcf218f5c035ed316b832a0c256f49", "skin-forehead-standing-rule-20261129", "Bhrigu skin-only patch [1040,320,45,45] median R-B=145 reads orange/copper; three undeclared white horizontal forehead strokes remain near [1105,103,21,13]."],
 ];
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d089-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  for(const [sloka,file,version,sha256,decision_id,flaw] of residuals){
   const fixture={daskam_id:89,plan_sha256:"0e2628b2e82018489598b633d54b8d1b291f573c316c628287844581e6f45c35",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 89/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}

// Exact-checksum D088 captain-accepted residual labels are registered before the chapter selection lands.
{
 const residuals=[
  [3, "artifacts/d088/s003/landscape/candidate-v004.png", "v004", "27a950a5c2af868836b566c718f75bee1c9f61ada6a73b95c975337f1375bdc2", "skin-forehead-standing-rule-20261129", "Shrutadeva skin-only patch at (1380,455), 24x24, has median R-B 146, exceeds the cap and visibly reads copper/orange"],
  [5, "artifacts/d088/s005/landscape/candidate-v003.png", "v003", "1551cf22f5889a353fcc3043607aa182083066354f44f8bc9c16874099ac6433", "content-touchup-standing-rule-20261129", "Arjuna's foreground foot at approximately x=720-855, y=850-910 has four distinct toes; Arjuna skin-only patch at (840,420), 24x24, has median R-B 132 and reads copper/orange, not warm brown"],
  [6, "artifacts/d088/s006/landscape/candidate-v006.png", "v006", "8fe866ac8e9153b54d560752defd3c90681f10e4ff1f3b145ba9a328d2f399d0", "skin-forehead-standing-rule-20261129", "Arjuna cheek skin-only patch x=520-539, y=185-204 has median RGB (191,106,39), R-B 152, and reads orange/copper; the family skin has the same orange cast"],
  [8, "artifacts/d088/s008/landscape/candidate-v008.png", "v008", "fba20a764d8f2bbde8529a2753293650628f11aff5440ee3fe484ff68a05fd91", "skin-forehead-standing-rule-20261129", "Arjuna cheek patch x=204-219, y=448-463 (median R-B 183) and Lakshmi cheek patch x=758-769, y=365-376 (median R-B 181) read orange rather than warm brown/golden-brown"],
  [9, "artifacts/d088/s009/landscape/candidate-v006.png", "v006", "b42b0e76b5f6e77a07541b146394d9ef9e160aff787efdc21e9f2f2bdcc55b1d", "skin-forehead-standing-rule-20261129", "Brahmin father skin-only patch at (150,350), 24x24, has median R-B 140 and visibly reads orange/copper rather than warm brown"],
  [10, "artifacts/d088/s010/landscape/candidate-v004.png", "v004", "328a90de71887874fa8debf77d7d310cc4660f3ac218c194a74168b73edaf606", "content-touchup-standing-rule-20261129", "Foreground Bhattathiri at approximately x=1100-1205, y=360-475 has dense curls, a smooth youthful face and no sacred-ash stripes, not his older, ash-marked, mostly shaved identity"],
  [11, "artifacts/d088/s011/landscape/candidate-v007.png", "v007", "76da1d7525df04b9f5a27f9433c83f85e5c23c62e902dea199e274214a3fe44c", "skin-forehead-standing-rule-20261129", "Narada skin-only patch at (230,430), 24x24, has median R-B 140 and reads orange/copper in the full frame"],
  [12, "artifacts/d088/s012/landscape/candidate-v005.png", "v005", "2052acb4321f5237308ba116721d6ce67f200c819cfa36247d11fb713b345ce3", "skin-forehead-standing-rule-20261129", "Yadava skin-only patch at (205,285), 24x24, has median R-B 149, exceeds the cap and visibly reads orange/copper"],
 ];
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d088-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  for(const [sloka,file,version,sha256,decision_id,flaw] of residuals){
   const fixture={daskam_id:88,plan_sha256:"a064b508dc324ff97c3a77d1183f7e64fc05cc6cb57b9a94d45b9d27f6f9141a",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 88/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}

// Exact-checksum D091 captain-accepted residual labels are registered before the chapter selection lands.
{
 const residuals=[
  [1, "artifacts/d091/s001/landscape/candidate-v006.png", "v006", "0117fec5bf796672864d1860875bd65b99143751fa898709cf400257e15c647f", "skin-forehead-standing-rule-20261129", "Bhattathiri skin-only patch at (330,300), 36x36, has median R-B 151, exceeds the cap and visibly reads orange/copper rather than warm brown"],
  [4, "artifacts/d091/s004/landscape/candidate-v005.png", "v005", "ea58e7517523ed91f46b5ea45c222cae94847e0ea84ad53b4911f5142b436065", "skin-forehead-standing-rule-20261129", "Three other devotees have undisclosed horizontal white forehead ash marks: the bun-haired devotee behind Bhattathiri at approximately x=245-290, y=270-295; the speaking bearded elder at approximately x=1090-1135, y=275-300; and the far-right devotee at approximately x=1450-1495, y=355-385"],
  [9, "artifacts/d091/s009/landscape/candidate-v003.png", "v003", "f05b80e6ffc82f0a0831db63b021f7f54be81f3dbbfd470b1adc954abb8ef405", "skin-forehead-standing-rule-20261129", "The elderly siddha-yogi at approximately x=210-255, y=350-385 and the white-haired seated sage at approximately x=1400-1450, y=435-470 have undisclosed horizontal white forehead stripes"],
 ];
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d091-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  for(const [sloka,file,version,sha256,decision_id,flaw] of residuals){
   const fixture={daskam_id:91,plan_sha256:"0b88fde72df85fcb24fedab9662b67256605d5c5f520e722ce5b21dea1cce918",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 91/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}

// Exact-checksum D090 captain-accepted residual labels are registered before the chapter selection lands.
{
 const residuals=[
  [1, "artifacts/d090/s001/landscape/candidate-v005.png", "v005", "002f9c85660df2eb42d5b077a8e2813722e782eadf61219ba3282a1ccd61aac6", "skin-forehead-standing-rule-20261129", "Brahma skin-only patch x=220–243, y=445–468 has median R−B 154 and reads copper-orange on Brahma's face and skin, above the 145 ceiling"],
  [2, "artifacts/d090/s002/landscape/candidate-v006.png", "v006", "3c457ae7738da88f08bc1acccc57fc18ab8ea1e642fa02e1985f26f7c729c533", "skin-forehead-standing-rule-20261129", "Brahma skin-only patch x=130–153, y=500–523 has median R−B 134 but visibly reads orange/copper in the face and body, not natural warm brown"],
  [5, "artifacts/d090/s005/landscape/candidate-v005.png", "v005", "e8c3fb3aa9c279a9b32feaaf49680371277466e99d396468cf13cc65b32cc050", "skin-forehead-standing-rule-20261129", "Monk face skin-only patch x=485–508, y=300–323 has median R−B 152 and reads copper-orange, above 145 and outside the warm-brown contract"],
  [6, "artifacts/d090/s006/landscape/candidate-v003.png", "v003", "8abd2ff1473d78ee5059c4175a59356290529eb10da7a9302c291951a0b0e3ae", "skin-forehead-standing-rule-20261129", "Shankara skin-only patch x=1300–1323, y=500–523 has median R−B 169 and visibly reads orange, above 145 and outside the warm-brown contract"],
  [7, "artifacts/d090/s007/landscape/candidate-v002.png", "v002", "b39eebeaecbbe7da81ff495fc5e4c855c0f9e59dda0611b0beda7076226e0a9b", "skin-forehead-standing-rule-20261129", "Brahma skin-only patch x=360–383, y=650–673 has median R−B 163 and reads orange/copper across the face and torso, above 145"],
  [8, "artifacts/d090/s008/landscape/candidate-v006.png", "v006", "8c78569beea99478b393504bb0fd21fbcc8ab41e97e5bded4784634e4ebb4a74", "skin-forehead-standing-rule-20261129", "Madhva skin-only patch x=900–923, y=220–243 has median R−B 162 and visibly reads orange rather than warm brown"],
  [11, "artifacts/d090/s011/landscape/candidate-v004.png", "v004", "84c38c47724d7876a164037ed0e933b825a10f67bf326d9f41a229adeae9e9a6", "plan-binding-gap-d090-s011-20261207", "Frozen plan lists the krishna-vrindavan-youth v002 contract in character_bible_refs but omits it from character_bible_bindings; the image itself passed independent exact-checksum review v2"],
 ];
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d090-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  for(const [sloka,file,version,sha256,decision_id,flaw] of residuals){
   const fixture={daskam_id:90,plan_sha256:"8c7719ab8b84e77e63921ed19722d4505174b1bef16adced54d4c22cfbe1a412",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 90/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}

// Exact-checksum D092 captain-accepted residual labels are registered before the chapter selection lands.
{
 const residuals=[
  [1, "artifacts/d092/s001/landscape/candidate-v005.png", "v005", "bf2161d47c38d7210f57afb066aaa75d2b3774e5794fda5a5a1469538dd5cf15", "skin-forehead-standing-rule-20261129", "Bhattathiri skin-only patch at (480,425), 20x20, has median R-B 138.5, near the cap, and his face and upper torso visibly read orange-copper rather than warm brown"],
  [3, "artifacts/d092/s003/landscape/candidate-v005.png", "v005", "d8b3d4cf1cf2ff39b2f33b5d359c5d4e346bb1eaefc935558edfd911f1f31ed7", "skin-forehead-standing-rule-20261129", "Bhattathiri cheek skin-only patch at (1115,430), 20x20, has median R-B 140, at the cap, and his face and torso visibly read orange-copper rather than warm brown"],
  [4, "artifacts/d092/s004/landscape/candidate-v006.png", "v006", "2fce1c38530d432d3f948a80c8f46f561ec746ebe5f607234d1999cc8ac7eccc", "skin-forehead-standing-rule-20261129", "Bhattathiri skin-only patch at (630,170), 20x20, has median R-B 150, exceeds the cap and his face and torso visibly read orange-copper"],
  [6, "artifacts/d092/s006/landscape/candidate-v004.png", "v004", "7fda12356a6ac72491788651d0b2e5ff2994175e6b39e9fbd2ff1a33ca540c32", "skin-forehead-standing-rule-20261129", "Bhattathiri skin-only patch at (455,230), 20x20, has median R-B 162, exceeds the cap, and his face and the other worshippers' exposed skin visibly read orange-copper"],
  [7, "artifacts/d092/s007/landscape/candidate-v004.png", "v004", "4e45317c5448e08d9d66847e6c118babda171d1108f9d7ab73405cb530b150a5", "skin-forehead-standing-rule-20261129", "The small standing Bhattathiri at approximately x=390-500, y=255-520 has a skin-only patch at (430,285), 12x12, with median R-B 152.5, exceeds the cap and visibly reads orange-copper"],
  [9, "artifacts/d092/s009/landscape/candidate-v003.png", "v003", "a57cb503a261df0ce207f91a3906f67d554e9db1faa2b015c03c7252fc12c56e", "skin-forehead-standing-rule-20261129", "Bhattathiri skin-only patch at (795,150), 20x20, has median R-B 170, well above the cap, and his face and torso visibly read orange-copper"],
  [10, "artifacts/d092/s010/landscape/candidate-v003.png", "v003", "c0d59ef42b92215b69e51bc641b68c953ac8f56b16d66da8363177b49f60c069", "skin-forehead-standing-rule-20261129", "Bhattathiri's skin measures R-B 143, above the amendment's ~140 limit, reading slightly copper"],
 ];
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d092-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  for(const [sloka,file,version,sha256,decision_id,flaw] of residuals){
   const fixture={daskam_id:92,plan_sha256:"735aeca16959eeb89e2825f51fe28c88bf19223ae23598687faeb93a870bd14d",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 92/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}

// Exact-checksum D093 captain-accepted residual labels are registered before the chapter selection lands.
{
 const residuals=[
  [3, "artifacts/d093/s003/landscape/candidate-v007.png", "v007", "fb522cd7961020ef621f2b1848ec5dd35b48976bce33d0c93ad06ca76dec418c", "skin-forehead-standing-rule-20261129", "Bhattathiri's skin reads orange/copper rather than warm brown: face cheek patch x=485–514, y=165–180 has median RGB (174,85,28), R−B 146; upper torso patch x=445–479, y=300–329 has median RGB (175,85,27), R−B 148"],
  [9, "artifacts/d093/s009/landscape/candidate-v004.png", "v004", "6d229707f42e1c22c0591dbeaa35b11419b71b6bb023d4d51692ab390d935dfd", "skin-forehead-standing-rule-20261129", "Narayana has a conspicuous undisclosed orange U-shaped forehead mark at approximately x=1008–1030, y=104–145; the supplied D027 Vishnu contract does not permit it"],
  [10, "artifacts/d093/s010/landscape/candidate-v004.png", "v004", "839c03d5a851a64714d2a731f47bdd7899257989237007bfe3b29205ecb06390", "skin-forehead-standing-rule-20261129", "Narayana has an undisclosed orange U-shaped forehead mark and dot at approximately x=565–598, y=83–142; his raised blessing palm at x=392–465, y=310–435 is bright coral-pink instead of the contracted matte indigo-blue"],
 ];
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d093-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  for(const [sloka,file,version,sha256,decision_id,flaw] of residuals){
   const fixture={daskam_id:93,plan_sha256:"e9936f5af256773da8ba6c65ac6f67ac76c7ecbeff874e3a3db906186c1b7500",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 93/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}

// Exact-checksum D093 captain-accepted plan-binding-gap labels (captain decision 2026-12-07) cover S006 and S007.
{
 const residuals=[
  [6, "artifacts/d093/s006/landscape/candidate-v004.png", "v004", "2eea2fd08babece3799cb3f2a6d0e9a9be4edbe8f2268b4f309ec2bc06041958", "plan-binding-gap-d093-s006-s007-20261207", "Frozen plan lists the d093-pingala character-v001 contract in character_bible_refs but omits it from character_bible_bindings; the image itself passed independent exact-checksum review v2"],
  [7, "artifacts/d093/s007/landscape/candidate-v006.png", "v006", "6564d68408b9fa48882ea3c547ee807fc06ebc3560ed6aebaab5c3bd3dde0874", "plan-binding-gap-d093-s006-s007-20261207", "Frozen plan lists the d093-child character-v001 contract in character_bible_refs but omits it from character_bible_bindings; the image itself passed independent exact-checksum review v2"],
 ];
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'narayaneeyam-d093-binding-residual-'));
 try{
  await fs.mkdir(path.join(root,'art/reviews'),{recursive:true});
  await Promise.all([
   ['art/reviews/historical-selection.json',{schema_version:1,images:[]}],
   ['art/reviews/visual-reviews.json',{schema_version:1,reviews:[]}],
   ['art/reviews/audit-index.json',{schema_version:1,images:[],findings:[]}]
  ].map(async([file,value])=>fs.writeFile(path.join(root,file),JSON.stringify(value))));
  for(const [sloka,file,version,sha256,decision_id,flaw] of residuals){
   const fixture={daskam_id:93,plan_sha256:"e9936f5af256773da8ba6c65ac6f67ac76c7ecbeff874e3a3db906186c1b7500",rows:[{n:sloka,matte:{role:'matte',file,version,sha256}}]};
   const exact=await validateSelections(root,[fixture]);
   const image=exact.images[0];
   assert.equal(reviewFor(exact,image).status,'historical');
   assert.equal(reviewFor(exact,image).label,`Historical review material — not cleared for final publication. Captain-accepted residual per decision ${decision_id}: ${flaw}.`);
   const mismatch=structuredClone(fixture);mismatch.rows[0].matte.sha256=sha256.replace(/^./,sha256[0]==='a'?'b':'a');
   await assert.rejects(validateSelections(root,[mismatch]),new RegExp(`Missing or stale visual inspection: 93/${sloka}/matte/${version}`));
  }
 }finally{await fs.rm(root,{recursive:true,force:true});}
}
