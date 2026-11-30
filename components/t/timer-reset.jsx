import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v_dxmrock.css';
import '../../css/r/rlvecccmh.css';
import '../../css/l/lae7cbblk.css';
import '../../css/v/vr3nptb2e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="v_dxmrock"/><path class="rlvecccmh"/><path class="lae7cbblk"/><path class="vr3nptb2e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:timer-reset"} {...others} />);
}

export default Component;
