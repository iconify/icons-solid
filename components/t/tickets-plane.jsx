import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qp4wk3bgz.css';
import '../../css/p/pb7orxz5u.css';
import '../../css/f/fh13fid9t.css';
import '../../css/z/zh1dode_m.css';
import '../../css/y/yiiq16piw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="qp4wk3bgz wm-shadow"/><path class="pb7orxz5u"/><path class="fh13fid9t"/><path class="zh1dode_m"/><path class="wm-s yiiq16piw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:tickets-plane"} {...others} />);
}

export default Component;
