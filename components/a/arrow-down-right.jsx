import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z0uw1p0xf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="6" x2="18" y1="6" y2="18"/><path class="z0uw1p0xf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-down-right"} {...others} />);
}

export default Component;
