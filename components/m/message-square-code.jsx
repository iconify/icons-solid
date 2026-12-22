import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/j6f9iibde.css';
import '../../css/u/uo9xd-8hq.css';
import '../../css/o/o2tn5-beo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="j6f9iibde"/><path class="uo9xd-8hq"/><path class="o2tn5-beo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:message-square-code"} {...others} />);
}

export default Component;
