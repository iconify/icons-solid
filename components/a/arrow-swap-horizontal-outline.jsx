import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i1cloq0vv.css';
import '../../css/v/v4jjyrp8e.css';
import '../../css/x/xndm9u0os.css';
import '../../css/q/qsc4-d6sj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i1cloq0vv"/><path class="v4jjyrp8e"/><path class="xndm9u0os"/><path class="qsc4-d6sj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-swap-horizontal-outline"} {...others} />);
}

export default Component;
