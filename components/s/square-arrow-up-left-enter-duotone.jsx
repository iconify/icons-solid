import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/l/ln2_v4brh.css';
import '../../css/w/wc2b0ie-n.css';
import '../../css/c/c3bbdnb1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="ln2_v4brh"/><path class="wc2b0ie-n"/><path class="c3bbdnb1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-up-left-enter-duotone"} {...others} />);
}

export default Component;
