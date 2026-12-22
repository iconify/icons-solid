import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bawju986d.css';
import '../../css/a/axxez2bgo.css';
import '../../css/f/fsb42jf2u.css';
import '../../css/p/ptp8evb5u.css';
import '../../css/q/qpuk6ng2n.css';
import '../../css/k/kxt9a45qy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="bawju986d"/><path class="axxez2bgo"/><path class="fsb42jf2u"/><path class="ptp8evb5u"/><path class="qpuk6ng2n"/><path class="kxt9a45qy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:git-graph"} {...others} />);
}

export default Component;
