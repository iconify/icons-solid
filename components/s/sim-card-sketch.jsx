import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jx3g7zbss.css';
import '../../css/z/zm9yhv7kg.css';
import '../../css/a/aw6p91bnc.css';
import '../../css/y/ysyy5tbkp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="jx3g7zbss"/><path class="wm-a zm9yhv7kg"/><path class="aw6p91bnc wm-k"/><path class="wm-a ysyy5tbkp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sim-card-sketch"} {...others} />);
}

export default Component;
