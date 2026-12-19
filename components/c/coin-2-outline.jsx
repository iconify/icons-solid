import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f97fdjbxp.css';
import '../../css/e/eph0albhn.css';
import '../../css/i/iux1t_b4x.css';
import '../../css/q/q-nhattkc.css';
import '../../css/j/jfd6zvbtl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="f97fdjbxp"/><path class="eph0albhn"/><path class="iux1t_b4x"/><path class="q-nhattkc"/><path class="jfd6zvbtl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coin-2-outline"} {...others} />);
}

export default Component;
