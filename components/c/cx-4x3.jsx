import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tk6pn2brg.css';
import '../../css/d/dwt66o96v.css';
import '../../css/c/cx15zb7wo.css';
import '../../css/p/p9_tjxb5t.css';
import '../../css/v/vn1itb-0u.css';
import '../../css/e/e9348phnl.css';
import '../../css/m/mawgkib0f.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="tk6pn2brg"/><path class="dwt66o96v"/><circle class="cx15zb7wo"/><path class="p9_tjxb5t"/><path class="vn1itb-0u"/><path class="e9348phnl"/><path class="mawgkib0f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cx-4x3"} {...others} />);
}

export default Component;
