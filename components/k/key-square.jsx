import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/gcwl9ftlb.css';
import '../../css/b/b7a-1o9cf.css';
import '../../css/j/jxionjbnf.css';
import '../../css/w/we1o4actj.css';
import '../../css/l/lg-8n1num.css';
import '../../css/a/avoxapgey.css';
import '../../css/f/fv1au4kpo.css';
import '../../css/b/b_3g9gawi.css';
import '../../css/i/ixzn3fkzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="gcwl9ftlb"/><path class="b7a-1o9cf"/><path class="jxionjbnf"/><path class="we1o4actj wm-shine"/><path class="lg-8n1num wm-k"/><path class="avoxapgey wm-a"/><path class="fv1au4kpo"/><path class="b_3g9gawi"/><path class="ixzn3fkzr wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:key-square"} {...others} />);
}

export default Component;
