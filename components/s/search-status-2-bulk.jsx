import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ez8y7mbwl.css';
import '../../css/h/hzxdzgbrd.css';
import '../../css/x/xbudu6g2x.css';
import '../../css/d/d58xes95r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ez8y7mbwl"/><path class="hzxdzgbrd"/><path class="xbudu6g2x"/><path class="d58xes95r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-status-2-bulk"} {...others} />);
}

export default Component;
