import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/scq3iobwk.css';
import '../../css/t/tsgb3iu5v.css';
import '../../css/c/cs6x5cbtz.css';
import '../../css/l/llj3tnbhw.css';
import '../../css/p/pgrmf7kuf.css';
import '../../css/a/ajk4xybwq.css';
import '../../css/b/btolhcbkj.css';
import '../../css/z/zp7ipk37z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGRhSaXb6j" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="scq3iobwk"/><path class="tsgb3iu5v"/></mask><mask id="SVGFbeirbug" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cs6x5cbtz"/></mask><g mask="url(#SVGRhSaXb6j)"><path class="llj3tnbhw"/></g><path class="pgrmf7kuf"/><g mask="url(#SVGFbeirbug)"><path class="ajk4xybwq"/></g><path class="btolhcbkj"/><g mask="url(#SVGFbeirbug)"><path class="zp7ipk37z"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:scaling-filled"} {...others} />);
}

export default Component;
