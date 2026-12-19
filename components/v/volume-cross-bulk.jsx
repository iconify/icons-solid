import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u7u3kdoco.css';
import '../../css/u/uetgp1ezq.css';
import '../../css/c/c5y7y5btm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="u7u3kdoco"/><path class="uetgp1ezq"/><path class="c5y7y5btm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-cross-bulk"} {...others} />);
}

export default Component;
