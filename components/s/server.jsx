import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/x5x16-bdw.css';
import '../../css/c/ckn81171o.css';
import '../../css/s/s_uippdbk.css';
import '../../css/t/tr3frx9dn.css';
import '../../css/x/x-c8qaclt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="x5x16-bdw"/><path class="ckn81171o"/><path class="s_uippdbk"/><path class="tr3frx9dn"/><path class="x-c8qaclt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:server"} {...others} />);
}

export default Component;
