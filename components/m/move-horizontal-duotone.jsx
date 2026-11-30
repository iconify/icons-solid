import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/ngf773bwj.css';
import '../../css/i/ilxcqcxgf.css';
import '../../css/t/tmpdpnbft.css';
import '../../css/y/yisit52_x.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/s/sxdqr3bbx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ngf773bwj"/><path class="ilxcqcxgf"/><path class="tmpdpnbft"/><path class="yisit52_x"/><path class="x26a8iq1c"/><path class="sxdqr3bbx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:move-horizontal-duotone"} {...others} />);
}

export default Component;
