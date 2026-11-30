import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cmdb48b0v.css';
import '../../css/s/smobxabgn.css';
import '../../css/s/snd731zud.css';
import '../../css/s/sa64qow-s.css';
import '../../css/q/qjavnub5p.css';
import '../../css/w/wj2bk6xwk.css';
import '../../css/m/m7983bbfr.css';
import '../../css/q/qjv88ob2e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cmdb48b0v"/><path class="smobxabgn"/><path class="snd731zud"/><path class="sa64qow-s"/><path class="qjavnub5p"/><path class="wj2bk6xwk"/><path class="m7983bbfr"/><path class="qjv88ob2e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:line-height-duotone"} {...others} />);
}

export default Component;
