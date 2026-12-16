import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/t/tx844kboj.css';
import '../../css/n/nscb3pqdo.css';
import '../../css/k/korrvhbtf.css';
import '../../css/b/b35vr0bep.css';
import '../../css/t/twt0wd20s.css';
import '../../css/y/y8wo_3ctc.css';
import '../../css/r/r4lxq_ncd.css';
import '../../css/m/mlt_8sbjg.css';
import '../../css/u/ug799plhe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="tx844kboj wm-shadow"/><path class="nscb3pqdo"/><path class="korrvhbtf"/><path class="b35vr0bep"/><path class="twt0wd20s"/><path class="y8wo_3ctc"/><path class="r4lxq_ncd"/><path class="mlt_8sbjg wm-shine"/><path class="ug799plhe wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:lungs"} {...others} />);
}

export default Component;
