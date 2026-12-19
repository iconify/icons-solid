import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/jz3nvr0ik.css';
import '../../css/q/qulaiutta.css';
import '../../css/a/azn9t_gsj.css';
import '../../css/n/n-ta3n0dk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="jz3nvr0ik"/><path class="qulaiutta"/><path class="azn9t_gsj"/><path class="n-ta3n0dk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:category-2-twotone"} {...others} />);
}

export default Component;
