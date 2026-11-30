import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hcag9vbvx.css';
import '../../css/n/no_58jbyb.css';
import '../../css/f/fjnw7-s9j.css';
import '../../css/w/w-ug63bgk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hcag9vbvx"/><path class="no_58jbyb"/><path class="fjnw7-s9j"/><path class="w-ug63bgk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scale"} {...others} />);
}

export default Component;
