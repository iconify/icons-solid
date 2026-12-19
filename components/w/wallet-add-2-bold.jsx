import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwxvntbmd.css';
import '../../css/c/ckgyrccsq.css';
import '../../css/i/i0xgdnbxb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cwxvntbmd"/><path class="ckgyrccsq"/><path class="i0xgdnbxb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-add-2-bold"} {...others} />);
}

export default Component;
