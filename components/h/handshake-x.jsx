import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qoax1hpdk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="3" y1="7" y2="15"/><path class="qoax1hpdk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:handshake-x"} {...others} />);
}

export default Component;
