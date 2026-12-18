import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ozbl8eboz.css';
import '../../css/u/u5nonnbrh.css';
import '../../css/d/d1j6sdq_x.css';
import '../../css/s/sal8_hb6w.css';
import '../../css/z/zt4q5e_xf.css';
import '../../css/j/jzvqj0bff.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ozbl8eboz"/><path class="u5nonnbrh"/><path class="d1j6sdq_x"/><path class="sal8_hb6w"/><path class="zt4q5e_xf"/><path class="jzvqj0bff"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lamp-ceiling"} {...others} />);
}

export default Component;
