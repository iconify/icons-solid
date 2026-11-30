import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x9chqz2wy.css';
import '../../css/w/w9hlx7bwi.css';
import '../../css/m/m-t_dfbvg.css';
import '../../css/e/eob2zbc5p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x9chqz2wy"/><path class="w9hlx7bwi"/><path class="m-t_dfbvg"/><path class="eob2zbc5p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:venus-filled"} {...others} />);
}

export default Component;
