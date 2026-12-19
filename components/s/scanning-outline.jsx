import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bch8veucw.css';
import '../../css/z/zcb6j4b0k.css';
import '../../css/x/x3v9sw5ne.css';
import '../../css/z/z4g2ijpvn.css';
import '../../css/o/ogy-icchu.css';
import '../../css/v/v596lccgp.css';
import '../../css/h/haxeh_t7m.css';
import '../../css/w/wrcghpiky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bch8veucw"/><path class="zcb6j4b0k"/><path class="x3v9sw5ne"/><path class="z4g2ijpvn"/><path class="ogy-icchu"/><path class="v596lccgp"/><path class="haxeh_t7m"/><path class="wrcghpiky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scanning-outline"} {...others} />);
}

export default Component;
