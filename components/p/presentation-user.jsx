import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebg58xbsc.css';
import '../../css/q/q-ip6kltu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="2.5" x2="21.5" y1="4" y2="4"/><path class="ebg58xbsc"/><path class="q-ip6kltu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:presentation-user"} {...others} />);
}

export default Component;
