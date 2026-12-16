import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lfk5iybec.css';
import '../../css/h/htm30dbpz.css';
import '../../css/m/mq95f_bbk.css';
import '../../css/q/qopt73tiq.css';
import '../../css/n/npisoxbxp.css';
import '../../css/z/zkjcm-oxj.css';
import '../../css/r/re10ybczc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lfk5iybec wm-shadow"/><path class="htm30dbpz wm-k"/><path class="mq95f_bbk wm-k"/><path class="qopt73tiq wm-k"/><path class="npisoxbxp wm-k"/><path class="wm-k zkjcm-oxj"/><path class="re10ybczc wm-shine"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:arrow-down-up"} {...others} />);
}

export default Component;
