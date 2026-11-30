import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nkfk4cbel.css';
import '../../css/q/qjxkv_33r.css';
import '../../css/c/czfs7wbhe.css';
import '../../css/q/q7qz40b5j.css';
import '../../css/o/op-4jwb8v.css';
import '../../css/d/dh7p_9x1d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nkfk4cbel"/><path class="qjxkv_33r"/><path class="czfs7wbhe"/><path class="q7qz40b5j"/><path class="op-4jwb8v"/><path class="dh7p_9x1d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-round-exclamation-point-filled"} {...others} />);
}

export default Component;
