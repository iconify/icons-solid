import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/z/z6-rrdbyr.css';
import '../../css/l/l6yygcc8m.css';
import '../../css/n/nbe6sdbwz.css';
import '../../css/l/lm-u_327w.css';
import '../../css/f/fkulvqbkk.css';
import '../../css/v/v20fi1b6k.css';
import '../../css/e/eyx8sac4t.css';
import '../../css/c/cyv2ribhu.css';
import '../../css/v/vmgu87bkx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wm-shadow z6-rrdbyr"/><path class="l6yygcc8m"/><path class="nbe6sdbwz"/><path class="lm-u_327w"/><path class="fkulvqbkk wm-shine"/><path class="v20fi1b6k wm-s"/><path class="eyx8sac4t wm-s"/><path class="cyv2ribhu wm-s"/><path class="vmgu87bkx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:toggle-right"} {...others} />);
}

export default Component;
