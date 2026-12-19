import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/px2glkdsn.css';
import '../../css/i/imp48cc9u.css';
import '../../css/o/oj2taompu.css';
import '../../css/h/hqc6i_ben.css';
import '../../css/h/h2y83_b3b.css';
import '../../css/z/z1zwp0bos.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="px2glkdsn"/><path class="imp48cc9u"/><path class="oj2taompu"/><path class="hqc6i_ben"/><path class="h2y83_b3b"/><path class="z1zwp0bos"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-snow-outline"} {...others} />);
}

export default Component;
