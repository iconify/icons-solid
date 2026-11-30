import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xutav-0sh.css';
import '../../css/e/eykm76bhz.css';
import '../../css/f/fzd-zfwgv.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/v/vschjtbow.css';
import '../../css/a/a3r83ly1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xutav-0sh"/><path class="eykm76bhz"/><path class="fzd-zfwgv"/><path class="boz1ay-3b"/><path class="vschjtbow"/><path class="a3r83ly1q"/><path class="eykm76bhz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-digit-duotone"} {...others} />);
}

export default Component;
