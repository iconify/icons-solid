import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e_p600b_b.css';
import '../../css/a/aobijxokk.css';
import '../../css/y/yct43ccwu.css';
import '../../css/g/gisne_b3y.css';
import '../../css/h/h9r8npbau.css';
import '../../css/r/rbkm8kb3k.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="e_p600b_b"/><path class="aobijxokk"/><path class="yct43ccwu"/><path class="gisne_b3y"/><path class="h9r8npbau"/><path class="rbkm8kb3k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cf-4x3"} {...others} />);
}

export default Component;
