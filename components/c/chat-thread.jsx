import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/al8mucqsy.css';
import '../../css/s/shtiujbfz.css';
import '../../css/d/dfn05u9az.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="al8mucqsy"/><path class="shtiujbfz"/><rect class="dfn05u9az"/><line x1="7" x2="17" y1="6.5" y2="6.5"/><line x1="14.5" x2="17.5" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chat-thread"} {...others} />);
}

export default Component;
