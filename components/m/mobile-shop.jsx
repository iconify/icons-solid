import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/issidgbdg.css';
import '../../css/d/d33o124wz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="issidgbdg"/><path class="d33o124wz"/><line x1="10.5" x2="13.5" y1="4.75" y2="4.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mobile-shop"} {...others} />);
}

export default Component;
