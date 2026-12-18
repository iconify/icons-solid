import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yioc8kk3p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yioc8kk3p"/><line x1="6.5" x2="17.5" y1="3.5" y2="3.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:downvote"} {...others} />);
}

export default Component;
