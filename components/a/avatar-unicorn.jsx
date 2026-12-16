import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/gzk2s3m3g.css';
import '../../css/p/p29phbcqc.css';
import '../../css/l/ltp6fe2td.css';
import '../../css/x/x37lajb5h.css';
import '../../css/n/n8emtg2jg.css';
import '../../css/w/wf7465bpo.css';
import '../../css/w/wumyllfmb.css';
import '../../css/t/t2qdgvdyw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="gzk2s3m3g wm-shadow"/><path class="p29phbcqc"/><path class="ltp6fe2td"/><path class="x37lajb5h"/><path class="n8emtg2jg"/><path class="wf7465bpo wm-a"/><path class="wumyllfmb"/><path class="t2qdgvdyw wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:avatar-unicorn"} {...others} />);
}

export default Component;
