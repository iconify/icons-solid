import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nccc96_0g.css';
import '../../css/r/rq4h-9bvn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nccc96_0g"/><path class="rq4h-9bvn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:duck"} {...others} />);
}

export default Component;
