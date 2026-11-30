import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j38upr72o.css';
import '../../css/y/yqiu7jg0q.css';
import '../../css/j/jree3hqww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="j38upr72o"/><path class="yqiu7jg0q"/><path class="jree3hqww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:eraser"} {...others} />);
}

export default Component;
