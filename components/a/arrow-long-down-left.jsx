import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xp9xq-35k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="20" x2="4" y1="4" y2="20"/><path class="xp9xq-35k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-long-down-left"} {...others} />);
}

export default Component;
