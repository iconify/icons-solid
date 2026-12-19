import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n4nq_mb1j.css';
import '../../css/p/prqc9frko.css';
import '../../css/j/jn0ob-wnh.css';
import '../../css/k/kef00lbqz.css';
import '../../css/r/rzyqh09lc.css';
import '../../css/c/ctrahk9_o.css';
import '../../css/u/u63gdx83s.css';
import '../../css/v/v7gytbtuq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="n4nq_mb1j"/><path class="prqc9frko"/><path class="jn0ob-wnh"/><path class="kef00lbqz"/><path class="rzyqh09lc"/><path class="ctrahk9_o"/><path class="u63gdx83s"/><path class="v7gytbtuq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:headphones-outline"} {...others} />);
}

export default Component;
