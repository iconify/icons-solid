import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hqvze7bxl.css';
import '../../css/z/zli59_b5z.css';
import '../../css/s/shq1srnca.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hqvze7bxl"/><path class="zli59_b5z"/><path class="shq1srnca"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:eraser-duotone"} {...others} />);
}

export default Component;
