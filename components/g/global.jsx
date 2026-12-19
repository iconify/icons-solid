import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/t/tlcz55b3c.css';
import '../../css/l/lj7x1gv_l.css';
import '../../css/o/od8e-wbwp.css';
import '../../css/q/qqg4_qb_h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ey-iqibqg"/><path class="tlcz55b3c"/><path class="lj7x1gv_l"/><path class="od8e-wbwp"/><path class="qqg4_qb_h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:global"} {...others} />);
}

export default Component;
