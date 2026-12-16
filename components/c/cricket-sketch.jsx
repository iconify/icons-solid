import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/weqmt9gvy.css';
import '../../css/e/edzxssbij.css';
import '../../css/p/p3x1sac2i.css';
import '../../css/g/goct0bb7j.css';
import '../../css/p/pshu8db1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="weqmt9gvy"/><path class="edzxssbij wm-k"/><path class="p3x1sac2i wm-k"/><path class="goct0bb7j wm-a"/><path class="pshu8db1h wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cricket-sketch"} {...others} />);
}

export default Component;
