import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n_ai1wb_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n_ai1wb_p"/><line x1="14.5" x2="16.5" y1="10" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ski-goggles"} {...others} />);
}

export default Component;
