import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/crk_gxa3y.css';
import '../../css/d/d46auhb6a.css';
import '../../css/w/w3dzv5bev.css';
import '../../css/t/t92ibvzyh.css';
import '../../css/v/v2ytwvbgv.css';
import '../../css/e/emcpcmfiw.css';
import '../../css/s/s7vqs6tan.css';
import '../../css/x/xavcg87es.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="crk_gxa3y"/><path class="d46auhb6a"/><path class="w3dzv5bev"/><path class="t92ibvzyh"/><path class="v2ytwvbgv"/><path class="emcpcmfiw"/><path class="s7vqs6tan"/><path class="xavcg87es"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driver-2-bulk"} {...others} />);
}

export default Component;
