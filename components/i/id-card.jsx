import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/jg-dfnblb.css';
import '../../css/k/kl7b665nz.css';
import '../../css/w/wn06k4fhw.css';
import '../../css/r/rbww0i64k.css';
import '../../css/e/efqwdjb0c.css';
import '../../css/v/vds8lylzd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="jg-dfnblb"/><path class="kl7b665nz"/><path class="wn06k4fhw"/><path class="rbww0i64k"/><path class="efqwdjb0c"/><path class="vds8lylzd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:id-card"} {...others} />);
}

export default Component;
