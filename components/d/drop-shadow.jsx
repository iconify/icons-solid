import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nhcaejmcn.css';
import '../../css/m/mbu_e1bfb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="nhcaejmcn"/><path class="mbu_e1bfb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:drop-shadow"} {...others} />);
}

export default Component;
