import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rjwg25uvv.css';
import '../../css/e/e5j6rebhe.css';
import '../../css/w/wkwa9saxu.css';
import '../../css/q/q_gwb-3_h.css';
import '../../css/a/aco6a6byu.css';
import '../../css/j/j5d06wbxp.css';
import '../../css/h/h6htgowwk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rjwg25uvv wm-shadow"/><path class="e5j6rebhe"/><path class="wkwa9saxu"/><path class="q_gwb-3_h"/><path class="aco6a6byu"/><path class="j5d06wbxp wm-shine"/><path class="h6htgowwk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:abacus"} {...others} />);
}

export default Component;
