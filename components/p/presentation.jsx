import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gjvskrs9t.css';
import '../../css/b/bx0lr3fyl.css';
import '../../css/m/mjr73jebj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gjvskrs9t"/><path class="bx0lr3fyl"/><path class="mjr73jebj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:presentation"} {...others} />);
}

export default Component;
