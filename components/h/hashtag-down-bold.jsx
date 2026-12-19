import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t_thyab9e.css';
import '../../css/x/xev8vlbhy.css';
import '../../css/b/buu_fir2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t_thyab9e"/><path class="xev8vlbhy"/><path class="buu_fir2w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-down-bold"} {...others} />);
}

export default Component;
