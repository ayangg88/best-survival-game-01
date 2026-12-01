import {cpSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildDossier,type DossierCaps} from './vendor/makefun-game.ts';
const repository=fileURLToPath(new URL('.',import.meta.url));
const destination=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const caps:DossierCaps={text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000};
mkdirSync(destination,{recursive:true});
// Clear previous payload folders so removed game files cannot survive a rebuild.
for(const directory of ['game','screenshots']) {
 const target=join(destination,directory);
 rmSync(target,{recursive:true,force:true});
 cpSync(join(repository,directory),target,{recursive:true});
}
writeFileSync(join(destination,'dossier.json'),buildDossier(destination,caps));
