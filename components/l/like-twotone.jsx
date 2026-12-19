import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/wbdxz3boq.css';
import '../../css/b/bgn2402ta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="wbdxz3boq"/><path class="bgn2402ta"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-twotone"} {...others} />);
}

export default Component;
