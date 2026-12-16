import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tka7d0tcm.css';
import '../../css/d/ddi0q4bxt.css';
import '../../css/t/tdnu7rbwy.css';
import '../../css/q/q_6k-pm9n.css';
import '../../css/y/yc6s1tbdc.css';
import '../../css/m/mz9q5p57j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="tka7d0tcm"/><path class="ddi0q4bxt wm-shadow"/><path class="tdnu7rbwy"/><path class="q_6k-pm9n"/><path class="yc6s1tbdc"/><path class="mz9q5p57j wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:crutch-engrave"} {...others} />);
}

export default Component;
