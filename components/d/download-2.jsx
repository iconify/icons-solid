import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/d/dt6-2sawq.css';
import '../../css/y/yp5we7iam.css';
import '../../css/h/hmyep1bvo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="dt6-2sawq"/><path class="yp5we7iam"/><path class="hmyep1bvo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:download-2"} {...others} />);
}

export default Component;
