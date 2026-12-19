import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kz0poziid.css';
import '../../css/f/f_c6ixbuh.css';
import '../../css/d/djlffebwd.css';
import '../../css/k/kew4utq_e.css';
import '../../css/y/yz0c0hbry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kz0poziid"/><path class="f_c6ixbuh"/><path class="djlffebwd"/><path class="kew4utq_e"/><path class="yz0c0hbry"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:milk-outline"} {...others} />);
}

export default Component;
