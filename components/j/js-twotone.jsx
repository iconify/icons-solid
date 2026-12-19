import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/um2fuujok.css';
import '../../css/f/fe85c90co.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="um2fuujok"/><path class="fe85c90co"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:js-twotone"} {...others} />);
}

export default Component;
