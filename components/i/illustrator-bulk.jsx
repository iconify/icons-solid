import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uof961nso.css';
import '../../css/f/fuiwr3bbs.css';
import '../../css/p/pw-hr4bza.css';
import '../../css/r/rz-6417kc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uof961nso"/><path class="fuiwr3bbs"/><path class="pw-hr4bza"/><path class="rz-6417kc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:illustrator-bulk"} {...others} />);
}

export default Component;
