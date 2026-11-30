import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xei8c9bam.css';
import '../../css/c/czfs7wbhe.css';
import '../../css/w/wrte12bjr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xei8c9bam"/><path class="czfs7wbhe"/><path class="czfs7wbhe"/><path class="wrte12bjr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-round-duotone"} {...others} />);
}

export default Component;
