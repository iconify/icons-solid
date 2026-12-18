import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vq5mhkbdz.css';
import '../../css/y/ye4g1rb6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vq5mhkbdz"/><path class="ye4g1rb6n"/><line x1="9.1" x2="4.25" y1="16" y2="8.5"/><line x1="2.75" x2="5.75" y1="9.5" y2="7.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:watering-can"} {...others} />);
}

export default Component;
