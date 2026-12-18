import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xdn7ehbwz.css';
import '../../css/t/tsxra-het.css';
import '../../css/s/spapblb_s.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/f/fpwzl187g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xdn7ehbwz"/><path class="tsxra-het"/><circle class="spapblb_s"/><circle class="k5cuun4bu"/><circle class="fpwzl187g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:password-reset"} {...others} />);
}

export default Component;
