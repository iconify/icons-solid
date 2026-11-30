import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a-n-q2t-m.css';
import '../../css/z/zbru_2bcc.css';
import '../../css/f/fz0jpnb3v.css';
import '../../css/n/n303pn0tv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="a-n-q2t-m"/><path class="zbru_2bcc"/><path class="fz0jpnb3v"/><path class="n303pn0tv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:broom-sparkles"} {...others} />);
}

export default Component;
