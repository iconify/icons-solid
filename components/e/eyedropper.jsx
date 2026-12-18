import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fsci3_hps.css';
import '../../css/q/qpg8p9j9h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fsci3_hps"/><line x1="9.66" x2="15.31" y1="8.69" y2="14.34"/><path class="qpg8p9j9h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:eyedropper"} {...others} />);
}

export default Component;
