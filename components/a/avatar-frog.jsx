import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nznhu0pxp.css';
import '../../css/y/y7xt2hbam.css';
import '../../css/g/gh0h_m9wu.css';
import '../../css/r/rbdp8abbp.css';
import '../../css/t/tmpcjoiij.css';
import '../../css/l/lisx4xbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="nznhu0pxp"/><path class="y7xt2hbam"/><path class="gh0h_m9wu wm-shine"/><path class="rbdp8abbp wm-k"/><path class="tmpcjoiij wm-a"/><path class="lisx4xbvx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-frog"} {...others} />);
}

export default Component;
