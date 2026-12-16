import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l4shscbig.css';
import '../../css/b/b879pvl6u.css';
import '../../css/p/p0jioc1jc.css';
import '../../css/r/rw6s4zb2o.css';
import '../../css/v/v3_rrppmu.css';
import '../../css/g/gx8nls0ez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="l4shscbig wm-shadow"/><path class="b879pvl6u wm-shadow"/><path class="p0jioc1jc"/><path class="rw6s4zb2o"/><path class="v3_rrppmu"/><path class="gx8nls0ez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:washing-machine"} {...others} />);
}

export default Component;
