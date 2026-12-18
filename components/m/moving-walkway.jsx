import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d4z6q_bmg.css';
import '../../css/v/vbvrn3bmg.css';
import '../../css/l/l_p3w1cuh.css';
import '../../css/g/glvibubrk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="d4z6q_bmg"/><circle class="vbvrn3bmg"/><rect class="l_p3w1cuh"/><line x1="7.5" x2="7.5" y1="13.5" y2="17.25"/><path class="glvibubrk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:moving-walkway"} {...others} />);
}

export default Component;
