import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q7nzvgbyu.css';
import '../../css/a/atr6ypzep.css';
import '../../css/x/xizpx3bhu.css';
import '../../css/p/p-tw71bci.css';
import '../../css/k/kwtog-bfi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="q7nzvgbyu"/><path class="atr6ypzep"/><path class="xizpx3bhu"/><path class="p-tw71bci"/><path class="kwtog-bfi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:routing-bulk"} {...others} />);
}

export default Component;
