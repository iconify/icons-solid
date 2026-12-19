import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qsxsffbce.css';
import '../../css/u/uc8w4lm9c.css';
import '../../css/z/z5i9lpbgy.css';
import '../../css/m/mo0lh8vwu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qsxsffbce"/><path class="uc8w4lm9c"/><path class="z5i9lpbgy"/><path class="mo0lh8vwu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shopping-cart-bold"} {...others} />);
}

export default Component;
