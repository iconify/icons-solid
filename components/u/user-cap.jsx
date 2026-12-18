import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qeu70w-ga.css';
import '../../css/j/jp6xyabyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qeu70w-ga"/><line x1="16.5" x2="20" y1="8" y2="8"/><path class="jp6xyabyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-cap"} {...others} />);
}

export default Component;
