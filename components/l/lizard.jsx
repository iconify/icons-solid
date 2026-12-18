import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ap-jkmb6n.css';
import '../../css/j/jf_dy57xh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ap-jkmb6n"/><path class="jf_dy57xh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lizard"} {...others} />);
}

export default Component;
