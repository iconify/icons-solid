import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/m/mdxmzye_h.css';
import '../../css/y/yx5lt3rkb.css';
import '../../css/e/eykm76bhz.css';
import '../../css/f/fzd-zfwgv.css';
import '../../css/v/vschjtbow.css';
import '../../css/a/a3r83ly1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="mdxmzye_h"/><path class="yx5lt3rkb"/><path class="eykm76bhz"/></g><path class="fzd-zfwgv"/><path class="vschjtbow"/><path class="a3r83ly1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-digit-filled"} {...others} />);
}

export default Component;
