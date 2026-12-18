import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/ve-ta0bfp.css';
import '../../css/o/otow53q6o.css';
import '../../css/e/ezmljdbjh.css';
import '../../css/r/rqme_ksyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ve-ta0bfp"/><path class="otow53q6o"/><path class="ezmljdbjh"/><path class="rqme_ksyo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:signal-medium"} {...others} />);
}

export default Component;
