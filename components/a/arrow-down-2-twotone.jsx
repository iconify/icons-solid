import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tzm0ebcag.css';
import '../../css/i/icu8s--qx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="tzm0ebcag"/><path class="icu8s--qx"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-down-2-twotone"} {...others} />);
}

export default Component;
