import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s6fawxb2u.css';
import '../../css/v/v-o1ahbfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="s6fawxb2u"/><line x1="3" x2="21" y1="15.5" y2="15.5"/><path class="v-o1ahbfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:curling-stone"} {...others} />);
}

export default Component;
