import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vu9rmqb3b.css';
import '../../css/d/d565nc_nz.css';
import '../../css/f/fffzygblu.css';
import '../../css/x/x5shggybe.css';
import '../../css/k/k5954e39z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vu9rmqb3b wm-k"/><path class="d565nc_nz wm-k"/><path class="fffzygblu wm-k"/><path class="wm-k x5shggybe"/><path class="k5954e39z wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:stocking"} {...others} />);
}

export default Component;
