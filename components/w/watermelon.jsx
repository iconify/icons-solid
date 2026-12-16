import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wwvdl-h_f.css';
import '../../css/h/h-xt0z5nn.css';
import '../../css/g/gbxhy2htb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wwvdl-h_f"/><path class="h-xt0z5nn wm-a"/><path class="gbxhy2htb wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:watermelon"} {...others} />);
}

export default Component;
