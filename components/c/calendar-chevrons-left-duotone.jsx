import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/ve7iz60-j.css';
import '../../css/b/ba07pfbtp.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/i/io--vwzcc.css';
import '../../css/o/ojjffdo-q.css';
import '../../css/q/q15j7dbnk.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ve7iz60-j"/><path class="ba07pfbtp"/><path class="a8cyhwbdj"/><path class="io--vwzcc"/><path class="ojjffdo-q"/><path class="q15j7dbnk"/><path class="q7kpryb3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-chevrons-left-duotone"} {...others} />);
}

export default Component;
