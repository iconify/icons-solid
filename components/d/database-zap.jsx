import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/pw740acev.css';
import '../../css/s/sorx65oah.css';
import '../../css/y/yxe2x3hho.css';
import '../../css/q/q981xf6mm.css';
import '../../css/u/uxj7px65q.css';
import '../../css/q/qn1ya067h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="pw740acev"/><path class="sorx65oah"/><path class="yxe2x3hho"/><path class="q981xf6mm"/><path class="uxj7px65q"/><path class="qn1ya067h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:database-zap"} {...others} />);
}

export default Component;
