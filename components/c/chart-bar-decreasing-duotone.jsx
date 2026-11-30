import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w7ev3oimy.css';
import '../../css/e/epxa77b9s.css';
import '../../css/p/pf3ac0b7q.css';
import '../../css/i/ite603bkt.css';
import '../../css/v/vajax-0mf.css';
import '../../css/d/d-kd4zb6l.css';
import '../../css/j/j4po9lbmx.css';
import '../../css/k/kq4srebpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w7ev3oimy"/><path class="epxa77b9s"/><path class="pf3ac0b7q"/><path class="ite603bkt"/><path class="vajax-0mf"/><path class="d-kd4zb6l"/><path class="j4po9lbmx"/><path class="kq4srebpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-bar-decreasing-duotone"} {...others} />);
}

export default Component;
