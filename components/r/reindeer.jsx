import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yl_wwebaz.css';
import '../../css/d/dnsc_abpm.css';
import '../../css/w/wz3iusb6x.css';
import '../../css/l/lskygweyu.css';
import '../../css/k/k_8r2yb_u.css';
import '../../css/l/loywp3bix.css';
import '../../css/s/siotk0bct.css';
import '../../css/t/tg8ilqepg.css';
import '../../css/s/ssobbxb1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="yl_wwebaz"/><path class="dnsc_abpm"/><path class="wm-s wz3iusb6x"/><path class="lskygweyu"/><path class="k_8r2yb_u wm-k"/><path class="loywp3bix wm-a"/><path class="siotk0bct wm-s"/><path class="tg8ilqepg"/><path class="ssobbxb1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:reindeer"} {...others} />);
}

export default Component;
