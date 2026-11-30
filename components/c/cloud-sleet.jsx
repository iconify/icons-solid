import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rrempabjq.css';
import '../../css/g/gua2clgum.css';
import '../../css/x/x53hwxb6b.css';
import '../../css/q/qr1e3-zol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rrempabjq"/><path class="gua2clgum"/><path class="x53hwxb6b"/><path class="qr1e3-zol"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-sleet"} {...others} />);
}

export default Component;
