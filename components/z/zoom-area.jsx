import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gc5v8kbon.css';
import '../../css/j/jwdhipbso.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gc5v8kbon"/><line x1="9" x2="10" y1="3" y2="3"/><line x1="3" x2="3" y1="9" y2="10"/><line x1="16" x2="16" y1="9" y2="10"/><line x1="9" x2="10" y1="16" y2="16"/><circle class="jwdhipbso"/><line x1="18.75" x2="21" y1="18.75" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:zoom-area"} {...others} />);
}

export default Component;
