import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hen4iobmm.css';
import '../../css/m/me9u_gb5z.css';
import '../../css/b/b59flwqen.css';
import '../../css/f/fkfo3qbfg.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="hen4iobmm"/><path class="me9u_gb5z"/><path class="b59flwqen"/><path class="fkfo3qbfg"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hedera-hashgraph-hbar"} {...others} />);
}

export default Component;
