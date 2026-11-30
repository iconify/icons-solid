import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pxgijf-4n.css';
import '../../css/w/wy_vpedxn.css';
import '../../css/d/dy5rzeb6i.css';
import '../../css/s/s5u3hnupm.css';
import '../../css/b/bzz34hdxj.css';
import '../../css/z/zyz36ibdg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pxgijf-4n"/><path class="wy_vpedxn"/><path class="dy5rzeb6i"/><path class="s5u3hnupm"/><path class="bzz34hdxj"/><path class="zyz36ibdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calendar-check"} {...others} />);
}

export default Component;
