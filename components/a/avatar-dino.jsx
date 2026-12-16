import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/w/wztb-ab6e.css';
import '../../css/b/btwurrbvz.css';
import '../../css/j/jscaa2k0k.css';
import '../../css/b/blea48bil.css';
import '../../css/x/xw1ejwbqu.css';
import '../../css/p/p0cgw4bod.css';
import '../../css/n/nlm2g105g.css';
import '../../css/j/jviuq6b_k.css';
import '../../css/t/t8ytmzp4t.css';
import '../../css/a/aqszbab_m.css';
import '../../css/m/m8osq2bga.css';
import '../../css/o/ome3nv3gk.css';
import '../../css/c/c5c6l1lqx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wm-shadow wztb-ab6e"/><path class="btwurrbvz"/><path class="jscaa2k0k"/><path class="blea48bil"/><path class="xw1ejwbqu"/><path class="p0cgw4bod wm-shine"/><path class="nlm2g105g"/><path class="jviuq6b_k"/><path class="t8ytmzp4t"/><path class="aqszbab_m"/><path class="m8osq2bga"/><path class="ome3nv3gk wm-deco"/><path class="c5c6l1lqx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:avatar-dino"} {...others} />);
}

export default Component;
