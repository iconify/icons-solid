import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xrdiwcc9u.css';
import '../../css/v/vzxj501fv.css';
import '../../css/m/mrr3n_bsl.css';
import '../../css/w/wvezdb74r.css';
import '../../css/v/vtptw_g-q.css';
import '../../css/u/ue0xwcv1s.css';
import '../../css/c/c8hyfmbuy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xrdiwcc9u"/><path class="vzxj501fv"/><path class="mrr3n_bsl"/><path class="wvezdb74r"/><path class="vtptw_g-q"/><path class="ue0xwcv1s"/><path class="c8hyfmbuy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-up-outline"} {...others} />);
}

export default Component;
