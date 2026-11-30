import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qdc4etj7s.css';
import '../../css/a/a9cts-2ro.css';
import '../../css/z/zhbrk5b8c.css';
import '../../css/m/mbbgrybse.css';
import '../../css/x/x_rldrgdk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qdc4etj7s"/><path class="a9cts-2ro"/><path class="zhbrk5b8c"/><path class="mbbgrybse"/><path class="a9cts-2ro"/><path class="x_rldrgdk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:soap-duotone"} {...others} />);
}

export default Component;
