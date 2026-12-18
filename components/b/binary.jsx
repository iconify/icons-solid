import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r-z81hb7e.css';
import '../../css/y/y8ltl-wnc.css';
import '../../css/j/jx2jgrflb.css';
import '../../css/c/cpaqz2boj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r-z81hb7e"/><path class="y8ltl-wnc"/><path class="jx2jgrflb"/><path class="cpaqz2boj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:binary"} {...others} />);
}

export default Component;
