import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vrlh4gbvj.css';
import '../../css/w/w2ypo-s-g.css';
import '../../css/f/fp7zp4u9l.css';
import '../../css/j/j2yjfnjgd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vrlh4gbvj"/><path class="w2ypo-s-g"/><path class="fp7zp4u9l"/><path class="j2yjfnjgd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airdrop-bulk"} {...others} />);
}

export default Component;
