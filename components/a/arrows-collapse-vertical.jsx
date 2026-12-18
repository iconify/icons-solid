import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sqx-k1-9k.css';
import '../../css/m/mvvsf8bzf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4.5" x2="19.5" y1="12" y2="12"/><line x1="12" x2="12" y1="3" y2="8"/><path class="sqx-k1-9k"/><line x1="12" x2="12" y1="21" y2="16"/><path class="mvvsf8bzf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-collapse-vertical"} {...others} />);
}

export default Component;
