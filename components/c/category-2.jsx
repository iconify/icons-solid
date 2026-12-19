import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/jz3nvr0ik.css';
import '../../css/q/qulaiutta.css';
import '../../css/x/x0lpu-blb.css';
import '../../css/e/eu8gjlb8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="jz3nvr0ik"/><path class="qulaiutta"/><path class="x0lpu-blb"/><path class="eu8gjlb8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:category-2"} {...others} />);
}

export default Component;
