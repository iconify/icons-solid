import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h6nes-d-r.css';
import '../../css/b/bk1io5_yt.css';
import '../../css/j/jov0hobyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h6nes-d-r"/><path class="bk1io5_yt"/><path class="jov0hobyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-remove-outline"} {...others} />);
}

export default Component;
