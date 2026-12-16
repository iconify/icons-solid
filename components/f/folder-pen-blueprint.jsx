import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/ep6w9jbus.css';
import '../../css/k/kxl0y5byk.css';
import '../../css/g/gduk2obks.css';
import '../../css/k/k6t8w8big.css';
import '../../css/t/tv2fy5n0n.css';
import '../../css/j/j8gx62wko.css';
import '../../css/w/wdofi-bnf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="ep6w9jbus wm-deco"/><path class="kxl0y5byk wm-deco"/><path class="gduk2obks wm-deco"/><path class="k6t8w8big wm-k"/><path class="tv2fy5n0n wm-s"/><path class="j8gx62wko wm-k"/><path class="wdofi-bnf wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-pen-blueprint"} {...others} />);
}

export default Component;
