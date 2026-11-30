import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s996aybjd.css';
import '../../css/o/ordi57bto.css';
import '../../css/h/hmg5v8ffn.css';
import '../../css/y/yebckt3tv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s996aybjd"/><path class="ordi57bto"/><path class="hmg5v8ffn"/><path class="yebckt3tv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-open-text"} {...others} />);
}

export default Component;
