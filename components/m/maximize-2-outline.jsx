import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mrobf1bfk.css';
import '../../css/b/b8igczdra.css';
import '../../css/u/uu5k5sn8z.css';
import '../../css/o/os6cqybed.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mrobf1bfk"/><path class="b8igczdra"/><path class="uu5k5sn8z"/><path class="os6cqybed"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-2-outline"} {...others} />);
}

export default Component;
