import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h4uevr50u.css';
import '../../css/h/h5gq_ebyl.css';
import '../../css/l/l9lv5_bcf.css';
import '../../css/f/fuqg5jnxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h4uevr50u wm-a"/><path class="h5gq_ebyl wm-a"/><path class="l9lv5_bcf"/><path class="fuqg5jnxz wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-scan-duo"} {...others} />);
}

export default Component;
