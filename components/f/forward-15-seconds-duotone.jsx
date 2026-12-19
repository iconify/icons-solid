import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w5s5gzzmg.css';
import '../../css/s/sfgq-giep.css';
import '../../css/a/ar4r6p9hu.css';
import '../../css/l/l7jqtof5o.css';
import '../../css/p/pi1csw3jw.css';
import '../../css/v/v06wws4gt.css';
import '../../css/n/n6_rrqi1e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w5s5gzzmg"/><path class="sfgq-giep"/><path class="ar4r6p9hu"/></g><path class="l7jqtof5o"/><path class="pi1csw3jw"/><path class="v06wws4gt"/><path class="n6_rrqi1e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-15-seconds-duotone"} {...others} />);
}

export default Component;
