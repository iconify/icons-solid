import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xf5wu1bqa.css';
import '../../css/w/wuvqew7wu.css';
import '../../css/f/fn3xczeuc.css';
import '../../css/l/lqrxxtbyq.css';
import '../../css/z/zh5z2zb0i.css';
import '../../css/p/pq61qr3po.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xf5wu1bqa"/><path class="wuvqew7wu"/><path class="fn3xczeuc"/><path class="lqrxxtbyq"/><path class="zh5z2zb0i"/><path class="pq61qr3po"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-4-bold"} {...others} />);
}

export default Component;
