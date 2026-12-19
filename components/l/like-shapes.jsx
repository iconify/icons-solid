import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/ks7h6h1mk.css';
import '../../css/t/t7zcqfbak.css';
import '../../css/m/mtcbmcb5q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="ks7h6h1mk"/><path class="t7zcqfbak"/><path class="mtcbmcb5q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-shapes"} {...others} />);
}

export default Component;
