import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wcmmote0m.css';
import '../../css/h/hiw4lw-rv.css';
import '../../css/h/h5s8i7dny.css';
import '../../css/i/iuqe_cs7l.css';
import '../../css/i/iy1hlmf0u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wcmmote0m wm-shadow"/><path class="hiw4lw-rv wm-shadow"/><path class="h5s8i7dny"/><path class="iuqe_cs7l"/><path class="iy1hlmf0u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:radar"} {...others} />);
}

export default Component;
