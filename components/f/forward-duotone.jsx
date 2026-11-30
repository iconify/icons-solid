import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/znvy6ch8b.css';
import '../../css/q/quy78vbgm.css';
import '../../css/n/nvdxwbubx.css';
import '../../css/t/t7v5ahmne.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="znvy6ch8b"/><path class="quy78vbgm"/><path class="nvdxwbubx"/><path class="t7v5ahmne"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:forward-duotone"} {...others} />);
}

export default Component;
