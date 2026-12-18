import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/njf0tgb8o.css';
import '../../css/n/nr2l7pbyr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="njf0tgb8o"/><path class="nr2l7pbyr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trending-down"} {...others} />);
}

export default Component;
