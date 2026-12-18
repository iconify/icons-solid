import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/opgu-wguh.css';
import '../../css/n/nc1znbchm.css';
import '../../css/i/ifjjl5bpb.css';
import '../../css/h/hqqu2obtp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="opgu-wguh"/><path class="nc1znbchm"/><path class="ifjjl5bpb"/><path class="hqqu2obtp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet-cash"} {...others} />);
}

export default Component;
