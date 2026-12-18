import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j4iqorxhr.css';
import '../../css/j/j70l0sbsx.css';
import '../../css/r/rpn_ihqbr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j4iqorxhr"/><circle class="j70l0sbsx"/><circle class="rpn_ihqbr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lava-lamp"} {...others} />);
}

export default Component;
