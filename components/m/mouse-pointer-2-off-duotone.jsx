import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z21yfzbos.css';
import '../../css/t/ttw99n7yd.css';
import '../../css/u/uwo_1614e.css';
import '../../css/g/gnqz-2njr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z21yfzbos"/><path class="ttw99n7yd"/><path class="uwo_1614e"/><path class="gnqz-2njr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mouse-pointer-2-off-duotone"} {...others} />);
}

export default Component;
