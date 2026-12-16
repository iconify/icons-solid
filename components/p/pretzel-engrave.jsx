import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jket-ldql.css';
import '../../css/m/m46noxbdu.css';
import '../../css/c/c4nkuebiu.css';
import '../../css/t/txps97bxr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="jket-ldql"/><path class="m46noxbdu wm-shadow"/><path class="c4nkuebiu"/><path class="txps97bxr wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pretzel-engrave"} {...others} />);
}

export default Component;
