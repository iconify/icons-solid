import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w2vzh75bd.css';
import '../../css/f/f233v53sd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w2vzh75bd"/><path class="f233v53sd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sort"} {...others} />);
}

export default Component;
