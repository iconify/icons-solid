import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x6d8uwmur.css';
import '../../css/j/j2w047pqg.css';
import '../../css/j/jah98kbdk.css';
import '../../css/m/mz1fjac3n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x6d8uwmur"/><path class="j2w047pqg"/><path class="jah98kbdk"/><path class="mz1fjac3n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-cirlce-add-bulk"} {...others} />);
}

export default Component;
