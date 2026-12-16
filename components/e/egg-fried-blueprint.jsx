import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/r/rt_jem5ix.css';
import '../../css/p/pzocvh64o.css';
import '../../css/o/onl8q7pvv.css';
import '../../css/b/b-4nt4blc.css';
import '../../css/k/kj-hs8u_m.css';
import '../../css/t/thg9imogn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="rt_jem5ix wm-deco"/><path class="pzocvh64o wm-deco"/><path class="onl8q7pvv wm-deco"/><path class="b-4nt4blc wm-k"/><path class="kj-hs8u_m wm-a"/><path class="thg9imogn wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:egg-fried-blueprint"} {...others} />);
}

export default Component;
