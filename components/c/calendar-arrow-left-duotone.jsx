import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hg-7rsb8k.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/i/io--vwzcc.css';
import '../../css/v/vplaljb_p.css';
import '../../css/d/d_scobift.css';
import '../../css/v/voc_ybbqh.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hg-7rsb8k"/><path class="a8cyhwbdj"/><path class="io--vwzcc"/><path class="vplaljb_p"/><path class="d_scobift"/><path class="voc_ybbqh"/><path class="q7kpryb3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-arrow-left-duotone"} {...others} />);
}

export default Component;
