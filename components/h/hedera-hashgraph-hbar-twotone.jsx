import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/n/nfrr6qb4w.css';
import '../../css/z/zy6n7d8ee.css';
import '../../css/k/kxld8eb0s.css';
import '../../css/m/mokf98bum.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="nfrr6qb4w"/><path class="zy6n7d8ee"/><path class="kxld8eb0s"/><path class="mokf98bum"/></g><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hedera-hashgraph-hbar-twotone"} {...others} />);
}

export default Component;
