import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pg5nzgxkb.css';
import '../../css/i/i1s4-zreh.css';
import '../../css/m/m4_lpntjr.css';
import '../../css/k/ke29kbczg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="pg5nzgxkb"/><path class="i1s4-zreh"/><circle class="m4_lpntjr"/><path class="ke29kbczg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:climbing-wall"} {...others} />);
}

export default Component;
