import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c7-rghnnr.css';
import '../../css/c/c045fqbvp.css';
import '../../css/w/wx-ka7k3u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c7-rghnnr"/><path class="c045fqbvp"/><path class="wx-ka7k3u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clapperboard"} {...others} />);
}

export default Component;
