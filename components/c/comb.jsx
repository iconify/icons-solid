import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oo3a0abcj.css';
import '../../css/p/pt-jf4b7k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oo3a0abcj"/><path class="pt-jf4b7k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:comb"} {...others} />);
}

export default Component;
