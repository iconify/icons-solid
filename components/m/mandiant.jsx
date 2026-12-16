import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mjhx_yb_c.css';
import '../../css/z/z81nucj4v.css';
import '../../css/q/q43y6bbsh.css';
import '../../css/n/nx-r6rbug.css';
import '../../css/f/fe1zx_51w.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="mjhx_yb_c"/><path class="z81nucj4v"/><path class="q43y6bbsh"/><path class="nx-r6rbug"/><path class="fe1zx_51w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"gcp:mandiant"} {...others} />);
}

export default Component;
