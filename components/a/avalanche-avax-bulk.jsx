import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sil_sccxq.css';
import '../../css/y/yidd6ybob.css';
import '../../css/a/ap2ilbblh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="sil_sccxq"/><path class="yidd6ybob"/><path class="ap2ilbblh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:avalanche-avax-bulk"} {...others} />);
}

export default Component;
