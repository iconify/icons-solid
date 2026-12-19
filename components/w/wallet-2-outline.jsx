import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lk6c1cc5t.css';
import '../../css/k/kv1bw57od.css';
import '../../css/o/o8q84llhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lk6c1cc5t"/><path class="kv1bw57od"/><path class="o8q84llhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-2-outline"} {...others} />);
}

export default Component;
