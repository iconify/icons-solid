import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e_29hit8n.css';
import '../../css/a/a129qk3eg.css';
import '../../css/w/wpoy4hbsa.css';
import '../../css/x/x9ahn40kq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e_29hit8n"/><path class="a129qk3eg"/><path class="wpoy4hbsa"/><path class="x9ahn40kq"/><path class="e_29hit8n"/><path class="a129qk3eg"/><path class="wpoy4hbsa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:radiation-duotone"} {...others} />);
}

export default Component;
