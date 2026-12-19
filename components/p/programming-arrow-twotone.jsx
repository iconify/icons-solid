import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/po4ixjbcr.css';
import '../../css/l/lh6s62bie.css';
import '../../css/k/kjsc5zwby.css';
import '../../css/y/ycycu14lz.css';
import '../../css/x/xxme0bc9p.css';
import '../../css/x/xqdf08b9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="po4ixjbcr"/><path class="lh6s62bie"/></g><path class="kjsc5zwby"/><path class="ycycu14lz"/><path class="xxme0bc9p"/><path class="xqdf08b9n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:programming-arrow-twotone"} {...others} />);
}

export default Component;
