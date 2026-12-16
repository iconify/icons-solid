import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/s/swerv6_fg.css';
import '../../css/a/as_n1umbn.css';
import '../../css/b/bpzl4bkjl.css';
import '../../css/a/ach2ftb_w.css';
import '../../css/x/xiwlxma7v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="swerv6_fg"/><path class="as_n1umbn"/><path class="bpzl4bkjl"/><path class="ach2ftb_w"/><path class="xiwlxma7v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:folder-git"} {...others} />);
}

export default Component;
