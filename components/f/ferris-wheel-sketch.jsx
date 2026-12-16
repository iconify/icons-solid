import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zoxng4cqb.css';
import '../../css/a/a2r8_9bpn.css';
import '../../css/j/jl18aac2u.css';
import '../../css/b/bgxt_3yyh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="zoxng4cqb"/><path class="a2r8_9bpn wm-k"/><path class="jl18aac2u wm-k"/><path class="bgxt_3yyh wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ferris-wheel-sketch"} {...others} />);
}

export default Component;
