import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dc8br5b5a.css';
import '../../css/w/w6u73t6wl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dc8br5b5a"/><path class="w6u73t6wl"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:encryption-off"} {...others} />);
}

export default Component;
