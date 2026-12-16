import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g-g9tgyve.css';
import '../../css/b/btpssibvm.css';
import '../../css/v/vi3lb2qzp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g-g9tgyve"/><path class="btpssibvm wm-a"/><path class="vi3lb2qzp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:map-pinned"} {...others} />);
}

export default Component;
