import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wn0zf2vxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4" x2="20" y1="5.5" y2="5.5"/><line x1="11" x2="20" y1="10" y2="10"/><line x1="11" x2="20" y1="14" y2="14"/><line x1="4" x2="20" y1="18.5" y2="18.5"/><path class="wn0zf2vxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:indent"} {...others} />);
}

export default Component;
