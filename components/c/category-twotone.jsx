import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/h0r475jat.css';
import '../../css/j/jz3nvr0ik.css';
import '../../css/e/e-1471z6u.css';
import '../../css/q/qulaiutta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="h0r475jat"/><path class="jz3nvr0ik"/><path class="e-1471z6u"/><path class="qulaiutta"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:category-twotone"} {...others} />);
}

export default Component;
