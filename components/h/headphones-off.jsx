import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/we2dezb7f.css';
import '../../css/s/s0t03ip5j.css';
import '../../css/x/xacetfbmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="we2dezb7f"/><rect class="s0t03ip5j"/><path class="xacetfbmb"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:headphones-off"} {...others} />);
}

export default Component;
