import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f1trvukqi.css';
import '../../css/n/n3pd-b71z.css';
import '../../css/h/hy-r6bbjv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="f1trvukqi"/><path class="n3pd-b71z"/><path class="hy-r6bbjv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:milk-bulk"} {...others} />);
}

export default Component;
