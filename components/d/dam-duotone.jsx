import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/w/wvdxlkz6c.css';
import '../../css/q/qblx5hbxk.css';
import '../../css/g/gy_gtip8n.css';
import '../../css/s/sntnxqbdb.css';
import '../../css/e/e54bewscq.css';
import '../../css/u/u4etaw-ci.css';
import '../../css/x/x5nu2wbwe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="wvdxlkz6c"/><path class="qblx5hbxk"/><path class="gy_gtip8n"/><path class="sntnxqbdb"/><path class="e54bewscq"/><path class="u4etaw-ci"/><path class="x5nu2wbwe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:dam-duotone"} {...others} />);
}

export default Component;
