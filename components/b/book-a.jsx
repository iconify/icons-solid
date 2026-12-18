import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kwkjvfbky.css';
import '../../css/d/dy4nh4_rv.css';
import '../../css/t/tilzio_2k.css';
import '../../css/w/wndrvnbqf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kwkjvfbky"/><path class="dy4nh4_rv"/><path class="tilzio_2k"/><path class="wndrvnbqf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-a"} {...others} />);
}

export default Component;
