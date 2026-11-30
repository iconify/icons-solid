import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/egbgqdboa.css';
import '../../css/z/zut48rrpj.css';
import '../../css/i/iupl6tzhw.css';
import '../../css/m/mrzimhbad.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="egbgqdboa"/><path class="zut48rrpj"/><path class="iupl6tzhw"/><path class="mrzimhbad"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-input-duotone"} {...others} />);
}

export default Component;
