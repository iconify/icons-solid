import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o7oywcber.css';
import '../../css/s/splxb7brz.css';
import '../../css/y/ylxtnebim.css';
import '../../css/v/vmdhbfbmn.css';
import '../../css/m/meszdv7-p.css';
import '../../css/g/gpp3xbbef.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o7oywcber"/><path class="splxb7brz"/><path class="ylxtnebim"/><path class="vmdhbfbmn"/><path class="meszdv7-p"/><path class="gpp3xbbef"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:reply-all-duotone"} {...others} />);
}

export default Component;
