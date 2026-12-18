import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-ewlnbqg.css';
import '../../css/l/l2yo6hb1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h-ewlnbqg"/><line x1="7.25" x2="9.75" y1="18" y2="18"/><path class="l2yo6hb1n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sms"} {...others} />);
}

export default Component;
