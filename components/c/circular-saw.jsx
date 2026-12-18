import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ed5x8hb_n.css';
import '../../css/r/rzyzgqcqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ed5x8hb_n"/><circle class="rzyzgqcqn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:circular-saw"} {...others} />);
}

export default Component;
