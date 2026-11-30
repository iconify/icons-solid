import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rdge65b-u.css';
import '../../css/q/qqe9mck1l.css';
import '../../css/z/zhcg7obrp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rdge65b-u"/><path class="qqe9mck1l"/><path class="zhcg7obrp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:highlighter"} {...others} />);
}

export default Component;
