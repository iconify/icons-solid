import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/uw6j9qe0a.css';
import '../../css/b/bhlip6blp.css';
import '../../css/u/um2odhynx.css';
import '../../css/n/nygigbe_u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="uw6j9qe0a"/><path class="bhlip6blp wm-shadow"/><path class="um2odhynx"/><path class="nygigbe_u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cable-car-engrave"} {...others} />);
}

export default Component;
