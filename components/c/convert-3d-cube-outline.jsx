import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t4_xigbdx.css';
import '../../css/h/h-fchobnl.css';
import '../../css/b/btk5yig9a.css';
import '../../css/l/l1wjjrica.css';
import '../../css/y/y80yjub_b.css';
import '../../css/h/h4dbxoqic.css';
import '../../css/c/cqs2ur5ks.css';
import '../../css/y/yol-5ub4k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t4_xigbdx"/><path class="h-fchobnl"/><path class="btk5yig9a"/><path class="l1wjjrica"/><path class="y80yjub_b"/><path class="h4dbxoqic"/><path class="cqs2ur5ks"/><path class="yol-5ub4k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-3d-cube-outline"} {...others} />);
}

export default Component;
