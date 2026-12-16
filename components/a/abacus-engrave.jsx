import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p6isur2td.css';
import '../../css/p/porhd0bpb.css';
import '../../css/i/i4gr2t_9b.css';
import '../../css/z/zawbi9b4u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="p6isur2td"/><path class="porhd0bpb wm-shadow"/><path class="i4gr2t_9b"/><path class="zawbi9b4u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:abacus-engrave"} {...others} />);
}

export default Component;
