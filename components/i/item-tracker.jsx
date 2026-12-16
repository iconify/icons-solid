import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b3x9nvajv.css';
import '../../css/n/nfud8jbmk.css';
import '../../css/m/mcdbzdb8q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b3x9nvajv"/><path class="nfud8jbmk"/><path class="mcdbzdb8q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:item-tracker"} {...others} />);
}

export default Component;
