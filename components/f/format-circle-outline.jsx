import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tokd-vbbq.css';
import '../../css/j/j5pwy0suv.css';
import '../../css/r/rqy1etelp.css';
import '../../css/a/aw6lt_but.css';
import '../../css/v/v_bndhbpw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tokd-vbbq"/><path class="j5pwy0suv"/><path class="rqy1etelp"/><path class="aw6lt_but"/><path class="v_bndhbpw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:format-circle-outline"} {...others} />);
}

export default Component;
