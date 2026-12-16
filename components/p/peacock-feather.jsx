import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/p_vt1dbsg.css';
import '../../css/j/jqlxe1bqj.css';
import '../../css/a/apxx_o78y.css';
import '../../css/t/t1_-wpbqq.css';
import '../../css/f/f3ugsrbrj.css';
import '../../css/x/x45co_bpp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="p_vt1dbsg"/><path class="jqlxe1bqj"/><path class="apxx_o78y wm-shine"/><path class="t1_-wpbqq wm-k"/><path class="f3ugsrbrj wm-a"/><path class="wm-deco x45co_bpp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:peacock-feather"} {...others} />);
}

export default Component;
