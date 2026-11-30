import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t8hqqactl.css';
import '../../css/i/i58tk4-wx.css';
import '../../css/a/a5_-g0b0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t8hqqactl"/><path class="t8hqqactl"/><path class="i58tk4-wx"/><path class="a5_-g0b0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:megaphone-duotone"} {...others} />);
}

export default Component;
