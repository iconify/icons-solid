import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/s92ilxqbh.css';
import '../../css/g/gen9sqbgt.css';
import '../../css/y/yf5o0kbtr.css';
import '../../css/k/kttgb7bkk.css';
import '../../css/v/vml5rcbme.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="s92ilxqbh wm-shadow"/><path class="gen9sqbgt wm-shadow"/><path class="yf5o0kbtr"/><path class="kttgb7bkk"/><path class="vml5rcbme wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:screen-share-off"} {...others} />);
}

export default Component;
