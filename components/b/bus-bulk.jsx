import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r4pyq_z-h.css';
import '../../css/i/ibxvsivjt.css';
import '../../css/c/c-w-gbchf.css';
import '../../css/c/cywadsjcm.css';
import '../../css/v/v_ahdxbmc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r4pyq_z-h"/><path class="ibxvsivjt"/><path class="c-w-gbchf"/><path class="cywadsjcm"/><path class="v_ahdxbmc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bus-bulk"} {...others} />);
}

export default Component;
