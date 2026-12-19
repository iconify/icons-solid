import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vbh6a6byw.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';
import '../../css/h/h5aji5brw.css';
import '../../css/f/fungkrp3l.css';
import '../../css/c/c7aetvbvt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vbh6a6byw"/><path class="y8koknbkr"/><path class="is8r5ibtx"/><path class="h5aji5brw"/><path class="fungkrp3l"/><path class="c7aetvbvt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-remove-2-outline"} {...others} />);
}

export default Component;
