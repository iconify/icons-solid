import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/syq4fbb0v.css';
import '../../css/f/fd6cg_bri.css';
import '../../css/r/rsdzggbiw.css';
import '../../css/q/q7yqsqwho.css';
import '../../css/a/a72gx39ss.css';
import '../../css/y/yu0qlfvqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="syq4fbb0v"/><path class="fd6cg_bri"/><path class="rsdzggbiw"/><path class="q7yqsqwho"/><path class="a72gx39ss"/><path class="yu0qlfvqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:share-broken"} {...others} />);
}

export default Component;
