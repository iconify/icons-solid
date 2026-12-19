import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/q/qb5xm4-1x.css';
import '../../css/l/lk6c1cc5t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dc5vknbtb"/><path class="qb5xm4-1x"/><path class="lk6c1cc5t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-2-bulk"} {...others} />);
}

export default Component;
