import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/c/cg9b0oh7g.css';
import '../../css/b/bstxfbc9v.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/ykt6fnble.css';
import '../../css/i/inxqpbcjq.css';
import '../../css/b/bdbllrsin.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="cg9b0oh7g"/><path class="bstxfbc9v"/><g class="n52mgrb1s"><path class="ykt6fnble"/><path class="inxqpbcjq"/></g><path class="bdbllrsin"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-add-twotone"} {...others} />);
}

export default Component;
