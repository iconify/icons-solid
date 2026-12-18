import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bhh_m-bkm.css';
import '../../css/i/ix4_2j0xj.css';
import '../../css/y/yenjpdbhl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bhh_m-bkm"/><path class="ix4_2j0xj"/><path class="yenjpdbhl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:progress-rings"} {...others} />);
}

export default Component;
