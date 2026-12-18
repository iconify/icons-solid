import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wte_7obdz.css';
import '../../css/t/t8bljsbwx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wte_7obdz"/><line x1="4" x2="19" y1="18.5" y2="18.5"/><path class="t8bljsbwx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bobsleigh"} {...others} />);
}

export default Component;
