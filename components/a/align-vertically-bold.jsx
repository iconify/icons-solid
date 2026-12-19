import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q--ab44qw.css';
import '../../css/o/oxe-ryi5u.css';
import '../../css/f/fdftzv1hv.css';
import '../../css/l/lp5lzebxf.css';
import '../../css/x/xddxg9qxd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="q--ab44qw"/><path class="oxe-ryi5u"/><path class="fdftzv1hv"/><path class="lp5lzebxf"/><path class="xddxg9qxd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-vertically-bold"} {...others} />);
}

export default Component;
