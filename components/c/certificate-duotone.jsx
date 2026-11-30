import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n9gq2_n9y.css';
import '../../css/w/wri66bbgk.css';
import '../../css/x/xd0jaac1o.css';
import '../../css/r/ry9a6ksrn.css';
import '../../css/b/b7retibla.css';
import '../../css/g/g9_x3sqrx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n9gq2_n9y"/><path class="wri66bbgk"/><path class="xd0jaac1o"/><path class="ry9a6ksrn"/><path class="b7retibla"/><path class="g9_x3sqrx"/><path class="wri66bbgk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:certificate-duotone"} {...others} />);
}

export default Component;
