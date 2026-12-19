import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e3_atbbbp.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oyxe4abcb.css';
import '../../css/w/wd-x50bkv.css';
import '../../css/e/e2nenyb0o.css';
import '../../css/q/q9pa835-b.css';
import '../../css/r/r740x0rmp.css';
import '../../css/i/is40cccyg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e3_atbbbp secondary"/><g class="dt0cm9dhy primary"><path class="oyxe4abcb"/><path class="wd-x50bkv"/><path class="e2nenyb0o"/><path class="q9pa835-b"/><path class="r740x0rmp"/><path class="is40cccyg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:circuit-relay-duo"} {...others} />);
}

export default Component;
