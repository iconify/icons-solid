import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pw15s0b8h.css';
import '../../css/m/m0-tfwbgp.css';
import '../../css/i/ilsffx7gp.css';
import '../../css/e/e9zy6cbfd.css';
import '../../css/b/b26g59b1l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pw15s0b8h"/><path class="m0-tfwbgp"/><path class="ilsffx7gp"/><path class="e9zy6cbfd"/><path class="b26g59b1l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cup-bulk"} {...others} />);
}

export default Component;
