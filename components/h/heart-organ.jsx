import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d3x_mpb0m.css';
import '../../css/m/msdih1bfw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d3x_mpb0m"/><path class="msdih1bfw"/><line x1="7" x2="7" y1="6.24" y2="3.25"/><line x1="10" x2="10" y1="5" y2="2.75"/><line x1="13" x2="13" y1="6.24" y2="3.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:heart-organ"} {...others} />);
}

export default Component;
