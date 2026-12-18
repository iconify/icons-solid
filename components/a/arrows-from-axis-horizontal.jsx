import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/o/oubuflt9z.css';
import '../../css/t/tgmt8jd9i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lxqdbpbzn"/><path class="oubuflt9z"/><path class="tgmt8jd9i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrows-from-axis-horizontal"} {...others} />);
}

export default Component;
