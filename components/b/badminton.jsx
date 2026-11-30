import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zb4a0nues.css';
import '../../css/j/jfpd9rb2i.css';
import '../../css/n/ngf5l5jnr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zb4a0nues"/><path class="jfpd9rb2i"/><path class="ngf5l5jnr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:badminton"} {...others} />);
}

export default Component;
