import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lpkzmibhz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="8" y1="10" y2="16"/><line x1="8" x2="3" y1="10" y2="16"/><line x1="10.25" x2="13.75" y1="11" y2="11"/><line x1="10.25" x2="13.75" y1="14.5" y2="14.5"/><path class="lpkzmibhz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:equation"} {...others} />);
}

export default Component;
