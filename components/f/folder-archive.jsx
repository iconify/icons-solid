import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gn32j-bgc.css';
import '../../css/c/ckchh5b6r.css';
import '../../css/n/no6xphtib.css';
import '../../css/v/vez5robmw.css';
import '../../css/i/ii3u-h2bg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="gn32j-bgc wm-shadow"/><path class="ckchh5b6r wm-shadow"/><path class="no6xphtib"/><path class="vez5robmw"/><path class="ii3u-h2bg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:folder-archive"} {...others} />);
}

export default Component;
