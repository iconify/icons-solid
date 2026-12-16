import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/h/h-j8nfbxg.css';
import '../../css/p/pblxojb9i.css';
import '../../css/u/u-yuu98_f.css';
import '../../css/h/hrplnwlik.css';
import '../../css/x/xwx5qy86i.css';
import '../../css/f/f6jlyebim.css';
import '../../css/w/widch-kmr.css';
import '../../css/e/e9v7_jb6i.css';
import '../../css/u/uo1vxg0qo.css';
import '../../css/k/kunnb7b8o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="h-j8nfbxg wm-shadow"/><path class="pblxojb9i wm-shadow"/><path class="u-yuu98_f wm-shadow"/><path class="hrplnwlik wm-shadow"/><path class="wm-k xwx5qy86i"/><path class="f6jlyebim wm-s"/><path class="widch-kmr wm-s"/><path class="e9v7_jb6i wm-s"/><path class="uo1vxg0qo wm-s"/><path class="kunnb7b8o wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:user-check"} {...others} />);
}

export default Component;
