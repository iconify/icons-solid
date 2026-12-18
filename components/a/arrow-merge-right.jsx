import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y5tppgbed.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="16" x2="16" y1="20.5" y2="3.5"/><path class="y5tppgbed"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-merge-right"} {...others} />);
}

export default Component;
