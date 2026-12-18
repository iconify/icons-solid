import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j1s6_p65p.css';
import '../../css/y/yq39m3bfw.css';
import '../../css/f/fqqqahb5r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="j1s6_p65p"/><circle class="yq39m3bfw"/><line x1="16.25" x2="21" y1="7.75" y2="3"/><path class="fqqqahb5r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cash-out"} {...others} />);
}

export default Component;
