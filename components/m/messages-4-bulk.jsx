import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r1xginb6c.css';
import '../../css/u/ussc_er0l.css';
import '../../css/m/m_v2wfb0t.css';
import '../../css/j/jys9tkz_t.css';
import '../../css/p/pm9uagbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r1xginb6c"/><path class="ussc_er0l"/><path class="m_v2wfb0t"/><path class="jys9tkz_t"/><path class="pm9uagbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-4-bulk"} {...others} />);
}

export default Component;
