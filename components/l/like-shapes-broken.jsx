import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/t7zcqfbak.css';
import '../../css/m/mtcbmcb5q.css';
import '../../css/n/n9lbesqll.css';
import '../../css/f/fzju_2z3g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="t7zcqfbak"/><path class="mtcbmcb5q"/><path class="n9lbesqll"/><path class="fzju_2z3g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-shapes-broken"} {...others} />);
}

export default Component;
