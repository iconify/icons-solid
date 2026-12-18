import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mmf8p8poz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mmf8p8poz"/><line x1="3" x2="5" y1="12" y2="12"/><line x1="19" x2="21" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:resistor"} {...others} />);
}

export default Component;
