import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/li7-o9bog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="li7-o9bog"/><path class="li7-o9bog"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fortran-logo-duotone"} {...others} />);
}

export default Component;
