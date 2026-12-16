import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/ugcx-vh9i.css';
import '../../css/e/e2uigiguv.css';
import '../../css/r/r1z98_h2f.css';
import '../../css/p/pccc3ubke.css';
import '../../css/z/zuobwpbou.css';
import '../../css/g/ghcq3vt4r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ugcx-vh9i"/><path class="e2uigiguv"/><path class="r1z98_h2f wm-shine"/><path class="pccc3ubke wm-k"/><path class="wm-a zuobwpbou"/><path class="ghcq3vt4r wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-owl"} {...others} />);
}

export default Component;
