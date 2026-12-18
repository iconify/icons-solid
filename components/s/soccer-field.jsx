import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/za66341lp.css';
import '../../css/o/ons53cb4g.css';
import '../../css/f/f2217fbwh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="za66341lp"/><line x1="12" x2="12" y1="4.5" y2="19.5"/><circle class="ons53cb4g"/><path class="f2217fbwh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:soccer-field"} {...others} />);
}

export default Component;
