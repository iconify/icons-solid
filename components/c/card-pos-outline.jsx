import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rpvmnccso.css';
import '../../css/s/s8-356bik.css';
import '../../css/c/coljeibgo.css';
import '../../css/r/rkzb1mbum.css';
import '../../css/c/cvxyg5bxb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rpvmnccso"/><path class="s8-356bik"/><path class="coljeibgo"/><path class="rkzb1mbum"/><path class="cvxyg5bxb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-pos-outline"} {...others} />);
}

export default Component;
