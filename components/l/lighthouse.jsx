import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/ndw6xs_uc.css';
import '../../css/r/rtqqbsbou.css';
import '../../css/u/ueliupbxy.css';
import '../../css/f/f4ql4ys6f.css';
import '../../css/r/rigledh6t.css';
import '../../css/h/h8164kbhx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ndw6xs_uc"/><path class="rtqqbsbou"/><path class="ueliupbxy"/><path class="f4ql4ys6f"/><path class="rigledh6t"/><path class="h8164kbhx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lighthouse"} {...others} />);
}

export default Component;
