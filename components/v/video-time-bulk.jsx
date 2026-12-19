import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gfn6nnmqt.css';
import '../../css/x/xvuj4yb_m.css';
import '../../css/a/a1ipgvb1k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gfn6nnmqt"/><path class="xvuj4yb_m"/><path class="a1ipgvb1k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-time-bulk"} {...others} />);
}

export default Component;
