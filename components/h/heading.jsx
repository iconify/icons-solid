import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x537r-bhs.css';
import '../../css/p/pxm31nsma.css';
import '../../css/i/i4qhi8b3h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x537r-bhs"/><path class="pxm31nsma"/><path class="i4qhi8b3h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:heading"} {...others} />);
}

export default Component;
