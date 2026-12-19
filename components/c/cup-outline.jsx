import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x_xa2bcjm.css';
import '../../css/v/vfsq62whb.css';
import '../../css/w/wir0evb4k.css';
import '../../css/o/of0klfbsy.css';
import '../../css/j/jalu6wb7i.css';
import '../../css/z/zz0xb6ltm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x_xa2bcjm"/><path class="vfsq62whb"/><path class="wir0evb4k"/><path class="of0klfbsy"/><path class="jalu6wb7i"/><path class="zz0xb6ltm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cup-outline"} {...others} />);
}

export default Component;
