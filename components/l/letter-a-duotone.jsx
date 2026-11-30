import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rih-4ybge.css';
import '../../css/o/oo2-9e0ny.css';
import '../../css/r/rorrx-bjs.css';
import '../../css/v/vi3n9iish.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rih-4ybge"/><path class="oo2-9e0ny"/><path class="rorrx-bjs"/><path class="vi3n9iish"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:letter-a-duotone"} {...others} />);
}

export default Component;
