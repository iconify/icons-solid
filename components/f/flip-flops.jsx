import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/paicrj1eg.css';
import '../../css/u/u9cg_-b9e.css';
import '../../css/f/fy-xnhb3m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="paicrj1eg"/><path class="u9cg_-b9e"/><path class="fy-xnhb3m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flip-flops"} {...others} />);
}

export default Component;
