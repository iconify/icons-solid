import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_36pd0rb.css';
import '../../css/i/irbr_wb2n.css';
import '../../css/h/h4ffetwes.css';
import '../../css/p/pvc365bsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i_36pd0rb"/><path class="irbr_wb2n"/><path class="h4ffetwes"/><path class="pvc365bsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-4-broken"} {...others} />);
}

export default Component;
