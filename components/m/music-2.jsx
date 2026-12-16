import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/v6aqjz-mb.css';
import '../../css/x/xxlqzdn4y.css';
import '../../css/u/uwyvzjbwq.css';
import '../../css/x/xxsi8jbmv.css';
import '../../css/e/e2pkiobrg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="v6aqjz-mb wm-shadow"/><path class="wm-shadow xxlqzdn4y"/><path class="uwyvzjbwq"/><path class="xxsi8jbmv"/><path class="e2pkiobrg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:music-2"} {...others} />);
}

export default Component;
