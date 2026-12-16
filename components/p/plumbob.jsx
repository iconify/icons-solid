import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rk2d2zb1q.css';
import '../../css/x/xksox9b0j.css';
import '../../css/o/oupg2jtnz.css';
import '../../css/m/mwbz7wn5q.css';
import '../../css/c/cd26e1bmz.css';
import '../../css/h/h3z2nv_-w.css';
import '../../css/c/clej0tpgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="rk2d2zb1q"/><path class="xksox9b0j"/><path class="oupg2jtnz"/><path class="mwbz7wn5q wm-shine"/><path class="cd26e1bmz wm-k"/><path class="h3z2nv_-w wm-k"/><path class="clej0tpgs wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:plumbob"} {...others} />);
}

export default Component;
