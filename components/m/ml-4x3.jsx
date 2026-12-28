import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xemf46wln.css';
import '../../css/i/ijjwzr3nz.css';
import '../../css/b/b1-ybdbrq.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="d2kvgvbvc"><path class="xemf46wln"/><path class="ijjwzr3nz"/><path class="b1-ybdbrq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ml-4x3"} {...others} />);
}

export default Component;
