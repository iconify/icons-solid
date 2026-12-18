import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/itzja6k8o.css';
import '../../css/p/p4abh5vnr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="itzja6k8o"/><path class="p4abh5vnr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-bubble-check"} {...others} />);
}

export default Component;
