import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y19oicbue.css';
import '../../css/s/sjoqvebgh.css';
import '../../css/n/nt-kwb1sd.css';
import '../../css/a/a7iy1sbxj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="y19oicbue"/><path class="sjoqvebgh"/><circle class="nt-kwb1sd"/><path class="a7iy1sbxj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:users-talking"} {...others} />);
}

export default Component;
