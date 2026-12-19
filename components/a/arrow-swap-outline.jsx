import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lzpyg_bcp.css';
import '../../css/r/ro2_ci-5l.css';
import '../../css/b/bk9hqfzif.css';
import '../../css/h/hby1-egiu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lzpyg_bcp"/><path class="ro2_ci-5l"/><path class="bk9hqfzif"/><path class="hby1-egiu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-swap-outline"} {...others} />);
}

export default Component;
