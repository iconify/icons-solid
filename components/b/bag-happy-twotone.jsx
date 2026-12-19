import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/gklhx3bqs.css';
import '../../css/n/n3esynb1r.css';
import '../../css/s/s73pcgi0c.css';
import '../../css/t/tsqfeeb5p.css';
import '../../css/g/g6vr5tzqg.css';
import '../../css/d/dk7ma5pkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><g class="gklhx3bqs"><path class="n3esynb1r"/><path class="s73pcgi0c"/><path class="tsqfeeb5p"/></g><path class="g6vr5tzqg"/><path class="dk7ma5pkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-happy-twotone"} {...others} />);
}

export default Component;
