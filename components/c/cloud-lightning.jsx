import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k9etn_bwh.css';
import '../../css/v/vfymp0u_c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k9etn_bwh"/><path class="vfymp0u_c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-lightning"} {...others} />);
}

export default Component;
