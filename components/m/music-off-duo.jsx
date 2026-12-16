import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d0va1t33w.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/i/i4l-9hfqk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d0va1t33w"/><path class="qr4ochb5c wm-s"/><path class="i4l-9hfqk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:music-off-duo"} {...others} />);
}

export default Component;
