import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/woxzi003r.css';
import '../../css/a/anz0zgr1w.css';
import '../../css/y/ydkw3d61g.css';
import '../../css/p/psxdvqblc.css';
import '../../css/r/rc-h1fmkl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="woxzi003r"/><path class="anz0zgr1w"/><path class="ydkw3d61g"/><path class="psxdvqblc"/><path class="rc-h1fmkl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-close-broken"} {...others} />);
}

export default Component;
