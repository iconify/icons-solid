import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uql-q0b_d.css';
import '../../css/i/ii-jn2boi.css';
import '../../css/u/u2ezt7w4c.css';
import '../../css/i/i_mm1uobk.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uql-q0b_d"/><path class="ii-jn2boi"/><path class="u2ezt7w4c"/><path class="i_mm1uobk"/><path class="fowo-6w1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:swap-horizontal-square"} {...others} />);
}

export default Component;
