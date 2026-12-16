import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pyqqyobiw.css';
import '../../css/s/sukohubkj.css';
import '../../css/d/d9068bb3u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pyqqyobiw"/><path class="sukohubkj wm-a"/><path class="d9068bb3u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chart-waterfall-duo"} {...others} />);
}

export default Component;
