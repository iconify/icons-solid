import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vl1-gdb_s.css';
import '../../css/e/egd39zcng.css';
import '../../css/i/iok34csrh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vl1-gdb_s"/><path class="egd39zcng"/><path class="iok34csrh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-vertical-bold"} {...others} />);
}

export default Component;
