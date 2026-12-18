import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q_x2bvbml.css';
import '../../css/u/uzpj6kdmg.css';
import '../../css/h/habun6bti.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q_x2bvbml"/><line x1="6.5" x2="5.5" y1="7.5" y2="5.25"/><line x1="17.5" x2="18.5" y1="7.5" y2="5.25"/><path class="uzpj6kdmg"/><line x1="8.25" x2="10" y1="10" y2="10.75"/><line x1="15.75" x2="14" y1="10" y2="10.75"/><circle class="habun6bti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fox"} {...others} />);
}

export default Component;
