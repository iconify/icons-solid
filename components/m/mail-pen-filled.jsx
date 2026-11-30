import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/l_jgpab1b.css';
import '../../css/a/a96d_jb-a.css';
import '../../css/k/k_n33lbfi.css';
import '../../css/a/a_uofzdcb.css';
import '../../css/z/zxdowibgx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGnnOdfd1E" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="l_jgpab1b"/></mask><g mask="url(#SVGnnOdfd1E)"><path class="a96d_jb-a"/><path class="k_n33lbfi"/><path class="a_uofzdcb"/></g><path class="zxdowibgx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-pen-filled"} {...others} />);
}

export default Component;
