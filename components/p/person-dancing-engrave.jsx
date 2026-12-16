import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/ez7qihu8t.css';
import '../../css/y/y5syv9din.css';
import '../../css/o/oaylbpb2i.css';
import '../../css/f/fi_j6h08t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ez7qihu8t"/><path class="wm-shadow y5syv9din"/><path class="oaylbpb2i"/><path class="fi_j6h08t wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:person-dancing-engrave"} {...others} />);
}

export default Component;
