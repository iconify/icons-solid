import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zq3k39gev.css';
import '../../css/n/n2f6f330w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zq3k39gev"/><path class="n2f6f330w"/><line x1="4" x2="20" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:heads-up-display"} {...others} />);
}

export default Component;
