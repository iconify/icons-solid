import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_gj9z42a.css';
import '../../css/y/ysk_6qbaz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h_gj9z42a"/><line x1="12" x2="12" y1="8.5" y2="2.75"/><path class="ysk_6qbaz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sandcastle"} {...others} />);
}

export default Component;
