import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n1nj7yblb.css';
import '../../css/o/okbwhdgkj.css';
import '../../css/x/xm1g_6quu.css';
import '../../css/l/la3pg5h8q.css';
import '../../css/o/owv39wbil.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="n1nj7yblb"/><path class="okbwhdgkj"/><path class="xm1g_6quu"/><path class="la3pg5h8q"/><path class="owv39wbil"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-filter-bulk"} {...others} />);
}

export default Component;
