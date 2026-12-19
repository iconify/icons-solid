import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y9_xqgd5p.css';
import '../../css/b/bjktlbbdu.css';
import '../../css/a/a07m1xnxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="y9_xqgd5p"/><path class="bjktlbbdu"/><path class="a07m1xnxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-item-bold"} {...others} />);
}

export default Component;
