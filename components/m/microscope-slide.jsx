import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p91htkxky.css';
import '../../css/v/vv0u9-ufy.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="p91htkxky"/><line x1="6.5" x2="6.5" y1="7" y2="17"/><rect class="vv0u9-ufy"/><circle class="k5cuun4bu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:microscope-slide"} {...others} />);
}

export default Component;
