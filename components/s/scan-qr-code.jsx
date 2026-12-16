import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/a/a9vkqabok.css';
import '../../css/r/r4509t42k.css';
import '../../css/a/ae8rm7b1q.css';
import '../../css/y/yghlbm36f.css';
import '../../css/e/ekb98ge3i.css';
import '../../css/v/v0dmtwb-s.css';
import '../../css/m/myb4xxbvk.css';
import '../../css/l/lxpsbgbfd.css';
import '../../css/t/toi7mccgr.css';
import '../../css/d/dt183mbmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="a9vkqabok wm-shadow"/><path class="r4509t42k"/><path class="ae8rm7b1q"/><path class="yghlbm36f"/><path class="ekb98ge3i"/><path class="v0dmtwb-s"/><path class="myb4xxbvk"/><path class="lxpsbgbfd"/><path class="toi7mccgr wm-shine"/><path class="dt183mbmv wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:scan-qr-code"} {...others} />);
}

export default Component;
