import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f4k2q4b5u.css';
import '../../css/j/jgkhk5biz.css';
import '../../css/v/vbzrhubks.css';
import '../../css/m/m29lisb8p.css';
import '../../css/u/u53nhj3dn.css';
import '../../css/s/spsi1nb4p.css';
import '../../css/w/wd84nfm8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f4k2q4b5u"/><path class="jgkhk5biz"/><path class="vbzrhubks"/><path class="m29lisb8p"/><path class="u53nhj3dn"/><path class="spsi1nb4p"/><path class="wd84nfm8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-database-filled"} {...others} />);
}

export default Component;
