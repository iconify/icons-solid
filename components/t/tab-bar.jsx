import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/q/qg12wcchd.css';
import '../../css/s/se-281b6h.css';
import '../../css/q/q2ir_rqmr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="3" x2="21" y1="13" y2="13"/><circle class="qg12wcchd"/><circle class="se-281b6h"/><circle class="q2ir_rqmr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tab-bar"} {...others} />);
}

export default Component;
