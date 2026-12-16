import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sj1rhmb8g.css';
import '../../css/u/uq15oihif.css';
import '../../css/r/rn9at4brp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sj1rhmb8g"/><path class="uq15oihif"/><path class="rn9at4brp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:mic-2-duo"} {...others} />);
}

export default Component;
