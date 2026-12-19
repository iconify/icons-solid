import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y-h-9zblw.css';
import '../../css/w/w36ok-bcn.css';
import '../../css/h/hf7o8acbg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="y-h-9zblw"/><path class="w36ok-bcn"/><path class="hf7o8acbg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-change-outline"} {...others} />);
}

export default Component;
