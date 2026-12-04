import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { loadSelections, selectedImages } from './selections.mjs';

export const reviewChecks = ['limbs_hands_feet', 'attachment_proportions', 'faces', 'duplication_fusion', 'text_artifacts', 'scene_style_continuity'];
export const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const hash = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const identity = image => JSON.stringify([image.chapter, image.sloka, image.role, image.file, image.version, image.sha256]);
const slot = image => `${image.chapter}/${image.sloka}/${image.role}/${image.version}`;
const historical = 'Historical review material — not cleared for final publication.';
const unauditedLabel = `${historical} Unreviewed: no commissioned visual audit covers this exact version.`;
const firstSentence = text => String(text || '').split(/(?<=\.)\s/)[0];
const livePublicationExceptions = [{
  selectionFile: 'd030-comparison-v017.json',
  plan_sha256: 'a09c8cfeea11a0e75df67ee527b8d5c08fa7da5e9600c57e73708e94a58f6041',
  revisionSelection: {
    file: 'artifacts/d030/s009/landscape/candidate-v014.png',
    version: 'v014',
    sha256: '289184b9cf0783a8deb35e00d5db4136af2e9e3789d2b39b4eaf2dbdac2c8c31'
  },
  chapter: 30,
  sloka: 6,
  role: 'matte',
  file: 'artifacts/d030/s006/landscape/candidate-v015.png',
  version: 'v015',
  sha256: '9f3e440d7869d3f001a0b1e3305890f7c245b76177e5adc5e2733b2d2bf83038'
}];
const captainAcceptedResiduals = [
  { chapter: 1, sloka: 1, role: 'matte', file: 'artifacts/d001/s001/landscape/candidate-v005.png', version: 'v005', sha256: '3e70521cb8441478b5c226dec3dfdfaacc9306df1ade5ad1b404cb4f72dcb9c7', plan_sha256: '70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'At full-image scale, bright polished gold architecture and glossy idol modelling remain more saturated, finely textured and metallic-looking than the required matte D001 S004/S008 painted-ochre mural treatment' },
  { chapter: 1, sloka: 2, role: 'matte', file: 'artifacts/d001/s002/landscape/candidate-v007.png', version: 'v007', sha256: '072859d99a740d048bbae47a0906b79f2104ccd02a8fb9293dd7e9e8b65cdecc', plan_sha256: '70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'Reflective glossy gold and high-contrast shrine/deity modelling still depart from the matte D001 mural style; the left devotee’s skin reads orange/copper at R−B 158' },
  { chapter: 1, sloka: 5, role: 'matte', file: 'artifacts/d001/s005/landscape/candidate-v007.png', version: 'v007', sha256: '4a2c8d2024781c2da3168b96a84c22b41936a8420b3f0c05d07d439860aaf516', plan_sha256: '70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'Bright specular gold on the halo and ornaments with a highly detailed glossy finish remains outside the matte D001 S004/S008 painted-ochre mural treatment' },
  { chapter: 1, sloka: 6, role: 'matte', file: 'artifacts/d001/s006/landscape/candidate-v005.png', version: 'v005', sha256: '7023ba9df7544cfe58497f5f315e4e8a25b602445370dfee8d3e286b030b2f23', plan_sha256: '70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'The seated devotee’s skin reads copper-orange at R−B 161, and saturated finely modelled shrine gold remains glossy/specular rather than the required matte D001 temple-mural ochre' },
  { chapter: 2, sloka: 2, role: 'matte', file: 'artifacts/d002/s002/landscape/candidate-v009.png', version: 'v009', sha256: 'e4f93b0316dca6dbda007956d2d0452989426b31f0a43276823c714db05fb284', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'After crown reduction the crown remains a jeweled ornamental form, about 53/72 px (0.74× face height), rather than the shared youthful-Krishna contract’s one simple low gold band.' },
  { chapter: 2, sloka: 3, role: 'matte', file: 'artifacts/d002/s003/landscape/candidate-v009.png', version: 'v009', sha256: 'e2f6f8815f0a46709b837f7ce0acdfd5c2f693e114e53c8bc7fe293d8f9a7127', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'After crown reduction the crown remains more ornate than the shared one-simple-low-band contract (about 53/73 px, 0.73× face height); the corrected blue palms retain slight shade variation from adjacent forearms (palm medians RGB (76,83,88) and (75,87,114), forearms (83,92,106) and (86,90,99)).' },
  { chapter: 2, sloka: 4, role: 'matte', file: 'artifacts/d002/s004/landscape/candidate-v008.png', version: 'v008', sha256: 'eae9a608e5436640d6d2c72ef677bcbf709875e265639b76e1cd7b89f81b780f', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Lakshmi cheek remains orange-reading, median RGB (213,119,34), R−B 179.' },
  { chapter: 2, sloka: 5, role: 'matte', file: 'artifacts/d002/s005/landscape/candidate-v009.png', version: 'v009', sha256: 'deea7db651af5cb0feabc188346ccca52d9178b0333060a4c3e2108175832ad7', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Lakshmi cheek remains orange-reading, median RGB (211,122,46), R−B 165.' },
  { chapter: 2, sloka: 6, role: 'matte', file: 'artifacts/d002/s006/landscape/candidate-v012.png', version: 'v012', sha256: 'b679525067bbf04c7af76afbf060529c544e3b264756be62c9caf635a192d5d3', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Singer face skin patch remains orange-reading, median RGB (198,105,36), R−B 162.' },
  { chapter: 2, sloka: 9, role: 'matte', file: 'artifacts/d002/s009/landscape/candidate-v010.png', version: 'v010', sha256: 'd72cb69af5d43449bf1466e8737112a3911b459f5e47d7a378629a8e1c41ab16', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Seeker chest skin patch remains orange-reading, median RGB (194,96,31), R−B 163.' },
  { chapter: 2, sloka: 10, role: 'matte', file: 'artifacts/d002/s010/landscape/candidate-v012.png', version: 'v012', sha256: '7ff2f4e24db6a1c5b9ac5834fdd54641b65706df5a83ce23da05fa1deb413cc8', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Bhattathiri torso remains orange/copper-reading, median RGB (191,96,28), R−B 163.' },
  { chapter: 24, sloka: 1, role: 'matte', file: 'artifacts/d024/s001/landscape/candidate-v005.png', version: 'v005', sha256: '654aef23f482325426fcb43b2ca46282d209f4af6c71667ac284ea9231027083', plan_sha256: 'ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1', decision_id: 'skin-forehead-standing-rule-20261129', flaw: "Hiraṇyakaśipu's skin reads copper-orange (R−B 166)" },
  { chapter: 24, sloka: 2, role: 'matte', file: 'artifacts/d024/s002/landscape/candidate-v006.png', version: 'v006', sha256: 'c035ff130f606d2b576dbe624c825dd543355b6a4a53526517d82f2f01459668', plan_sha256: 'ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1', decision_id: 'skin-forehead-standing-rule-20261129', flaw: "Hiraṇyakaśipu's skin reads copper-orange (R−B 160)" },
  { chapter: 24, sloka: 4, role: 'matte', file: 'artifacts/d024/s004/landscape/candidate-v005.png', version: 'v005', sha256: '3e789ad909a61092472b13146515a840f6a686bc9875949663da5601c3647687', plan_sha256: 'ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1', decision_id: 'skin-forehead-standing-rule-20261129', flaw: "Nārada's skin reads copper-orange (R−B 153)" },
  { chapter: 24, sloka: 8, role: 'matte', file: 'artifacts/d024/s008/landscape/candidate-v004.png', version: 'v004', sha256: 'dedebc390c5370ad053be1a081618f389641b63c31d262c2f5af96925dab8ac5', plan_sha256: 'ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Visible skin on Prahlāda and listeners reads orange/copper (Prahlāda cheek R−B 156, upper arm 145, palm 146; left listener arm 147; right listener back 154)' },
  { chapter: 24, sloka: 9, role: 'matte', file: 'artifacts/d024/s009/landscape/candidate-v004.png', version: 'v004', sha256: '9f73fe06fea470e6edd5bf9f4ad7c7013643dfd59cdbc666abf8f3102f25aaa8', plan_sha256: 'ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Prahlada\'s skin reads copper-orange (R-B about 150)' },
  { chapter: 54, sloka: 7, role: 'matte', file: 'artifacts/d054/s007/landscape/candidate-v018.png', version: 'v018', sha256: '6d9fe65bf87e8404910d1011fcaa10b5ba5887fde6aac37740ac240d85969fad', plan_sha256: '49261fbee4c5e4b24a46a0f505e733c79ae576cf30897ac51ffb43aedbb74eac', decision_id: 'forehead-marks-call', flaw: 'faint non-U forehead stroke on Krishna' },
  { chapter: 53, sloka: 3, role: 'matte', file: 'artifacts/d053/s003/landscape/candidate-v020.png', version: 'v020', sha256: 'cee07c4d6c1c6e571addd70e4b2458f0b48d56a29568e61a4215e0c18cb8f929', plan_sha256: '1876e55287312db942041d77948ce3f470f1267f7e1a4b10e512739f7a9f5a7f', decision_id: 'forehead-marks-call', flaw: 'faint U mark on a companion cowherd boy' },
  { chapter: 56, sloka: 2, role: 'matte', file: 'artifacts/d056/s002/landscape/candidate-v012.png', version: 'v012', sha256: '34e81e135b1dd5ef5aba72ba28e98fa012aaf1962bd77d421280c382997d2037', plan_sha256: 'a9019066aea9a7a81836772079b0b1c2d040be377485a24e350d88d40fc2c53b', decision_id: 'd056-s2-call', flaw: 'clap shown with a gap between the palms' },
  { chapter: 55, sloka: 10, role: 'matte', file: 'artifacts/d055/s010/landscape/candidate-v011.png', version: 'v011', sha256: 'c243add38038aac9386b578e034462d4699998f6c64b193808d5b9d6918a681c', plan_sha256: '61c0235c3c25944e5dc0d9c3234b9c8b9010ed61b42b8cfbb17f00f57c634176', decision_id: 'd055-s10-final-call', flaw: "witnesses' (sage, deva) skin reads orange-leaning above the warm-brown guide" },
  { chapter: 51, sloka: 6, role: 'matte', file: 'artifacts/d051/s006/landscape/candidate-v016.png', version: 'v016', sha256: 'e81aa739eb8f117a3fd350e5b5bab391a016a2f3555ce00e9362bdf0ce41a84b', plan_sha256: 'da4f1ee31e99156c8638f1774f74bd83213a8cb39942b77235c57ea4d2d855ca', decision_id: 'd051-s6-call', flaw: 'small ochre forehead stroke on Krishna' },
  { chapter: 55, sloka: 3, role: 'matte', file: 'artifacts/d055/s003/landscape/candidate-v005.png', version: 'v005', sha256: 'a2ebc835f4f223baf228956a89477c2926c91326da2589c6fa6248664e828c3e', plan_sha256: '61c0235c3c25944e5dc0d9c3234b9c8b9010ed61b42b8cfbb17f00f57c634176', decision_id: 'd055-final-call', flaw: 'side-view foot, fifth toe not visible' },
  { chapter: 52, sloka: 3, role: 'matte', file: 'artifacts/d052/s003/landscape/candidate-v006.png', version: 'v006', sha256: '0664a92e3d2bf21392563a03dd9881ec5866af023a4d7bdae596929a243f75fc', plan_sha256: '0dc978e70d589b58a5c52e4f82cd5524ce147bd8c280b1370d62b577c66552a0', decision_id: 'd052-final-call', flaw: 'faint forehead mark on Krishna' },
  { chapter: 52, sloka: 7, role: 'matte', file: 'artifacts/d052/s007/landscape/candidate-v004.png', version: 'v004', sha256: 'fe77f96f800dd833645043af00a5ae1ee3cf6c4a7015a0e4fd7751d347c929b1', plan_sha256: '0dc978e70d589b58a5c52e4f82cd5524ce147bd8c280b1370d62b577c66552a0', decision_id: 'd052-final-call', flaw: 'richer ornament on the divine form' },
  { chapter: 52, sloka: 1, role: 'matte', file: 'artifacts/d052/s001/landscape/candidate-v017.png', version: 'v017', sha256: '45d8b96419bac085120aeb0f2fdd2331fd2727f68e139d409e4489298f0aa763', plan_sha256: '0dc978e70d589b58a5c52e4f82cd5524ce147bd8c280b1370d62b577c66552a0', decision_id: 'd052-s001-call', flaw: 'Brahma skin tone too orange for his rose-ochre contract' },
  { chapter: 52, sloka: 10, role: 'matte', file: 'artifacts/d052/s010/landscape/candidate-v010.png', version: 'v010', sha256: 'b53dc52052dbfcfa22819ec236c2198a844ecb4cc33e3131ab5a5cdcaed6fc40', plan_sha256: '0dc978e70d589b58a5c52e4f82cd5524ce147bd8c280b1370d62b577c66552a0', decision_id: 'd052-s10-call', flaw: "small orange fleck at Krishna's temple under the headband, and Brahma's complexion reads orange rather than rose-ochre" },
  { chapter: 53, sloka: 10, role: 'matte', file: 'artifacts/d053/s010/landscape/candidate-v013.png', version: 'v013', sha256: 'ad79c45f307de44af872cc661a4243bce5cb1e4ef009bd7a84a83cbc8580e90c', plan_sha256: '1876e55287312db942041d77948ce3f470f1267f7e1a4b10e512739f7a9f5a7f', decision_id: 'd053-s10-last-call', flaw: 'four-toed feet on Balarama and Krishna, warm-orange skin' },
  { chapter: 94, sloka: 4, role: 'matte', file: 'artifacts/d094/s004/landscape/candidate-v005.png', version: 'v005', sha256: '5a7ada4a8b8d95cddb3d3475b28910647699b1edc7e70316230489fa2fe0ccd9', plan_sha256: '124a40cd8e415b2e672f894285d3a4ed89fffd212a815022fd53e1aef9cf7253', decision_id: 'd094-s4-captain-pick', flaw: "Bhattathiri's skin reads copper-orange, Brahma wears tall jewel-set crowns with heavy ornaments and small U marks on his three foreheads, and Bhagwan's tiered crown is oversized" },
  { chapter: 17, sloka: 1, role: 'matte', file: 'artifacts/d017/s001/landscape/candidate-v006.png', version: 'v006', sha256: 'ec84bdf3a0292385e8927c2aaeb881cb8e26dca51d689f1297f814a9385d0fa9', plan_sha256: '923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807', decision_id: 'd017-orange-stanzas-call', flaw: "Suruchi's skin reads orange/copper and Suniti's is above the warm-brown limit" },
  { chapter: 17, sloka: 2, role: 'matte', file: 'artifacts/d017/s002/landscape/candidate-v006.png', version: 'v006', sha256: '049220838ffe363dc4b54d95a79a557c8e4c51c56fb8e195e4ff88041797fa5e', plan_sha256: '923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807', decision_id: 'd017-orange-stanzas-call', flaw: "Suruchi's and Uttanapada's skin reads orange/copper" },
  { chapter: 17, sloka: 5, role: 'matte', file: 'artifacts/d017/s005/landscape/candidate-v005.png', version: 'v005', sha256: '8c92196ac93a5d1565c079f8cc7a030f738ee199637cbbd0033c8fd9a3fe76d5', plan_sha256: '923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807', decision_id: 'd017-orange-stanzas-call', flaw: "Dhruva's skin reads orange/copper and he has a white U-shaped forehead mark; raised-foot toe count is ambiguous" },
  { chapter: 17, sloka: 6, role: 'matte', file: 'artifacts/d017/s006/landscape/candidate-v003.png', version: 'v003', sha256: '4e7c74d0d24591cb83800be4866389a91d4031035ed7336e6b27342f0bc9c2fd', plan_sha256: '923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807', decision_id: 'd017-orange-stanzas-call', flaw: "Dhruva's skin reads orange/copper" },
  { chapter: 17, sloka: 7, role: 'matte', file: 'artifacts/d017/s007/landscape/candidate-v003.png', version: 'v003', sha256: 'bfd47bd5f3435feee99f301c3fa607b21057d45aa4d66394ee103bf0b81c7d82', plan_sha256: '923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807', decision_id: 'd017-orange-stanzas-call', flaw: 'the planned Garuda is absent from the scene' },
  { chapter: 17, sloka: 8, role: 'matte', file: 'artifacts/d017/s008/landscape/candidate-v005.png', version: 'v005', sha256: '231ae188ee83e0c686e9189830765d7238aa4028b3c1f2fd59098b3a9fcdd16c', plan_sha256: '923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'a pale vertical stroke on Narayana\'s forehead' },
  { chapter: 17, sloka: 10, role: 'matte', file: 'artifacts/d017/s010/landscape/candidate-v003.png', version: 'v003', sha256: '844c1342200f35fabddbbaeac1d6c07ff44399702f4b331637b7dc79ed39399a', plan_sha256: '923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807', decision_id: 'd017-orange-stanzas-call', flaw: "Dhruva's skin reads orange/copper and Kubera has a red forehead mark" },
  { chapter: 16, sloka: 1, role: 'matte', file: 'artifacts/d016/s001/landscape/candidate-v005.png', version: 'v005', sha256: '3833e1ddc499f1d22e007b9c0a7ae4bcbec269e4acacdcbd97d4865d09729308', plan_sha256: '80bd702b43a31b67ecc9ea873c0c1cd606a1353c68e4c4789a6a7d41d67a980f', decision_id: 'd016-orange-stanzas-call', flaw: "Daksha's and Prasuti's skin reads orange/copper; Daksha's open-hand digit count is uncertain" },
  { chapter: 16, sloka: 8, role: 'matte', file: 'artifacts/d016/s008/landscape/candidate-v004.png', version: 'v004', sha256: '86b536c324aca952c0f0e2e8a4fdb3692d1d4045ac140fd3cc87fbb55a8190ff', plan_sha256: '80bd702b43a31b67ecc9ea873c0c1cd606a1353c68e4c4789a6a7d41d67a980f', decision_id: 'd016-orange-stanzas-call', flaw: "Indra's and Urvashi's skin reads orange/copper; the vision link to Krishna is less explicit than planned" },
  { chapter: 16, sloka: 9, role: 'matte', file: 'artifacts/d016/s009/landscape/candidate-v005.png', version: 'v005', sha256: 'b65e9f036bc1392f791668050d2827c353caf3ee138c98d56db9209d1d18ead4', plan_sha256: '80bd702b43a31b67ecc9ea873c0c1cd606a1353c68e4c4789a6a7d41d67a980f', decision_id: 'd016-orange-stanzas-call', flaw: "Sati's and Daksha's skin reads orange/copper, especially Sati's" },
  { chapter: 16, sloka: 10, role: 'matte', file: 'artifacts/d016/s010/landscape/candidate-v003.png', version: 'v003', sha256: 'fafe7aced43f9e4045a2eb845de4cd366b293eb72bdc20c3803b880a3c9d70d7', plan_sha256: '80bd702b43a31b67ecc9ea873c0c1cd606a1353c68e4c4789a6a7d41d67a980f', decision_id: 'd016-orange-stanzas-call', flaw: "the priest's skin reads orange/copper" },
  { chapter: 15, sloka: 2, role: 'matte', file: 'artifacts/d015/s002/landscape/candidate-v004.png', version: 'v004', sha256: '9f7b579d5887f606886500d96fbd8b31b13243fb6013477d3a3436592f496b13', plan_sha256: '6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e', decision_id: 'd015-orange-call', flaw: "Devahuti's skin reads orange" },
  { chapter: 15, sloka: 3, role: 'matte', file: 'artifacts/d015/s003/landscape/candidate-v004.png', version: 'v004', sha256: '60a0332aaaf3ce7f218e0c2839fe15ac60f48bd59d04c0f5ccb33639b9ce6801', plan_sha256: '6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e', decision_id: 'd015-orange-call', flaw: "Devahuti's skin reads orange" },
  { chapter: 15, sloka: 4, role: 'matte', file: 'artifacts/d015/s004/landscape/candidate-v004.png', version: 'v004', sha256: '530f718d9fb5218c4fd87f899018a897b5c452b0f41560b9fc5488e7d1228858', plan_sha256: '6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e', decision_id: 'd015-orange-call', flaw: "Devahuti's skin reads copper; Vishnu wears a tall tiered crown and a white/red forehead mark; Devahuti's joined thumbs overlap" },
  { chapter: 15, sloka: 5, role: 'matte', file: 'artifacts/d015/s005/landscape/candidate-v003.png', version: 'v003', sha256: 'ba418b044289095405e31ae080b3c882079f3883737dfe9cacd66129dea470ff', plan_sha256: '6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e', decision_id: 'd015-orange-call', flaw: 'Krishna wears a tall tiered crown' },
  { chapter: 15, sloka: 8, role: 'matte', file: 'artifacts/d015/s008/landscape/candidate-v003.png', version: 'v003', sha256: 'bff34bcda31df56c64f577c6cd6e732aea5d8b71ef8de77f83868db5bf80e6f2', plan_sha256: '6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e', decision_id: 'd015-orange-call', flaw: 'the planned return path is missing and Krishna wears a tall tiered crown' },
  { chapter: 15, sloka: 9, role: 'matte', file: 'artifacts/d015/s009/landscape/candidate-v003.png', version: 'v003', sha256: '0b31b8021fb857775d816d14ec3d2636d16ca69078882e70ee0372abf2ffcfdb', plan_sha256: '6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e', decision_id: 'd015-orange-call', flaw: 'Devahuti\'s skin reads orange/copper and she wears a bindi' },
  { chapter: 15, sloka: 10, role: 'matte', file: 'artifacts/d015/s010/landscape/candidate-v003.png', version: 'v003', sha256: '88b793d4b0776d18e3389357100c4107669732d352fa64e5611a54457145af01', plan_sha256: '6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e', decision_id: 'd015-orange-call', flaw: 'Krishna has a small pale fleck below his U namam and wears a tall tiered crown' },
  { chapter: 15, sloka: 1, role: 'matte', file: 'artifacts/d015/s001/landscape/candidate-v010.png', version: 'v010', sha256: '8102bec4089873b15966a8a7eb13292d756fec5ed0a4466ce730d50713fd604d', plan_sha256: '6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e', decision_id: 'skin-forehead-standing-rule-20261129', flaw: "Devahuti's skin reads orange" },
  { chapter: 18, sloka: 9, role: 'matte', file: 'artifacts/d018/s009/landscape/candidate-v004.png', version: 'v004', sha256: 'b73ee1c0b7b9a9acf4b3d22882848eff7db33c15029baa48ed92dc692e03d5e2', plan_sha256: 'a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'a pale vertical streak on Vishnu\'s forehead' },
  { chapter: 18, sloka: 8, role: 'matte', file: 'artifacts/d018/s008/landscape/candidate-v003.png', version: 'v003', sha256: '2586270bae41a0b5ec1f4b6000f8149427447e381af3961db3dcda29f356ce5c', plan_sha256: 'a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'a pale vertical mark on Brahma\'s forehead' },
  { chapter: 18, sloka: 10, role: 'matte', file: 'artifacts/d018/s010/landscape/candidate-v004.png', version: 'v004', sha256: '869c3667491400c8b2705ae8a57eab2321ef46763127111e629549573b61ba57', plan_sha256: 'a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083', decision_id: 'skin-forehead-standing-rule-20261129', flaw: "a pale-gold vertical stroke on Prthu's forehead" },
  { chapter: 18, sloka: 5, role: 'matte', file: 'artifacts/d018/s005/landscape/candidate-v006.png', version: 'v006', sha256: '45178092cb474f997217f681bd93abc7c5ac8dcecb6f643f5aea22adc08ef997', plan_sha256: 'a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083', decision_id: 'content-touchup-standing-rule-20261129', flaw: "Prithu's far foot shows four toes; skin reads slightly warm" },
  { chapter: 19, sloka: 7, role: 'matte', file: 'artifacts/d019/s007/landscape/candidate-v004.png', version: 'v004', sha256: 'eb3f73100a10f231a723ac123e17cf004417683cdf3a34269c3757d613ba5e13', plan_sha256: '63ec5ff0632705851f044f19bef91717fce0a480a706a8c69cb6f3de992643e7', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'a small mark on Vishnu\'s forehead' },
  { chapter: 19, sloka: 5, role: 'matte', file: 'artifacts/d019/s005/landscape/candidate-v006.png', version: 'v006', sha256: '53689dcc0801e023037926b510f7b606e71fbace56ebb3f39c8e756b4b028997', plan_sha256: '63ec5ff0632705851f044f19bef91717fce0a480a706a8c69cb6f3de992643e7', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'Narada\'s open teaching hand shows three fingers and a thumb; skin reads warm' },
  { chapter: 19, sloka: 9, role: 'matte', file: 'artifacts/d019/s009/landscape/candidate-v005.png', version: 'v005', sha256: '0217f14179acd513b6a0ede6d6e0db51a3d916533f320e4c32a459bbcf459d47', plan_sha256: '63ec5ff0632705851f044f19bef91717fce0a480a706a8c69cb6f3de992643e7', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'the fire burns on open ground apart from the obstructing trees; Marisha\'s skin reads orange' },
  { chapter: 19, sloka: 10, role: 'matte', file: 'artifacts/d019/s010/landscape/candidate-v004.png', version: 'v004', sha256: 'fed17655080329b455f2797a5443711ca24a43d3271247c79b2c89a5f7166ff3', plan_sha256: '63ec5ff0632705851f044f19bef91717fce0a480a706a8c69cb6f3de992643e7', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'skin reads orange on the Prachetas, infant Daksha and Narada; a small forehead mark' },
  { chapter: 20, sloka: 1, role: 'matte', file: 'artifacts/d020/s001/landscape/candidate-v005.png', version: 'v005', sha256: '7d6a2d2d67fdf93a06b18007deabb22056cc3cb32f4b420517eeb7224aeb69ec', plan_sha256: '52744e444ae4cf1debd0e8f10e85cc0751b12996e382d1445c208b13988bbc41', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'skin reads orange' },
  { chapter: 20, sloka: 4, role: 'matte', file: 'artifacts/d020/s004/landscape/candidate-v006.png', version: 'v006', sha256: 'f08a51b85fc7801e172e6da922da52056a3e24182be5022065d687fc9d48915e', plan_sha256: '52744e444ae4cf1debd0e8f10e85cc0751b12996e382d1445c208b13988bbc41', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'Nabhi and Merudevi\'s departure toward the hermitage is not clearly shown; skin reads orange' },
  { chapter: 21, sloka: 5, role: 'matte', file: 'artifacts/d021/s005/landscape/candidate-v004.png', version: 'v004', sha256: '0d7bb8d415f158995a92f70940084046f40b19d2ac0896c40cc7e661cb66b096', plan_sha256: 'cfde5f611ae1de18d40f765ef8b7792e7580cb9f7f05494abef1ff19f062ad7c', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Manu\'s skin reads orange' },
  { chapter: 21, sloka: 12, role: 'matte', file: 'artifacts/d021/s012/landscape/candidate-v004.png', version: 'v004', sha256: 'a85ef0b380e11655ae1f3df6ddca945214a4b7f998777b92b1e601e21cad1b6b', plan_sha256: 'cfde5f611ae1de18d40f765ef8b7792e7580cb9f7f05494abef1ff19f062ad7c', decision_id: 'skin-forehead-standing-rule-20261129', flaw: "skin reads orange on Bhattathiri and the naga women; an orange U-shaped mark on the Lord's forehead" },
  { chapter: 22, sloka: 2, role: 'matte', file: 'artifacts/d022/s002/landscape/candidate-v004.png', version: 'v004', sha256: '7336072249fd3ecf3a5d103d0e9ce1f2c69af4f06507ff9349b99658cca4ee24', plan_sha256: 'c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb', decision_id: 'skin-forehead-standing-rule-20261129', flaw: "dark dot on the companion's forehead, skin R-B about 144-148" },
  { chapter: 22, sloka: 4, role: 'matte', file: 'artifacts/d022/s004/landscape/candidate-v005.png', version: 'v005', sha256: '7e12053b6af48da72801856d32bea4190ee4bb4ffb3cce93bffd3e09489fe0de', plan_sha256: 'c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb', decision_id: 'skin-forehead-standing-rule-20261129', flaw: "small pink forehead fleck on one attendant (the right attendant's far-foot toes overlap at this size; no wrong count was found)" },
  { chapter: 22, sloka: 6, role: 'matte', file: 'artifacts/d022/s006/landscape/candidate-v002.png', version: 'v002', sha256: 'eadb3941e4586cebe18599f2f9b9d1adefcd71daf4a593a553a08127c6bf59b5', plan_sha256: 'c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Vishnuduta forehead mark and copper-orange Yama messenger skin R-B 147' },
  { chapter: 22, sloka: 7, role: 'matte', file: 'artifacts/d022/s007/landscape/candidate-v003.png', version: 'v003', sha256: 'e2d39a48f2600a2be7ff8b3f1ede14863850e300026d60ea06622b56718c6294', plan_sha256: 'c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'copper-orange devotee skin R-B about 140' },
  { chapter: 22, sloka: 9, role: 'matte', file: 'artifacts/d022/s009/landscape/candidate-v004.png', version: 'v004', sha256: 'e0204318a8f8cd119fa3ac294bc304fd1ea485277a7c5f35ff4618e91bfde768', plan_sha256: 'c5ef6218623c60c8f9e424c40441bb115a5aad86fa2a70f8b5a5b5af2050edbb', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'orange-copper Yama skin R-B 150-154; small forehead fleck on the attendant' },
  { chapter: 23, sloka: 1, role: 'matte', file: 'artifacts/d023/s001/landscape/candidate-v005.png', version: 'v005', sha256: '493298a014578c7fe340edd7dbf2a8d6a5811a7b3f0ac10b1b4b10ab852d4b1d', plan_sha256: 'c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Daksha and Asikni\'s skin reads copper-orange (Daksha R-B 168); orange U-shaped mark on Vishnu\'s forehead' },
  { chapter: 23, sloka: 2, role: 'matte', file: 'artifacts/d023/s002/landscape/candidate-v003.png', version: 'v003', sha256: 'ecd1194812d245a0a7365875f545cfd4f8516366f992be83d98eeeb7ce7745d8', plan_sha256: 'c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'the elder sage\'s skin reads pale beige (R-B 74)' },
  { chapter: 23, sloka: 4, role: 'matte', file: 'artifacts/d023/s004/landscape/candidate-v006.png', version: 'v006', sha256: 'f4043706240de9b12a0129a8a0c7d80eed7a13aea203c0ac761eaa2bddd1c686', plan_sha256: 'c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Chitraketu\'s skin reads copper-orange (R-B 149)' },
  { chapter: 23, sloka: 5, role: 'matte', file: 'artifacts/d023/s005/landscape/candidate-v005.png', version: 'v005', sha256: '2b71736dd4d228d0bf75fd6ab7cf79a48a0ba7c7439c1447461a88a2ef2751f6', plan_sha256: 'c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Chitraketu, Narada and Angirasa skin reads copper-orange (R-B 169-176); white U-shaped forehead marks on Narada and Angirasa' },
  { chapter: 23, sloka: 6, role: 'matte', file: 'artifacts/d023/s006/landscape/candidate-v006.png', version: 'v006', sha256: 'fc1cb693babb26790a31d2308d1c841bf389580f37af804213beb7cb8ddc1969', plan_sha256: 'c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Chitraketu and Narada skin reads copper-orange (R-B 151-156)' },
  { chapter: 23, sloka: 7, role: 'matte', file: 'artifacts/d023/s007/landscape/candidate-v008.png', version: 'v008', sha256: '31993ac74af3999194a0fe82988c55a318c3edf0ceca93397a1856b8f2fc1fbb', plan_sha256: 'c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Chitraketu\'s skin reads copper-orange (R-B 173)' },
  { chapter: 23, sloka: 8, role: 'matte', file: 'artifacts/d023/s008/landscape/candidate-v005.png', version: 'v005', sha256: '84ad47ae61fb14efef3d74e7138a616b300db15acec4131da0f7031be38be507', plan_sha256: 'c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Chitraketu and apsaras skin reads copper-orange (R-B 153-159)' },
  { chapter: 23, sloka: 9, role: 'matte', file: 'artifacts/d023/s009/landscape/candidate-v005.png', version: 'v005', sha256: 'a0cfdeba87ea4c8a08db79e3f921768f7f14173851f543a3da2e4d17275cb4ad', plan_sha256: 'c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Uma\'s skin reads copper-orange (R-B 159); forehead strokes and fleck on Shiva and a dot on Uma' },
  { chapter: 23, sloka: 10, role: 'matte', file: 'artifacts/d023/s010/landscape/candidate-v005.png', version: 'v005', sha256: '5029ee738054f1b490371945a1c9334f53083effb2774fb17f5969938c16e0d9', plan_sha256: 'c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Indra\'s skin reads copper-orange (R-B 180); oversized white U-shaped mark on Vritrasura\'s forehead' },
  { chapter: 23, sloka: 11, role: 'matte', file: 'artifacts/d023/s011/landscape/candidate-v005.png', version: 'v005', sha256: 'f329898b875855a1ca672db5a6bf89eb69324e15ffb0bfd20c32c2f013ab7209', plan_sha256: 'c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Diti, Indra and Marut skin reads copper-orange (R-B 156-161)' },
  { chapter: 25, sloka: 1, role: 'matte', file: 'artifacts/d025/s001/landscape/candidate-v003.png', version: 'v003', sha256: 'b958d961334d2337f850ab1f25c076561b483cb5b715ce597d8e95ef419eb156', plan_sha256: '3990440c027bec4bc261fe7dd504c7b4340bb1acded670dd62fe7c47a18f6651', decision_id: 'content-touchup-standing-rule-20261129', flaw: "Brahma's central head wears a tall tiered crown beyond his contract" },
  { chapter: 25, sloka: 2, role: 'matte', file: 'artifacts/d025/s002/landscape/candidate-v003.png', version: 'v003', sha256: '51da086f1b0e1db0cd77bd6da4078ada676ca22f58bec3ec3d60c6a17c85b0c5', plan_sha256: '3990440c027bec4bc261fe7dd504c7b4340bb1acded670dd62fe7c47a18f6651', decision_id: 'content-touchup-standing-rule-20261129', flaw: "Hiranyakashipu's raised chest hand shows three fingers and a thumb" },
  { chapter: 25, sloka: 3, role: 'matte', file: 'artifacts/d025/s003/landscape/candidate-v005.png', version: 'v005', sha256: '8d4a8b541947ddd59143dd2d84f11ae79f96dffc3687cb33405c1b2a76a3002c', plan_sha256: '3990440c027bec4bc261fe7dd504c7b4340bb1acded670dd62fe7c47a18f6651', decision_id: 'skin-forehead-standing-rule-20261129', flaw: "Narasimha's face and upper body read copper-orange (R-B 177)" },
  { chapter: 25, sloka: 6, role: 'matte', file: 'artifacts/d025/s006/landscape/candidate-v007.png', version: 'v007', sha256: '1892620648f43e363005a878d1be3fcee1498b97c0af106346a95bf6ca940ade', plan_sha256: '3990440c027bec4bc261fe7dd504c7b4340bb1acded670dd62fe7c47a18f6651', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Narasimha and Hiranyakashipu skin reads copper-orange (Narasimha R-B 161)' },
  { chapter: 25, sloka: 8, role: 'matte', file: 'artifacts/d025/s008/landscape/candidate-v006.png', version: 'v006', sha256: 'f9c068e3ccb3fa79aa1a798c8055bb42e372e98441409071ab8bbb8552fa54ae', plan_sha256: '3990440c027bec4bc261fe7dd504c7b4340bb1acded670dd62fe7c47a18f6651', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'a deva witness\'s face reads orange-ochre (R-B 153)' },
  { chapter: 25, sloka: 10, role: 'matte', file: 'artifacts/d025/s010/landscape/candidate-v008.png', version: 'v008', sha256: '349eca1027fee5b3d47dfe90e4d93cd101ceba8b5e74dac60899c8c03de779bc', plan_sha256: '3990440c027bec4bc261fe7dd504c7b4340bb1acded670dd62fe7c47a18f6651', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Narasimha, Prahlada and Indra skin reads copper-orange (R-B 148-160)' },
  { chapter: 26, sloka: 1, role: 'matte', file: 'artifacts/d026/s001/landscape/candidate-v005.png', version: 'v005', sha256: '9b3386be75c026dd58a9ea0145cbf44e0fa9a5fbf8b7da8eff2a2799fdf3890b', plan_sha256: '4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'Both King feet show four visible toe ends rather than five after the final touch-up; skin also reads copper-orange (King R-B 147, Agastya R-B 137), accepted under the skin and forehead standing rule as well' },
  { chapter: 26, sloka: 5, role: 'matte', file: 'artifacts/d026/s005/landscape/candidate-v002.png', version: 'v002', sha256: '42fefce91a02607c876425899bf7c977ea1708fb685ee1cbae57b0982135c55a', plan_sha256: '4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'Gajendra shows three tusks: two separately outlined far-side tusks plus the near tusk; the final native touch-up attempt produced no image, so the best existing version v002 is kept' },
  { chapter: 26, sloka: 9, role: 'matte', file: 'artifacts/d026/s009/landscape/candidate-v006.png', version: 'v006', sha256: 'dcc3a03e3b490a7270e266eecc7fa484af180107466050bebfc67ed50157940f', plan_sha256: '4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Gandharva and Gajendra skin reads copper-orange (R-B 140 and 142); Vishnu skin is saturated cobalt blue (sample RGB 24,82,159.5), brighter than muted indigo' },
  { chapter: 26, sloka: 10, role: 'matte', file: 'artifacts/d026/s010/landscape/candidate-v006.png', version: 'v006', sha256: '8e1448d159fca6c0929a75f81655d231a2d160a473817564d1256b5e3690b0fd', plan_sha256: '4b39d5186816bf38fe573a4f6da6fa039f614f7d0421d85a2c811c94974bbae6', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'An undisclosed white U-shaped namam remains on Vishnu’s forehead at approximately x=807–836, y=142–164' },
  { chapter: 59, sloka: 1, role: 'matte', file: 'artifacts/d059/s001/landscape/candidate-v006.png', version: 'v006', sha256: 'df4b4ebc716e39e67ecd37e0e28ac4490f0e5f30c4d8c6522e0a783b746f2a4e', plan_sha256: '3219f4b4754fcb04ada8d5a100ce95040b878119407127875f04f1779ef05c55', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Central gopika forearm reads copper-orange (R−B 174)' },
  { chapter: 59, sloka: 2, role: 'matte', file: 'artifacts/d059/s002/landscape/candidate-v005.png', version: 'v005', sha256: 'f854a0908083e28490dd131cce15a6685458045695c2b6b684bd3b3ddb7ad3c0', plan_sha256: '3219f4b4754fcb04ada8d5a100ce95040b878119407127875f04f1779ef05c55', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Foreground gopika forearm reads copper-orange (R−B 162)' },
  { chapter: 59, sloka: 5, role: 'matte', file: 'artifacts/d059/s005/landscape/candidate-v003.png', version: 'v003', sha256: '20d924edbfb494b71db291adbb0484e62368efe469fc39a6b02f93232dcced40', plan_sha256: '3219f4b4754fcb04ada8d5a100ce95040b878119407127875f04f1779ef05c55', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Left apsara has a forehead streak' },
  { chapter: 59, sloka: 7, role: 'matte', file: 'artifacts/d059/s007/landscape/candidate-v005.png', version: 'v005', sha256: '2f2824ceaa0c41bd8e5279d3f053d183fd36e08acb4fc2e07f7b8e819b2b3196', plan_sha256: '3219f4b4754fcb04ada8d5a100ce95040b878119407127875f04f1779ef05c55', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Apsara arm reads copper-orange (R−B 192) and two non-U forehead marks remain' },
  { chapter: 59, sloka: 10, role: 'matte', file: 'artifacts/d059/s010/landscape/candidate-v005.png', version: 'v005', sha256: 'ebff0f7b29a9c4eea92bf2394299b29e92588a44a9cebe450d90c64936d966b3', plan_sha256: '3219f4b4754fcb04ada8d5a100ce95040b878119407127875f04f1779ef05c55', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Bhattathiri upper arm reads copper-orange (R−B 149)' },
  { chapter: 60, sloka: 3, role: 'matte', file: 'artifacts/d060/s003/landscape/candidate-v005.png', version: 'v005', sha256: '93e3646f8ee8a67211ee334d4a8079a6c2c68dd4f8760fbc9f7abc18a727fc7f', plan_sha256: '93bdf024cf17260c62a5c0c3e5674c7b237a2d28a883107e47cb889bec13e679', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'gopika skin reads copper-orange (R-B 148-154)' },
  { chapter: 60, sloka: 6, role: 'matte', file: 'artifacts/d060/s006/landscape/candidate-v004.png', version: 'v004', sha256: '94332bdf3ed2c3aaa6157632f975e4a273dbcc98c8576ebe46dff06c8ede7979', plan_sha256: '93bdf024cf17260c62a5c0c3e5674c7b237a2d28a883107e47cb889bec13e679', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'a gopika forearm reads copper-orange (R-B 170)' },
  { chapter: 60, sloka: 11, role: 'matte', file: 'artifacts/d060/s011/landscape/candidate-v003.png', version: 'v003', sha256: '9a2b7de5177f889ebfe418fd1062d87f0a9cb12c7f07d19e97a2acaab255dfe2', plan_sha256: '93bdf024cf17260c62a5c0c3e5674c7b237a2d28a883107e47cb889bec13e679', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'Krishna\'s raised rear foot shows four toes' },
  { chapter: 61, sloka: 1, role: 'matte', file: 'artifacts/d061/s001/landscape/candidate-v004.png', version: 'v004', sha256: 'c4eeb23d5d9a064600c1db0e1871eaf94dc390757eb0537692bf0dfb00e2eea9', plan_sha256: '164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'The boys’ visibly orange/copper skin violates the warm-brown contract; independent skin-only patches measure R−B 149, 145 and 144.' },
  { chapter: 61, sloka: 3, role: 'matte', file: 'artifacts/d061/s003/landscape/candidate-v003.png', version: 'v003', sha256: 'abdee1346d9c6eec42a6283b552a71a5f13e51ee6a41a5b770e651d03b7a090d', plan_sha256: '164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'The central priest has three undeclared white horizontal tripundra strokes at approximately x=930–985, y=155–195.' },
  { chapter: 61, sloka: 5, role: 'matte', file: 'artifacts/d061/s005/landscape/candidate-v002.png', version: 'v002', sha256: 'ed9d231cc87195659c74bd73066cc980a8ad392add7324abe4e1731093fd01cb', plan_sha256: '164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'A small dark bindi-like dot remains on the red-sari doorway gopika’s forehead at approximately x=1505–1530, y=155–190.' },
  { chapter: 61, sloka: 6, role: 'matte', file: 'artifacts/d061/s006/landscape/candidate-v004.png', version: 'v004', sha256: 'bcfb2356204a2b6017ec0b0c314cdaa58bddfdd03a5416ba690930dc9577ac4c', plan_sha256: '164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Human skin remains visibly orange/copper: men measure R−B 146–147 and wives measure R−B 159–160.' },
  { chapter: 61, sloka: 8, role: 'matte', file: 'artifacts/d061/s008/landscape/candidate-v005.png', version: 'v005', sha256: '82031fdabe7e8001fb387c5c28ecb52e7ea67575dac9b27e6982a88dc8ab02ae', plan_sha256: '164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'The wife has an undeclared short orange forehead stroke at approximately x=745–780, y=235–270.' },
  { chapter: 68, sloka: 9, role: 'matte', file: 'artifacts/d068/s009/landscape/candidate-v004.png', version: 'v004', sha256: 'b631244e22761dd2786cfac938385dd6393ee6cf2c90008656b8671c8a63202d', plan_sha256: '9f3bd9b046dafcbf3726dd573434073f258e6f928a935d347c5233f63640f7a4', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Gopika face patches at (240,325) and (1090,305) have R-B medians 149 and 164.5, above the warm-brown ceiling and visibly orange/copper; repair allowance is spent.' },
  { chapter: 68, sloka: 10, role: 'matte', file: 'artifacts/d068/s010/landscape/candidate-v004.png', version: 'v004', sha256: '2fe460efd2430710491b3135cf14b8fca03f55696b5a89c78838409c89b9a637', plan_sha256: '9f3bd9b046dafcbf3726dd573434073f258e6f928a935d347c5233f63640f7a4', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Gopika face patches at (475,180), (1170,150), and (985,455) have R-B medians 160, 154, and 160.5, visibly orange/copper; repair allowance is spent.' },
  { chapter: 69, sloka: 1, role: "matte", file: "artifacts/d069/s001/landscape/candidate-v004.png", version: "v004", sha256: "601ba2497a08e677db4d036732e30342bb6cbecfe8680974203a4ee5a3a98ff9", plan_sha256: "9c30e63fb34d2ed95235b7a0198399ee4f93e12e88f78538e2cf37b283d26d45", decision_id: "skin-forehead-standing-rule-20261129", flaw: "Gopi skin-only patch at (305,235) has median R−B 147 and reads orange-copper; Krishna has a slanted non-U forehead stroke at (846,135)." },
  { chapter: 69, sloka: 4, role: "matte", file: "artifacts/d069/s004/landscape/candidate-v006.png", version: "v006", sha256: "a48cf57c58eb576528c5d913c23804206e7448e188fb3f6d0b75c619315f664b", plan_sha256: "9c30e63fb34d2ed95235b7a0198399ee4f93e12e88f78538e2cf37b283d26d45", decision_id: "skin-forehead-standing-rule-20261129", flaw: "Gopi skin broadly reads orange/copper (11×11 skin-only patch medians R−B 141, 145, 131 and 146; one exceeds 145); undisclosed gopi forehead marks remain at (500–506,219–224), (1059–1064,156–160), and (1376–1380,242–246). Independent review C confirms hand placement, anatomy and digits pass; repair budget is spent." },
  { chapter: 69, sloka: 7, role: "matte", file: "artifacts/d069/s007/landscape/candidate-v002.png", version: "v002", sha256: "c1bb6594fcc54676c5ba9cb5f60287b2eac8e7c6188032797e6f29d26ea3128f", plan_sha256: "9c30e63fb34d2ed95235b7a0198399ee4f93e12e88f78538e2cf37b283d26d45", decision_id: "skin-forehead-standing-rule-20261129", flaw: "Krishna has an extra yellow forehead fleck separate from the allowed U-shaped mark, at about x=738-744, y=290-296, after the authorized repair allowance." },
  { chapter: 69, sloka: 8, role: "matte", file: "artifacts/d069/s008/landscape/candidate-v003.png", version: "v003", sha256: "b610d55e312e08005dcf143ef1c2eeff6f4f14443dd86721581f40e082efd8fb", plan_sha256: "9c30e63fb34d2ed95235b7a0198399ee4f93e12e88f78538e2cf37b283d26d45", decision_id: "skin-forehead-standing-rule-20261129", flaw: "Krishna has a curved non-U forehead stroke at approximately x=300–314, y=138–152 after the authorized repair allowance." },
  { chapter: 71, sloka: 4, role: 'matte', file: "artifacts/d071/s004/landscape/candidate-v005.png", version: "v005", sha256: "8d1a5882887e53c3d6ec6ffe20f8d6f2496a28233aa51472b5e13af0e863a95d", plan_sha256: "e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1", decision_id: "content-touchup-standing-rule-20261129", flaw: "The selected image omits the plan-required return beat; the final localized attempt turned Keśī back but detached the hoof held by Krishna, so v005 remains the best connected-action version." },
  { chapter: 71, sloka: 6, role: 'matte', file: "artifacts/d071/s006/landscape/candidate-v005.png", version: "v005", sha256: "abbb81dfddddb59fecb09c135cb4c13fe26a3bcc0966a6a905433118b133bb88", plan_sha256: "e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1", decision_id: "skin-forehead-standing-rule-20261129", flaw: "The central deva’s exposed skin reads pale beige/peach rather than warm brown; independent review E measured median RGB (158,106,69), R−B 89 on a cheek patch." },
  { chapter: 71, sloka: 9, role: 'matte', file: "artifacts/d071/s009/landscape/candidate-v004.png", version: "v004", sha256: "53d3a279760e87089bbba6cdb7e5378b4d3bd55476681e7515db9159a2db1ed6", plan_sha256: "e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1", decision_id: "skin-forehead-standing-rule-20261129", flaw: "Vyomāsura’s skin reads copper-orange, with independent skin-only medians R−B 153 at the cheek and 155 at the upper arm." },
  {"chapter":70,"sloka":1,"role":"matte","file":"artifacts/d070/s001/landscape/candidate-v003.png","version":"v003","sha256":"9d1f2592cf2793956aedabfa0ab38c916debcd1fdea92918df05dd130097495f","plan_sha256":"fd3d215d85f0eac1862d49a5d62ba3106baa297a4195bcd94197f0f68fb0af55","decision_id":"content-touchup-standing-rule-20261129","flaw":"Human skin reads saturated orange/copper: median R−B is 142 on Nanda’s chest, 136 on a cowherd forearm and 138 on a cowherd face. Three prominent women appear although the stanza-1 plan lists Krishna, Nandagopan, Gopas and Sudarshana. Independent review G saw no forehead fleck."},
  {"chapter":70,"sloka":2,"role":"matte","file":"artifacts/d070/s002/landscape/candidate-v005.png","version":"v005","sha256":"298b328720db9be5bdea8235b3cf5d5ebb2aa9a966ed0ca7ce4cd16f093c115a","plan_sha256":"fd3d215d85f0eac1862d49a5d62ba3106baa297a4195bcd94197f0f68fb0af55","decision_id":"skin-forehead-standing-rule-20261129","flaw":"A separate white curved forehead stroke is visible on the emerging Sudarshana at approximately x=766–791,y=216–232; it is not disclosed by the plan or Sudarshana contract."},
  {"chapter":70,"sloka":3,"role":"matte","file":"artifacts/d070/s003/landscape/candidate-v003.png","version":"v003","sha256":"d0a63495e20ac21c63069128891a59b55a08741487625a09e25947ef4955c2f3","plan_sha256":"fd3d215d85f0eac1862d49a5d62ba3106baa297a4195bcd94197f0f68fb0af55","decision_id":"skin-forehead-standing-rule-20261129","flaw":"One small orange forehead stroke appears on Sudarshana at approximately x=1048–1067,y=147–165 and is not disclosed by the plan or his contract."},
  {"chapter":70,"sloka":4,"role":"matte","file":"artifacts/d070/s004/landscape/candidate-v003.png","version":"v003","sha256":"9961c7b6c6160bd8d6f95aa4bf8e1ea4339dd5716e640c07866752261779a2f1","plan_sha256":"fd3d215d85f0eac1862d49a5d62ba3106baa297a4195bcd94197f0f68fb0af55","decision_id":"skin-forehead-standing-rule-20261129","flaw":"One orange non-U forehead stroke is visible on Krishna at approximately x=727–742,y=157–174; the plan permits only a bare forehead or small traditional U-shaped namam."},
  {"chapter":70,"sloka":5,"role":"matte","file":"artifacts/d070/s005/landscape/candidate-v002.png","version":"v002","sha256":"19464d03f0a53755cd8a68674bde886d1f2b2b357ca523f3605bbf0e7889f77c","plan_sha256":"fd3d215d85f0eac1862d49a5d62ba3106baa297a4195bcd94197f0f68fb0af55","decision_id":"skin-forehead-standing-rule-20261129","flaw":"Three small dark forehead flecks remain on the distant Gopikas at approximately x=1210–1222,y=137–150; x=1333–1345,y=110–123; and x=1485–1497,y=75–88."},
  {"chapter":70,"sloka":9,"role":"matte","file":"artifacts/d070/s009/landscape/candidate-v005.png","version":"v005","sha256":"2daaace9e853503e19732b039ecce15b17cc3c794b434f8122608c0baceae182","plan_sha256":"fd3d215d85f0eac1862d49a5d62ba3106baa297a4195bcd94197f0f68fb0af55","decision_id":"content-touchup-standing-rule-20261129","flaw":"Each of the three Devas at approximately candidate pixels x=1015–1450, y=8–100 wears a tall stacked, highly ornamented gold crown; the repeated tiered headpieces read as elaborate palace-like regalia, beyond the Devas contract's modest crowns."},
  {"chapter":74,"sloka":1,"role":"matte","file":"artifacts/d074/s001/landscape/candidate-v007.png","version":"v007","sha256":"01ead955e5d3b62a877334f799128e26e53615a9ba66e3ad86c992ea1df61b7b","plan_sha256":"db5b9ba5a57340c81a6e8d5c280d111916e061c14fd0308166eda86f582f408c","decision_id":"skin-forehead-standing-rule-20261129","flaw":"Independent Review C measured companion exposed-arm skin patches R−B 149.5 and 147; enlarged patches read orange/copper above the warm-brown limit."},
  {"chapter":74,"sloka":2,"role":"matte","file":"artifacts/d074/s002/landscape/candidate-v005.png","version":"v005","sha256":"a811121c9bc322a348ab0246560f9cb2147f21e69001117bb3f5a8281be39cc2","plan_sha256":"db5b9ba5a57340c81a6e8d5c280d111916e061c14fd0308166eda86f582f408c","decision_id":"skin-forehead-standing-rule-20261129","flaw":"Leftmost woman cheek skin-only patch median R−B 149, above warm-brown limit; selected version retains a copper reading."},
  {"chapter":74,"sloka":3,"role":"matte","file":"artifacts/d074/s003/landscape/candidate-v006.png","version":"v006","sha256":"07b7131de8c655f125f987abbeef131d8cd55cd89ffa3204ee01fb1808a1f3e4","plan_sha256":"db5b9ba5a57340c81a6e8d5c280d111916e061c14fd0308166eda86f582f408c","decision_id":"skin-forehead-standing-rule-20261129","flaw":"Washerman torso skin-only patch median R−B 156, above warm-brown limit; independent reviewer found orange/copper skin."},
  {"chapter":74,"sloka":7,"role":"matte","file":"artifacts/d074/s007/landscape/candidate-v006.png","version":"v006","sha256":"fddbe777659324823341d7b18a9ca9af8596860fbe2b38a63431350c2e31d16e","plan_sha256":"db5b9ba5a57340c81a6e8d5c280d111916e061c14fd0308166eda86f582f408c","decision_id":"skin-forehead-standing-rule-20261129","flaw":"Independent Review C measured Devaki’s cheek skin-only patch at (1490,310,20,20) as R−B 153, visibly orange/copper above the warm-brown limit; Kubja’s arm patch measured R−B 136 and reads warm brown."},
  {"chapter":74,"sloka":9,"role":"matte","file":"artifacts/d074/s009/landscape/candidate-v008.png","version":"v008","sha256":"0cede8aa2ac7ec0404b0ed1ebe2d8f666808e611f171b94d07a31a1eb2b480b3","plan_sha256":"db5b9ba5a57340c81a6e8d5c280d111916e061c14fd0308166eda86f582f408c","decision_id":"skin-forehead-standing-rule-20261129","flaw":"Independent Review C measured Kamsa’s chest at R−B 154 and a guard chest at 143 plus arm at 145; the exposed skin reads orange/copper, with Kamsa above the warm-brown limit."},
  {"chapter":74,"sloka":10,"role":"matte","file":"artifacts/d074/s010/landscape/candidate-v007.png","version":"v007","sha256":"c60fcc6ee704548063979af3a9184de5bd52f4f075a4e726bfeed87be14ee584","plan_sha256":"db5b9ba5a57340c81a6e8d5c280d111916e061c14fd0308166eda86f582f408c","decision_id":"skin-forehead-standing-rule-20261129","flaw":"Shridama cheek skin-only patch at (270,320,20,20) has measured median R−B 153 and reads orange/copper above the warm-brown limit."},
];
function publicationExceptionLabel(exception) {
  return `${historical} Captain-directed D030 S009-only revision retains the exact live S006 ${exception.version} candidate (SHA-256 ${exception.sha256}) per captain decision d030-s006-leave-as-is-s009-priority to leave S006 as is for now; whether Brahma should appear in S006 remains an open captain question; its latest independent review finds the central crown inset and plaque, so it remains not art-approved.`;
}
function captainAcceptedResidualLabel(exception) {
  return `${historical} Captain-accepted residual per decision ${exception.decision_id}: ${exception.flaw}.`;
}
function auditLabel(audit, findings) {
  const notes = audit.finding_ids.map(id => {
    const finding = findings.get(id);
    if (!finding) throw new Error(`Unknown audit finding ${id}`);
    return `${finding.category}: ${firstSentence(finding.observed)}`;
  });
  return `${historical} Commissioned audit outcome for this exact version: ${audit.outcome}.${notes.length ? ` Findings: ${notes.join(' ')}` : ''}`;
}
const inspectedLabel = 'Visually inspected candidate — not art approval.';
function localPath(root, file) {
  if (!nonempty(file) || path.isAbsolute(file) || file.includes('\\') || file.split('/').includes('..')) throw new Error(`Invalid review path: ${file}`);
  return path.join(root, file);
}
async function readJson(root, file) { return JSON.parse(await fs.readFile(localPath(root, file), 'utf8')); }

// This validates recorded evidence and byte bindings. It cannot determine visual correctness.
export async function validateSelections(root, batches, options = {}) {
  batches ??= await loadSelections(root);
  const batchPlanHashes = new Map();
  for (const batch of batches) for (const image of selectedImages([batch])) batchPlanHashes.set(identity(image), batch.plan_sha256);
  const publicationExceptions = batches.flatMap(batch => (batch.publication_exceptions || []).map(exception => ({
    ...exception,
    selectionFile: batch.selectionFile,
    chapter: batch.daskam_id ?? batch.daskam,
    plan_sha256: batch.plan_sha256,
    revisionSelection: batch.rows.find(row => row.n === 9)?.matte
  })));
  return validateImages(root, selectedImages(batches), { ...options, publicationExceptions, batchPlanHashes });
}

// Approval clears exact candidate bytes; its lead/alternate display role is irrelevant.
export async function validateApprovalCandidate(root, candidate) {
  const { reviews } = await readJson(root, 'art/reviews/visual-reviews.json');
  const exact = review => ['chapter', 'sloka', 'file', 'version', 'sha256'].every(key => review[key] === candidate[key]);
  const roles = ['matte', 'alternate'].filter(role => Array.isArray(reviews) && reviews.some(review => review.role === role && exact(review)));
  return validateImages(root, (roles.length ? roles : ['matte']).map(role => ({ ...candidate, role })), { final: true });
}

async function validateImages(root, images, { final = false, publicationExceptions = [], batchPlanHashes = new Map() } = {}) {
  const frozen = await readJson(root, 'art/reviews/historical-selection.json');
  const records = await readJson(root, 'art/reviews/visual-reviews.json');
  const audits = await readJson(root, 'art/reviews/audit-index.json');
  if (frozen.schema_version !== 1 || !Array.isArray(frozen.images) || records.schema_version !== 1 || !Array.isArray(records.reviews) || audits.schema_version !== 1 || !Array.isArray(audits.images) || !Array.isArray(audits.findings)) throw new Error('Invalid image review collection');
  const legacy = new Set(frozen.images.map(identity));
  const auditFindings = new Map(audits.findings.map(finding => [finding.id, finding]));
  const audited = new Map(audits.images.map(audit => [identity({ ...audit, role: audit.role === 'lead' ? 'matte' : audit.role, file: null }), audit]));
  const reviews = new Map();
  for (const review of records.reviews) {
    const key = identity(review);
    if (reviews.has(key)) throw new Error(`Duplicate review: ${slot(review)}`);
    reviews.set(key, review);
  }
  const results = new Map(), seen = new Set();
  for (const image of images) {
    const key = identity(image), where = slot(image);
    if (!Number.isInteger(image.chapter) || image.chapter < 1 || !Number.isInteger(image.sloka) || image.sloka < 1 || !nonempty(image.version) || !hash(image.sha256)) throw new Error(`Invalid selected image: ${where}`);
    localPath(root, image.file);
    if (seen.has(where)) throw new Error(`Duplicate selected image: ${where}`);
    seen.add(where);
    const exception = !final && publicationExceptions.find(item => {
      const allowed = livePublicationExceptions.find(known => known.selectionFile === item.selectionFile);
      return allowed && item.plan_sha256 === allowed.plan_sha256
        && ['file', 'version', 'sha256'].every(key => item.revisionSelection?.[key] === allowed.revisionSelection[key])
        && ['chapter', 'sloka', 'role', 'file', 'version', 'sha256'].every(key => item[key] === allowed[key])
        && ['chapter', 'sloka', 'role', 'file', 'version', 'sha256'].every(key => image[key] === allowed[key]);
    });
    if (exception) {
      results.set(key, { status: 'historical', label: publicationExceptionLabel(exception) });
      continue;
    }
    const residual = !final && captainAcceptedResiduals.find(known =>
      batchPlanHashes.get(key) === known.plan_sha256
      && ['chapter', 'sloka', 'role', 'file', 'version', 'sha256'].every(field => image[field] === known[field])
    );
    if (residual) {
      results.set(key, { status: 'historical', label: captainAcceptedResidualLabel(residual) });
      continue;
    }
    if (!final && legacy.has(key)) {
      const audit = audited.get(identity({ ...image, file: null }));
      results.set(key, { status: 'historical', label: audit ? auditLabel(audit, auditFindings) : unauditedLabel });
      continue;
    }
    if (final && sha256(await fs.readFile(localPath(root, image.file))) !== image.sha256) throw new Error(`Selection checksum mismatch for final clearance: ${where}`);
    const review = reviews.get(key);
    if (!review) throw new Error(`Missing or stale visual inspection: ${where} ${image.file}`);
    if (review.outcome !== 'pass' || !Array.isArray(review.findings) || review.findings.length) throw new Error(`Unresolved defects or uncertainty: ${where}`);
    if (!nonempty(review.reviewer) || !nonempty(review.inspected_at) || !Number.isFinite(Date.parse(review.inspected_at)) || Date.parse(review.inspected_at) > Date.now() || review.method !== 'individual-native-resolution' || !nonempty(review.anatomy_basis)) throw new Error(`Missing reviewer/inspection evidence: ${where}`);
    for (const check of reviewChecks) {
      if (review.checks?.[check]?.status !== 'pass' || !nonempty(review.checks[check].observations)) throw new Error(`Incomplete visual rubric ${check}: ${where}`);
    }
    const planPath = `art/plans/d${String(image.chapter).padStart(3, '0')}.json`;
    const plan = await readJson(root, planPath);
    const scene = plan.stanzas.find(stanza => stanza.n === image.sloka);
    if (!scene) throw new Error(`Missing scene contract: ${where}`);
    const seriesRef = plan.series_bible_ref;
    if (seriesRef !== undefined && (typeof seriesRef !== 'string' || !/^art\/bible\/series-amendment-v\d{3}\.json$/.test(seriesRef))) throw new Error(`Invalid versioned series amendment reference: ${where}`);
    if (seriesRef) {
      const amendment = await readJson(root, seriesRef);
      if (amendment.id !== path.basename(seriesRef, '.json')) throw new Error(`Series amendment id does not match ${seriesRef}: ${where}`);
    }
    const characterBindings = plan.character_bible_bindings ?? {};
    if (!characterBindings || typeof characterBindings !== 'object' || Array.isArray(characterBindings)) throw new Error(`Invalid versioned character contract bindings: ${where}`);
    for (const [id, file] of Object.entries(characterBindings)) {
      if (!/^art\/bible\/characters\/[a-z0-9-]+\/character-v\d{3}\.json$/.test(file)) throw new Error(`Invalid versioned character contract reference for ${id}: ${where}`);
      const character = await readJson(root, file);
      if (character.id !== id) throw new Error(`Character contract ${file} does not identify ${id}: ${where}`);
    }
    if (!Array.isArray(review.contracts)) throw new Error(`Missing scene/character contracts: ${where}`);
    const plannedCharacterRefs = plan.character_bible_refs;
    const characterFiles = (Array.isArray(plannedCharacterRefs)
      ? plannedCharacterRefs
      : (scene.characters || []).map(id => characterBindings[id] ?? `art/bible/characters/${id}/character.json`))
      .concat((scene.characters || []).map(id => characterBindings[id]).filter(Boolean));
    if (plannedCharacterRefs !== undefined && (!Array.isArray(plannedCharacterRefs) || plannedCharacterRefs.some(file => !nonempty(file) || !file.startsWith('art/bible/characters/')))) throw new Error(`Invalid planned character contract references: ${where}`);
    const required = ['art/bible/series.json', ...(seriesRef ? [seriesRef] : []), planPath, ...new Set(characterFiles)];
    for (const file of required) {
      if (!review.contracts.some(item => item.path === file)) throw new Error(`Missing or stale contract ${file}: ${where}`);
    }
    const contractPaths = new Set();
    for (const binding of review.contracts) {
      if (contractPaths.has(binding.path) || !hash(binding.sha256) || sha256(await fs.readFile(localPath(root, binding.path))) !== binding.sha256) throw new Error(`Missing or stale contract ${binding.path}: ${where}`);
      contractPaths.add(binding.path);
    }
    // A plan may bind a chapter-scoped contract that covers several scene characters.
    // Require each cast member to be covered by a bound direct sheet or such an aggregate.
    for (const id of scene.characters || []) {
      if (characterBindings[id] && characterFiles.includes(characterBindings[id])) continue;
      const direct = `art/bible/characters/${id}/character.json`;
      if (characterFiles.includes(direct)) continue;
      let covered = false;
      for (const file of characterFiles) {
        if (!/^art\/bible\/characters\/d\d{3}\/scene-contracts\.json$/.test(file)) continue;
        const aggregate = await readJson(root, file);
        if (aggregate.chapter === `D${String(image.chapter).padStart(3, '0')}` && aggregate.characters && Object.hasOwn(aggregate.characters, id)) covered = true;
      }
      if (!covered) throw new Error(`Missing planned character contract for ${id}: ${where}`);
    }
    // A separately committed report records actual viewing, close views, and remaining limits.
    if (!Array.isArray(review.evidence) || !review.evidence.length) throw new Error(`Missing inspection report: ${where}`);
    for (const evidence of review.evidence) {
      if (!evidence.path?.startsWith('art/reviews/') || !evidence.path.endsWith('.md') || !hash(evidence.sha256)) throw new Error(`Invalid inspection report: ${where}`);
      const bytes = await fs.readFile(localPath(root, evidence.path));
      if (!bytes.length || sha256(bytes) !== evidence.sha256) throw new Error(`Stale inspection report: ${where}`);
    }
    results.set(key, { status: 'inspected', label: inspectedLabel });
  }
  return { images, results };
}
export function reviewFor(validation, image) { return validation.results.get(identity(image)); }

// Runs against the exact upload/release bundle, without needing raw assets in CI.
export async function validateBundle(root, directory, options = {}) {
  const batches = await loadSelections(root);
  const validation = await validateSelections(root, batches, options);
  const data = JSON.parse(await fs.readFile(path.join(directory, 'data.json'), 'utf8'));
  const provenance = JSON.parse(await fs.readFile(path.join(directory, 'asset-provenance.json'), 'utf8'));
  const references = batches.flatMap(batch => batch.rows.flatMap(row => (row.references || (row.reference ? [row.reference] : [])).map(item => ({ ...item, chapter: batch.daskam_id, sloka: row.n, role: 'reference' }))));
  const expected = new Map([...validation.images, ...references].map(image => [slot(image), image]));
  const seen = new Set();
  for (const chapter of data.chapters) for (const row of chapter.rows) for (const image of row.images) {
    const where = slot({ chapter: chapter.id, sloka: row.n, ...image });
    const selected = expected.get(where);
    if (!selected || seen.has(where)) throw new Error(`Unexpected/duplicate bundled selection: ${where}`);
    seen.add(where);
    const matches = provenance.filter(item => item.key === image.key);
    if (matches.length !== 1 || matches[0].source !== selected.file || matches[0].sourceHash !== selected.sha256) throw new Error(`Stale bundled source: ${where}`);
    if (!/^media\/[a-z0-9-]+\.webp$/.test(image.key)) throw new Error(`Invalid media key: ${image.key}`);
    const bytes = await fs.readFile(path.join(directory, image.key));
    if (sha256(bytes) !== data.assets[image.key]?.sha256) throw new Error(`Stale bundled derivative: ${where}`);
    if (image.role === 'reference') continue;
    const review = reviewFor(validation, selected);
    if (image.inspectionStatus !== review.status || image.inspectionLabel !== review.label) throw new Error(`Missing/stale bundled review label: ${where}`);
  }
  if (seen.size !== expected.size) throw new Error('Bundle omits selected images or visible alternates');
  return validation;
}
