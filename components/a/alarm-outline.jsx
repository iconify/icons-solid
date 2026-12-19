import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/l/l6ftnfdib.css';
import '../../css/i/i33lhti_c.css';
import '../../css/a/ae5hwbcwp.css';
import '../../css/c/cn9id3bhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="l6ftnfdib"/><path class="i33lhti_c"/><path class="ae5hwbcwp"/><path class="cn9id3bhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:alarm-outline"} {...others} />);
}

export default Component;
