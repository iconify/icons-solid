import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d765t5pew.css';
import '../../css/a/aad6y7bzk.css';
import '../../css/q/qkj1ntbor.css';
import '../../css/q/qawax2b6m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d765t5pew"/><path class="aad6y7bzk"/><path class="qkj1ntbor"/><path class="qawax2b6m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-circle-bulk"} {...others} />);
}

export default Component;
