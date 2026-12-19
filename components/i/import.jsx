import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/ciq8008-g.css';
import '../../css/l/l0lmomi-d.css';
import '../../css/t/t39c5ebio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ciq8008-g"/><path class="l0lmomi-d"/><path class="t39c5ebio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import"} {...others} />);
}

export default Component;
