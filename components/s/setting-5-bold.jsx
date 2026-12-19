import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/deqheyb2n.css';
import '../../css/s/sp1bhrs3k.css';
import '../../css/h/hw-z1qbbb.css';
import '../../css/f/flonc0b9e.css';
import '../../css/x/xmcu7zbdj.css';
import '../../css/z/zrxcc59sn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="deqheyb2n"/><path class="sp1bhrs3k"/><path class="hw-z1qbbb"/><path class="flonc0b9e"/><path class="xmcu7zbdj"/><path class="zrxcc59sn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-5-bold"} {...others} />);
}

export default Component;
