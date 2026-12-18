import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q38psr9dl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="14.5" x2="14.5" y1="3" y2="9.5"/><path class="q38psr9dl"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:download-off"} {...others} />);
}

export default Component;
