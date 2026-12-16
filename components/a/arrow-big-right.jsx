import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zgyup1bqi.css';
import '../../css/v/vxjh_2oft.css';
import '../../css/a/a9w7w2_zr.css';
import '../../css/q/qrakpfb7d.css';
import '../../css/o/of0xeebaa.css';
import '../../css/f/f9o20mo2u.css';
import '../../css/c/c9xjvlbuq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow zgyup1bqi"/><path class="vxjh_2oft"/><path class="a9w7w2_zr"/><path class="qrakpfb7d"/><path class="of0xeebaa"/><path class="f9o20mo2u wm-shine"/><path class="c9xjvlbuq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:arrow-big-right"} {...others} />);
}

export default Component;
