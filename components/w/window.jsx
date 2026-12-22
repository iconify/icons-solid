import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xv5zt7bom.css';
import '../../css/e/ex2x-wcpk.css';
import '../../css/r/rdp0h7icu.css';
import '../../css/c/cp7db9b1z.css';
import '../../css/u/utpsjbc_t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="xv5zt7bom"/><path class="ex2x-wcpk"/><path class="rdp0h7icu"/><path class="cp7db9b1z"/><path class="utpsjbc_t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:window"} {...others} />);
}

export default Component;
