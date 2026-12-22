import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/x8mbxfb0j.css';
import '../../css/d/date3hn8d.css';
import '../../css/p/p084yna5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="x8mbxfb0j"/><path class="date3hn8d"/><path class="p084yna5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:flask-conical"} {...others} />);
}

export default Component;
