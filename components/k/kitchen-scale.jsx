import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oasw2wcli.css';
import '../../css/v/vk_bfgfrb.css';
import '../../css/x/x5plufbpg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oasw2wcli"/><line x1="12" x2="12" y1="8.5" y2="11"/><path class="vk_bfgfrb"/><rect class="x5plufbpg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:kitchen-scale"} {...others} />);
}

export default Component;
