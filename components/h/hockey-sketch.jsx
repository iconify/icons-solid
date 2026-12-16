import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/lzay7cbxk.css';
import '../../css/g/gs35kuler.css';
import '../../css/a/aw1fk0bal.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="lzay7cbxk wm-k"/><path class="gs35kuler wm-k"/><path class="aw1fk0bal wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hockey-sketch"} {...others} />);
}

export default Component;
