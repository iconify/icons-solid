import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kl5e7rb_l.css';
import '../../css/y/yyssh4sqr.css';
import '../../css/u/u7369t3fq.css';
import '../../css/a/alflzqbpx.css';
import '../../css/r/rqeqmncxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kl5e7rb_l"/><path class="yyssh4sqr"/><path class="u7369t3fq"/><path class="alflzqbpx"/><path class="rqeqmncxz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-filter-bold"} {...others} />);
}

export default Component;
