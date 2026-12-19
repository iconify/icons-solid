import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bch8veucw.css';
import '../../css/z/zcb6j4b0k.css';
import '../../css/x/x3v9sw5ne.css';
import '../../css/z/z4g2ijpvn.css';
import '../../css/u/uswd9pblo.css';
import '../../css/s/s-h-3d_an.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bch8veucw"/><path class="zcb6j4b0k"/><path class="x3v9sw5ne"/><path class="z4g2ijpvn"/><path class="uswd9pblo"/><path class="s-h-3d_an"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scan-outline"} {...others} />);
}

export default Component;
