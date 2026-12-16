import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/itqddhhfx.css';
import '../../css/k/klb_rwbsj.css';
import '../../css/g/g_eagbb6o.css';
import '../../css/x/xn-msgbvu.css';
import '../../css/z/zr8v7pmhg.css';
import '../../css/k/kya2mbcgw.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="itqddhhfx"/><path class="klb_rwbsj wm-s"/><path class="g_eagbb6o wm-shine"/><path class="wm-k xn-msgbvu"/><path class="wm-a zr8v7pmhg"/><path class="kya2mbcgw wm-s"/><path class="klzcy0ogc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:globe-lock"} {...others} />);
}

export default Component;
