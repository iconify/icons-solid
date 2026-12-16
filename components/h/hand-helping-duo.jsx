import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ciqxuobdw.css';
import '../../css/q/qobyozbzn.css';
import '../../css/l/lynhsacji.css';
import '../../css/y/yb469hb_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ciqxuobdw"/><path class="qobyozbzn wm-a"/><path class="lynhsacji"/><path class="yb469hb_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-helping-duo"} {...others} />);
}

export default Component;
