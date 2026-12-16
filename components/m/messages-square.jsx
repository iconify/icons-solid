import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/czie_pw_y.css';
import '../../css/k/klwglltma.css';
import '../../css/z/zgkw44bkb.css';
import '../../css/p/p51hs4bnq.css';
import '../../css/m/myk7sccaz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="czie_pw_y wm-shadow"/><path class="klwglltma wm-shadow"/><path class="zgkw44bkb"/><path class="p51hs4bnq"/><path class="myk7sccaz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:messages-square"} {...others} />);
}

export default Component;
