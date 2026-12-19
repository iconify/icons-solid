import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c386cobzn.css';
import '../../css/g/g07s71eop.css';
import '../../css/x/xbij6_b1z.css';
import '../../css/g/gkija1baz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c386cobzn"/><path class="g07s71eop"/><path class="xbij6_b1z"/><path class="gkija1baz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mirroring-screen-outline"} {...others} />);
}

export default Component;
