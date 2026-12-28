import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gp0lq-onh.css';
import '../../css/g/gonyghtao.css';
import '../../css/n/n9h5_9byn.css';
import '../../css/i/i--fpj3jz.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gp0lq-onh"/><path class="gonyghtao"/><path class="n9h5_9byn"/><path class="i--fpj3jz"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-left-ai"} {...others} />);
}

export default Component;
