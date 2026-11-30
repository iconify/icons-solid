import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nqmclds0i.css';
import '../../css/b/b92_qzb7s.css';
import '../../css/z/ziql97jnu.css';
import '../../css/r/rq0v_pbbn.css';
import '../../css/d/d_so2tz9a.css';
import '../../css/q/q1b4n_rbe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nqmclds0i"/><path class="b92_qzb7s"/><path class="ziql97jnu"/><path class="rq0v_pbbn"/><path class="d_so2tz9a"/><path class="q1b4n_rbe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-sync-filled"} {...others} />);
}

export default Component;
