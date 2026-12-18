import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ai03vrpad.css';
import '../../css/m/mbzso6gsp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="5" y2="5"/><path class="ai03vrpad"/><path class="mbzso6gsp"/><line x1="3.5" x2="8" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-wrap"} {...others} />);
}

export default Component;
