import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e5fot2b8w.css';
import '../../css/e/ep-2zachu.css';
import '../../css/f/f-bp2hbkn.css';
import '../../css/o/opkjgccpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e5fot2b8w"/><path class="ep-2zachu"/><path class="f-bp2hbkn"/><path class="opkjgccpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sword"} {...others} />);
}

export default Component;
