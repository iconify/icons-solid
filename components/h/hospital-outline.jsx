import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/i/iqa6wmban.css';
import '../../css/e/eboazllew.css';
import '../../css/x/x5xt4-b4q.css';
import '../../css/e/e38a5nt9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="iqa6wmban"/><path class="eboazllew"/><path class="x5xt4-b4q"/><path class="e38a5nt9z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hospital-outline"} {...others} />);
}

export default Component;
