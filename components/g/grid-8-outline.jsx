import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/s/sg-x31bdb.css';
import '../../css/k/ks2_r6bra.css';
import '../../css/g/ghlgp0boq.css';
import '../../css/f/fqrcjl7eb.css';
import '../../css/a/abvd96brc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="sg-x31bdb"/><path class="ks2_r6bra"/><path class="ghlgp0boq"/><path class="fqrcjl7eb"/><path class="abvd96brc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-8-outline"} {...others} />);
}

export default Component;
