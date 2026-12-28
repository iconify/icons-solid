import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ejn0bzb9l.css';
import '../../css/r/r-bupbbnj.css';
import '../../css/l/lbd91lwei.css';
import '../../css/g/g8-mdib_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ejn0bzb9l"/><path class="r-bupbbnj"/><path class="lbd91lwei"/><path class="g8-mdib_x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-text"} {...others} />);
}

export default Component;
