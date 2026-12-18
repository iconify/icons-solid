import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t9e2o-13h.css';
import '../../css/s/scv5j_8-s.css';
import '../../css/y/yj51-56oi.css';
import '../../css/m/mbfabfbjg.css';
import '../../css/s/s3rprlbqj.css';
import '../../css/s/s0u05xeuh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="t9e2o-13h"/><path class="scv5j_8-s"/><line x1="10" x2="10" y1="13" y2="19"/><path class="yj51-56oi"/><circle class="mbfabfbjg"/><circle class="s3rprlbqj"/><path class="s0u05xeuh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ventilator"} {...others} />);
}

export default Component;
