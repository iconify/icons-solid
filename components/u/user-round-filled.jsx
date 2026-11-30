import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vdm1uq8wr.css';
import '../../css/q/qjxkv_33r.css';
import '../../css/c/czfs7wbhe.css';
import '../../css/w/wrte12bjr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vdm1uq8wr"/><path class="qjxkv_33r"/><path class="czfs7wbhe"/><path class="wrte12bjr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-round-filled"} {...others} />);
}

export default Component;
