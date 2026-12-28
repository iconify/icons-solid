import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f_rkk27-b.css';
import '../../css/y/ya68wcbto.css';
import '../../css/a/a-azbxbsw.css';
import '../../css/r/rc_hyx2hw.css';
import '../../css/p/p0y3dzbeu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f_rkk27-b"/><path class="ya68wcbto"/><path class="a-azbxbsw"/><path class="rc_hyx2hw"/><path class="p0y3dzbeu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:diagram-flow-horizontal"} {...others} />);
}

export default Component;
