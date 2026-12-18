import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k523dfb5e.css';
import '../../css/s/s_5h31u6e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k523dfb5e"/><line x1="4.45" x2="14.55" y1="15.75" y2="15.75"/><line x1="11.5" x2="19.5" y1="12" y2="4"/><path class="s_5h31u6e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sauna"} {...others} />);
}

export default Component;
