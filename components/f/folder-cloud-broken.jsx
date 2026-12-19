import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/b/b4y6zmbwq.css';
import '../../css/h/h_lfbsfnr.css';
import '../../css/r/rhlcmibha.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="b4y6zmbwq"/><path class="h_lfbsfnr"/><path class="rhlcmibha"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-cloud-broken"} {...others} />);
}

export default Component;
