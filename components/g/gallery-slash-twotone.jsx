import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lj26c58rn.css';
import '../../css/n/n9amm9b5q.css';
import '../../css/r/rsrhfac5n.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/f/fw4-yvddq.css';
import '../../css/a/a49m97qdq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lj26c58rn"/><path class="n9amm9b5q"/><path class="rsrhfac5n"/><g class="n52mgrb1s"><path class="fw4-yvddq"/><path class="a49m97qdq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-slash-twotone"} {...others} />);
}

export default Component;
