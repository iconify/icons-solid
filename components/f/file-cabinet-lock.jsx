import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f4ljskb1i.css';
import '../../css/y/yd5prybti.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f4ljskb1i"/><line x1="10.5" x2="13.5" y1="7.5" y2="7.5"/><path class="yd5prybti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-cabinet-lock"} {...others} />);
}

export default Component;
