import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/it-2e9b_p.css';
import '../../css/m/m_18d1gwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="it-2e9b_p"/><path class="m_18d1gwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fruit-bowl"} {...others} />);
}

export default Component;
