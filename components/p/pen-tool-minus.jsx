import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sg7e_8rld.css';
import '../../css/c/c5qsdcctg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sg7e_8rld"/><line x1="12" x2="12" y1="3.5" y2="10.25"/><path class="c5qsdcctg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pen-tool-minus"} {...others} />);
}

export default Component;
