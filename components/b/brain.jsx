import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s_fkoeb3h.css';
import '../../css/c/ckv20ma8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s_fkoeb3h"/><line x1="12" x2="12" y1="5" y2="19"/><path class="ckv20ma8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:brain"} {...others} />);
}

export default Component;
