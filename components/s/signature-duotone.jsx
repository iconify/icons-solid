import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ymqby9u-z.css';
import '../../css/i/i6f--khoc.css';
import '../../css/r/r9r2exbuw.css';
import '../../css/b/bos0j4biy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ymqby9u-z"/><path class="i6f--khoc"/><path class="r9r2exbuw"/><path class="bos0j4biy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:signature-duotone"} {...others} />);
}

export default Component;
