import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9h25ub3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="5" x2="19" y1="5" y2="19"/><path class="f9h25ub3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:move-diagonal-reverse"} {...others} />);
}

export default Component;
