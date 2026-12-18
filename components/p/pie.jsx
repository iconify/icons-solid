import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wl8-_zbqo.css';
import '../../css/f/f19ci14wc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wl8-_zbqo"/><line x1="8.75" x2="9.5" y1="10.75" y2="12"/><line x1="12" x2="12" y1="10.5" y2="12"/><line x1="15.25" x2="14.5" y1="10.75" y2="12"/><path class="f19ci14wc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pie"} {...others} />);
}

export default Component;
