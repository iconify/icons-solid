import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fug8rmprs.css';
import '../../css/c/cp7h2cdhg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fug8rmprs"/><path class="cp7h2cdhg"/><line x1="12" x2="12.75" y1="5.08" y2="2.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tomato"} {...others} />);
}

export default Component;
