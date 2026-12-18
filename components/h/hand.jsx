import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lfctr4wyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lfctr4wyo"/><line x1="10.5" x2="10.5" y1="6.75" y2="11"/><line x1="14" x2="14" y1="5.5" y2="11"/><line x1="17.5" x2="17.5" y1="7.75" y2="11"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand"} {...others} />);
}

export default Component;
