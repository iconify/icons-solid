import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qai1sbbxm.css';
import '../../css/i/ibipz0b_e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qai1sbbxm"/><path class="ibipz0b_e"/><line x1="12" x2="9.65" y1="12" y2="14.35"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:utility-knife"} {...others} />);
}

export default Component;
