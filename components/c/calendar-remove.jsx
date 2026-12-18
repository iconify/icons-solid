import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cg_j_mb8s.css';
import '../../css/j/j42hk6c0u.css';
import '../../css/k/kpbn9-vxt.css';
import '../../css/o/oboa994cp.css';
import '../../css/n/n8zrb-iun.css';
import '../../css/l/ld8_akb0h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cg_j_mb8s"/><path class="j42hk6c0u"/><path class="kpbn9-vxt"/><path class="oboa994cp"/><path class="n8zrb-iun"/><path class="ld8_akb0h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:calendar-remove"} {...others} />);
}

export default Component;
