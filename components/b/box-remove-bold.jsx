import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xeoj6hw6u.css';
import '../../css/b/bill61big.css';
import '../../css/s/ssuomdbnv.css';
import '../../css/j/j5bml8zhm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xeoj6hw6u"/><path class="bill61big"/><path class="ssuomdbnv"/><path class="j5bml8zhm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-remove-bold"} {...others} />);
}

export default Component;
