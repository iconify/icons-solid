import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zf5km8q_i.css';
import '../../css/k/kugbxkmug.css';
import '../../css/o/os3embb1k.css';
import '../../css/b/bpz_jw8yc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zf5km8q_i"/><path class="kugbxkmug"/><path class="zf5km8q_i"/><path class="kugbxkmug"/><path class="os3embb1k"/><path class="bpz_jw8yc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pills-duotone"} {...others} />);
}

export default Component;
