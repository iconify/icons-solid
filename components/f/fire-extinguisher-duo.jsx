import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iduq0eb5w.css';
import '../../css/l/lzu6zlyyw.css';
import '../../css/k/k46hcsbog.css';
import '../../css/k/ksyhmon-m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="iduq0eb5w"/><path class="lzu6zlyyw wm-a"/><path class="k46hcsbog"/><path class="ksyhmon-m wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:fire-extinguisher-duo"} {...others} />);
}

export default Component;
