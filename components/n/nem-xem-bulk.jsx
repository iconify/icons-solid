import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rxzovob5o.css';
import '../../css/j/j_1l6lnle.css';
import '../../css/q/q8azp9l6i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rxzovob5o"/><path class="j_1l6lnle"/><path class="q8azp9l6i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:nem-xem-bulk"} {...others} />);
}

export default Component;
