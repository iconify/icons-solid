import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u5uj_sbyo.css';
import '../../css/t/tmfixcwcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u5uj_sbyo"/><path class="tmfixcwcc"/><line x1="7" x2="17" y1="11.75" y2="11.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hat"} {...others} />);
}

export default Component;
