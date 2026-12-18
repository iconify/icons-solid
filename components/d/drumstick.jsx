import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_kvc8ban.css';
import '../../css/o/orlcj5b_i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h_kvc8ban"/><line x1="9" x2="6.35" y1="15" y2="17.65"/><path class="orlcj5b_i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:drumstick"} {...others} />);
}

export default Component;
