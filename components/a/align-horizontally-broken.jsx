import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yxbdsi_9z.css';
import '../../css/x/x9hsbrbec.css';
import '../../css/r/r4nu1-qcd.css';
import '../../css/q/qsnr311zo.css';
import '../../css/f/fgg1zlbpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yxbdsi_9z"/><path class="x9hsbrbec"/><path class="r4nu1-qcd"/><path class="qsnr311zo"/><path class="fgg1zlbpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-horizontally-broken"} {...others} />);
}

export default Component;
