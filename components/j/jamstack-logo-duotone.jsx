import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/is8i5lbij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="is8i5lbij"/><path class="is8i5lbij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:jamstack-logo-duotone"} {...others} />);
}

export default Component;
