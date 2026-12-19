import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wqp47ac2a.css';
import '../../css/q/qrbxjeode.css';
import '../../css/i/i3yfadcyh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="wqp47ac2a"/><path class="qrbxjeode"/><path class="i3yfadcyh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:polygon-matic-broken"} {...others} />);
}

export default Component;
