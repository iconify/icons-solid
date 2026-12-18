import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l8gdylrlk.css';
import '../../css/i/ihhutneuq.css';
import '../../css/y/yh_1dbe4o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="l8gdylrlk"/><path class="ihhutneuq"/><path class="yh_1dbe4o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mouse-pointer-ban"} {...others} />);
}

export default Component;
