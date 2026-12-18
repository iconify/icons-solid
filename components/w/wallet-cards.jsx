import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x_jczn_kl.css';
import '../../css/q/qtvwq0b1p.css';
import '../../css/y/ybemkcxfw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x_jczn_kl"/><path class="qtvwq0b1p"/><path class="ybemkcxfw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wallet-cards"} {...others} />);
}

export default Component;
