import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tth3z9bhk.css';
import '../../css/b/bnd2k1bpu.css';
import '../../css/y/y2g_9fhjf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tth3z9bhk"/><path class="bnd2k1bpu"/><path class="y2g_9fhjf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trush-square-bulk"} {...others} />);
}

export default Component;
