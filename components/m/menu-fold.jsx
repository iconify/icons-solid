import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qwn5kbcji.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="11" x2="20.5" y1="6" y2="6"/><line x1="11" x2="20.5" y1="12" y2="12"/><line x1="11" x2="20.5" y1="18" y2="18"/><line x1="3.5" x2="7.5" y1="12" y2="12"/><path class="qwn5kbcji"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:menu-fold"} {...others} />);
}

export default Component;
