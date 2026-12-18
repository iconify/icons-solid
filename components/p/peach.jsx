import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dhm0ttr0w.css';
import '../../css/v/veg62zrvq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dhm0ttr0w"/><path class="veg62zrvq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:peach"} {...others} />);
}

export default Component;
