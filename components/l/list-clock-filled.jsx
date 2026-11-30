import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/wvcru3z3v.css';
import '../../css/l/lzdw9nb7i.css';
import '../../css/u/up5f5lbsl.css';
import '../../css/p/ps-i5-meg.css';
import '../../css/k/khl9s36hy.css';
import '../../css/k/k6nj2fbya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGivFUtbMK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="wvcru3z3v"/></mask><g mask="url(#SVGivFUtbMK)"><path class="lzdw9nb7i"/><path class="up5f5lbsl"/></g><path class="ps-i5-meg"/><path class="khl9s36hy"/><path class="k6nj2fbya"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-clock-filled"} {...others} />);
}

export default Component;
