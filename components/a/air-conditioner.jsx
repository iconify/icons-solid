import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vpfjxxpbn.css';
import '../../css/u/ueliupbxy.css';
import '../../css/q/ql4cwj-op.css';
import '../../css/s/s98opmbyr.css';
import '../../css/j/jpnx1yvvu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vpfjxxpbn"/><path class="ueliupbxy"/><path class="ql4cwj-op"/><path class="s98opmbyr"/><path class="jpnx1yvvu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:air-conditioner"} {...others} />);
}

export default Component;
