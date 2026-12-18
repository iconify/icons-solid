import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ls3htu7wy.css';
import '../../css/n/n72l0gb6k.css';
import '../../css/q/qy90xf_5u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ls3htu7wy"/><path class="n72l0gb6k"/><path class="qy90xf_5u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:golf-flag"} {...others} />);
}

export default Component;
