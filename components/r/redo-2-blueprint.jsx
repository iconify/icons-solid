import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/tsa0s0bak.css';
import '../../css/h/hzf8r5brw.css';
import '../../css/g/gsojxl4iq.css';
import '../../css/c/c6ih25bxb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="tsa0s0bak wm-deco"/><path class="hzf8r5brw wm-deco"/><path class="gsojxl4iq"/><path class="c6ih25bxb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:redo-2-blueprint"} {...others} />);
}

export default Component;
