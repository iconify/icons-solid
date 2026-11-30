import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sha3jiduo.css';
import '../../css/m/mivel__yn.css';
import '../../css/s/sx-y1rbua.css';
import '../../css/w/wg6rfzbnb.css';
import '../../css/e/eh6-ngbko.css';
import '../../css/z/z5hbtibdr.css';
import '../../css/z/zv1v6bc5m.css';
import '../../css/m/mddx-8t_y.css';
import '../../css/x/xepl76vmn.css';
import '../../css/x/xh9cwfbas.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sha3jiduo"/><path class="mivel__yn"/><path class="sx-y1rbua"/><path class="wg6rfzbnb"/><path class="eh6-ngbko"/><path class="z5hbtibdr"/><path class="zv1v6bc5m"/><path class="mddx-8t_y"/><path class="xepl76vmn"/><path class="xh9cwfbas"/><path class="mivel__yn"/><path class="sx-y1rbua"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tractor-duotone"} {...others} />);
}

export default Component;
