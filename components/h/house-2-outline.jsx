import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/e/e19b9jwpa.css';
import '../../css/g/gyck-d8xq.css';
import '../../css/w/wv71sqxpu.css';
import '../../css/m/m56ozq12f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="e19b9jwpa"/><path class="gyck-d8xq"/><path class="wv71sqxpu"/><path class="m56ozq12f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:house-2-outline"} {...others} />);
}

export default Component;
