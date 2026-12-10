import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c7wopb2xm.css';
import '../../css/e/e34luy74j.css';
import '../../css/z/zqfqgnmeq.css';
import '../../css/a/atho71akl.css';
import '../../css/t/tfn7r0bbo.css';
import '../../css/j/jofj5wmpb.css';
import '../../css/g/g_4szgbtw.css';
import '../../css/o/ozy87ffiv.css';
import '../../css/l/lno7goxki.css';
import '../../css/m/mqckbyj5e.css';
import '../../css/o/om7bmkbmq.css';
import '../../css/q/qnn8odbgl.css';
import '../../css/g/geqfoyb1p.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="c7wopb2xm"/><rect class="e34luy74j"/><path class="zqfqgnmeq"/><path class="atho71akl"/><path class="tfn7r0bbo"/><rect class="jofj5wmpb"/><path class="g_4szgbtw"/><path class="ozy87ffiv"/><path class="lno7goxki"/><rect class="mqckbyj5e"/><path class="om7bmkbmq"/><path class="qnn8odbgl"/><path class="geqfoyb1p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:dockhand"} {...others} />);
}

export default Component;
