import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/w8hhkbc3v.css';
import '../../css/b/bd0o7sbeb.css';
import '../../css/x/x3c-e7e6o.css';
import '../../css/x/xd2ijmb4k.css';
import '../../css/x/x7q-0h59l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="w8hhkbc3v wm-k"/><path class="bd0o7sbeb wm-a"/><path class="wm-shadow x3c-e7e6o"/><path class="wm-k xd2ijmb4k"/><path class="wm-a x7q-0h59l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:list-video-engrave"} {...others} />);
}

export default Component;
