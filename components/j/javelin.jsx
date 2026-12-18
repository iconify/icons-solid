import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/szy_o7b0j.css';
import '../../css/o/oltl8zbyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="szy_o7b0j"/><path class="oltl8zbyo"/><line x1="3.25" x2="12.75" y1="14" y2="5.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:javelin"} {...others} />);
}

export default Component;
