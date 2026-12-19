import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g99wfabkv.css';
import '../../css/q/q2mj5tbwm.css';
import '../../css/l/l1-trz4_r.css';
import '../../css/g/g4ujxnbxs.css';
import '../../css/s/sawzoqv-x.css';
import '../../css/w/wrtfx75mt.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g99wfabkv"/><path class="q2mj5tbwm"/><path class="l1-trz4_r"/><path class="g4ujxnbxs"/><path class="sawzoqv-x"/><path class="wrtfx75mt"/><path class="ew6244cld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-square-outline"} {...others} />);
}

export default Component;
