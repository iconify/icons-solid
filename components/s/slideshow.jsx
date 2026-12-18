import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iqirtnehu.css';
import '../../css/j/jp_sdvkdj.css';
import '../../css/w/wo4n2kbcb.css';
import '../../css/p/pn3ah3bxj.css';
import '../../css/n/no5ed0b2n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="iqirtnehu"/><path class="jp_sdvkdj"/><path class="wo4n2kbcb"/><path class="pn3ah3bxj"/><path class="no5ed0b2n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:slideshow"} {...others} />);
}

export default Component;
