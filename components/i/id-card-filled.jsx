import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cvx-hxb6g.css';
import '../../css/a/ac38s119a.css';
import '../../css/k/k39m1umpp.css';
import '../../css/g/g0fgzpn-f.css';
import '../../css/n/n0o7ixb_w.css';
import '../../css/z/zict2q9lv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGrvnoqe3J" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cvx-hxb6g"/><path class="ac38s119a"/><path class="k39m1umpp"/><path class="g0fgzpn-f"/></mask><g mask="url(#SVGrvnoqe3J)"><path class="n0o7ixb_w"/><path class="zict2q9lv"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:id-card-filled"} {...others} />);
}

export default Component;
