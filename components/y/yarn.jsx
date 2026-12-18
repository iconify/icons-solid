import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eec3agkoh.css';
import '../../css/m/mqp-uuf0x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="eec3agkoh"/><path class="mqp-uuf0x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:yarn"} {...others} />);
}

export default Component;
