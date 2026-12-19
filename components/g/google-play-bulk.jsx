import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jmswn-sji.css';
import '../../css/z/zspmaqbkr.css';
import '../../css/w/w30s65b0m.css';
import '../../css/d/dwos_jbqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jmswn-sji"/><path class="zspmaqbkr"/><path class="w30s65b0m"/><path class="dwos_jbqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-play-bulk"} {...others} />);
}

export default Component;
