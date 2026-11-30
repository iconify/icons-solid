import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vdv4rbi6f.css';
import '../../css/v/vcl28wbqz.css';
import '../../css/i/ivc0p9bus.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vdv4rbi6f"/><path class="vcl28wbqz"/><path class="ivc0p9bus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:nepali-rupee"} {...others} />);
}

export default Component;
