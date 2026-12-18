import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/avmy4gisb.css';
import '../../css/q/qu_xg1bkk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="avmy4gisb"/><line x1="12" x2="12" y1="9" y2="12.75"/><circle class="qu_xg1bkk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:alert-triangle"} {...others} />);
}

export default Component;
