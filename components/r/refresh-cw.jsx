import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tr5pgw_gx.css';
import '../../css/q/qrq72_-8x.css';
import '../../css/a/ajfbzvbnq.css';
import '../../css/v/vxr-ddbnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tr5pgw_gx"/><path class="qrq72_-8x"/><path class="ajfbzvbnq"/><path class="vxr-ddbnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:refresh-cw"} {...others} />);
}

export default Component;
