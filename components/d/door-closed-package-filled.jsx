import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/elyxyvtwg.css';
import '../../css/b/bfh_mub2d.css';
import '../../css/l/lu2912beo.css';
import '../../css/p/pmj-skbuj.css';
import '../../css/i/iapw0jb5p.css';
import '../../css/o/owygvpbcl.css';
import '../../css/l/le70xybxq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGmn8m6b3L" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="elyxyvtwg"/><path class="bfh_mub2d"/></mask><g mask="url(#SVGmn8m6b3L)"><path class="lu2912beo"/><path class="pmj-skbuj"/><path class="iapw0jb5p"/></g><path class="owygvpbcl"/><path class="le70xybxq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:door-closed-package-filled"} {...others} />);
}

export default Component;
