import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/xqcjxtbmv.css';
import '../../css/l/lj7x1gv_l.css';
import '../../css/o/od8e-wbwp.css';
import '../../css/l/lwi9rsbms.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="xqcjxtbmv"/><path class="lj7x1gv_l"/><path class="od8e-wbwp"/><path class="lwi9rsbms"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:global-twotone"} {...others} />);
}

export default Component;
