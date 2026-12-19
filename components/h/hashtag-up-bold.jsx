import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t_thyab9e.css';
import '../../css/x/xev8vlbhy.css';
import '../../css/o/ow86d7rmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t_thyab9e"/><path class="xev8vlbhy"/><path class="ow86d7rmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-up-bold"} {...others} />);
}

export default Component;
