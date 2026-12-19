import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pfy4pka3z.css';
import '../../css/w/wgkkr2bif.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="pfy4pka3z"/><path class="wgkkr2bif"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:huobi-token-ht"} {...others} />);
}

export default Component;
