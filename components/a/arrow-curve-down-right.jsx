import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pf830obhj.css';
import '../../css/j/j1wzh0bob.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pf830obhj"/><path class="j1wzh0bob"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-curve-down-right"} {...others} />);
}

export default Component;
