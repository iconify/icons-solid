import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bz-juccva.css';
import '../../css/y/yxjw7_bxa.css';
import '../../css/u/uvza8hb_a.css';
import '../../css/r/rreuynbwq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="bz-juccva"/><path class="yxjw7_bxa"/><path class="uvza8hb_a"/><path class="rreuynbwq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:globe-clock-duotone"} {...others} />);
}

export default Component;
