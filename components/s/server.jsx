import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/ppferyhfl.css';
import '../../css/e/e_jvt6jrv.css';
import '../../css/s/s_uippdbk.css';
import '../../css/t/tr3frx9dn.css';
import '../../css/k/kjwx_svts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ppferyhfl"/><path class="e_jvt6jrv"/><path class="s_uippdbk"/><path class="tr3frx9dn"/><path class="kjwx_svts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:server"} {...others} />);
}

export default Component;
