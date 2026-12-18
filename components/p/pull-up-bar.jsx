import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mwe-9d8rn.css';
import '../../css/m/min3ynbja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="mwe-9d8rn"/><path class="min3ynbja"/><line x1="4" x2="20" y1="9.5" y2="9.5"/><line x1="4" x2="4" y1="7" y2="12"/><line x1="20" x2="20" y1="7" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pull-up-bar"} {...others} />);
}

export default Component;
