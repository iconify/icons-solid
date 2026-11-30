import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/veojbacef.css';
import '../../css/x/x9ahn40kq.css';
import '../../css/p/p3g_bpgii.css';
import '../../css/a/a527fvb7j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="veojbacef"/><path class="x9ahn40kq"/><path class="p3g_bpgii"/><path class="a527fvb7j"/><path class="veojbacef"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:briefcase-business-duotone"} {...others} />);
}

export default Component;
