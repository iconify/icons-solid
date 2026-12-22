import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k63wq607u.css';
import '../../css/e/e8csnyvwk.css';
import '../../css/o/ojeanztdn.css';
import '../../css/n/nsytcbbpc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="k63wq607u"/><path class="e8csnyvwk"/><path class="ojeanztdn"/><path class="nsytcbbpc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:chart-gantt"} {...others} />);
}

export default Component;
