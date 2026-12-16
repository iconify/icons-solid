import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wqrq_b82o.css';
import '../../css/p/pvh_w0bfl.css';
import '../../css/z/z_zxarq2w.css';
import '../../css/m/m-1gnccdr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow wqrq_b82o"/><path class="pvh_w0bfl wm-shadow"/><path class="z_zxarq2w"/><path class="m-1gnccdr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:aperture"} {...others} />);
}

export default Component;
