import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c-48ktvxj.css';
import '../../css/w/wpbv_r_4s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c-48ktvxj"/><path class="wpbv_r_4s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-u-left-turn-up"} {...others} />);
}

export default Component;
