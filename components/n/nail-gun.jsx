import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r04ub_bop.css';
import '../../css/r/rwi-4_o2e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="r04ub_bop"/><path class="rwi-4_o2e"/><line x1="4.5" x2="8" y1="16.75" y2="16.75"/><line x1="6.25" x2="6.25" y1="16.75" y2="20.75"/><line x1="9.5" x2="16.5" y1="6.75" y2="6.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nail-gun"} {...others} />);
}

export default Component;
