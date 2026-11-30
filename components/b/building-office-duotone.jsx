import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aehrlhbbr.css';
import '../../css/e/ey9z_0g1s.css';
import '../../css/o/oci_ykbyh.css';
import '../../css/g/g0k5_ba-r.css';
import '../../css/g/g-kxtub0i.css';
import '../../css/y/y6yhhzb5a.css';
import '../../css/w/wnuevgxub.css';
import '../../css/d/d53vdpb9w.css';
import '../../css/j/jzujznm1w.css';
import '../../css/i/i22unkbrl.css';
import '../../css/o/o645vrb8b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="aehrlhbbr"/><path class="ey9z_0g1s"/><path class="oci_ykbyh"/><path class="g0k5_ba-r"/><path class="g-kxtub0i"/><path class="y6yhhzb5a"/><path class="wnuevgxub"/><path class="d53vdpb9w"/><path class="jzujznm1w"/><path class="i22unkbrl"/><path class="o645vrb8b"/><path class="aehrlhbbr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:building-office-duotone"} {...others} />);
}

export default Component;
