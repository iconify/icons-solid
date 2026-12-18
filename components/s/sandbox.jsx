import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zkd-wp7fp.css';
import '../../css/p/pkkkacp_l.css';
import '../../css/v/vxhxllb6f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="zkd-wp7fp"/><path class="pkkkacp_l"/><line x1="17" x2="15.5" y1="3.5" y2="11.5"/><path class="vxhxllb6f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sandbox"} {...others} />);
}

export default Component;
