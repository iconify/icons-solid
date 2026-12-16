import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i4izhbbdz.css';
import '../../css/t/t_2lkqbxb.css';
import '../../css/u/u6wetnqbx.css';
import '../../css/k/kz-hbxbpz.css';
import '../../css/n/nadt-dbvq.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qyz30_c8w.css';
import '../../css/b/btrgpm7oh.css';
import '../../css/c/cha1gtbyx.css';
import '../../css/p/pmkkwi_6w.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><path id="SVG2LOC3cWc" class="i4izhbbdz"/></defs><g class="t_2lkqbxb"><path class="u6wetnqbx wm-shadow"/><path class="kz-hbxbpz"/><path class="nadt-dbvq"/><use href="#SVG2LOC3cWc" class="d2kvgvbvc"/><path class="qyz30_c8w"/><use href="#SVG2LOC3cWc" class="d2kvgvbvc"/><path class="btrgpm7oh"/><path class="cha1gtbyx wm-shine"/><path class="pmkkwi_6w wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:iron"} {...others} />);
}

export default Component;
