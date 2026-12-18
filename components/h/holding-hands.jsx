import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/unt8_q5bx.css';
import '../../css/h/hdqvelbsp.css';
import '../../css/f/f7i5tebka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="unt8_q5bx"/><circle class="hdqvelbsp"/><path class="f7i5tebka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:holding-hands"} {...others} />);
}

export default Component;
