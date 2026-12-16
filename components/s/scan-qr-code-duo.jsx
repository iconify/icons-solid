import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h4x00kfyy.css';
import '../../css/k/kxx5kob7m.css';
import '../../css/l/l9lv5_bcf.css';
import '../../css/t/tex0h9kvq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h4x00kfyy"/><path class="kxx5kob7m wm-a"/><path class="l9lv5_bcf"/><path class="tex0h9kvq wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:scan-qr-code-duo"} {...others} />);
}

export default Component;
