import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvxw7hbfv.css';
import '../../css/j/j8cb2k5wm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yvxw7hbfv"/><path class="j8cb2k5wm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:water-glass"} {...others} />);
}

export default Component;
