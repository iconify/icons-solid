import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t_ns-ipts.css';
import '../../css/m/mk198rbys.css';
import '../../css/b/bnnnmxb-h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t_ns-ipts wm-k"/><path class="mk198rbys wm-a"/><path class="bnnnmxb-h wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:surfboard"} {...others} />);
}

export default Component;
