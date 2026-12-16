import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h-bozac-i.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/i/ihk16bb8f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h-bozac-i"/><path class="qr4ochb5c wm-s"/><path class="ihk16bb8f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:droplet-off-duo"} {...others} />);
}

export default Component;
