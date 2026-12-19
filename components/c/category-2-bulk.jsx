import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hisa6fuzt.css';
import '../../css/c/ce2fphd3c.css';
import '../../css/x/xh_lddbwa.css';
import '../../css/o/oz2obk8pz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hisa6fuzt"/><path class="ce2fphd3c"/><path class="xh_lddbwa"/><path class="oz2obk8pz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:category-2-bulk"} {...others} />);
}

export default Component;
