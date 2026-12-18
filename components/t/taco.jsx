import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rk2q4lbsv.css';
import '../../css/k/k_b_16bfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rk2q4lbsv"/><path class="k_b_16bfa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:taco"} {...others} />);
}

export default Component;
