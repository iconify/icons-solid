import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/d3_kq194u.css';
import '../../css/g/ggscfwvrn.css';
import '../../css/j/j0pz0qboe.css';
import '../../css/r/rbm41o1un.css';
import '../../css/e/elucg2bmn.css';
import '../../css/g/gj-_859jw.css';
import '../../css/t/t_795pb8i.css';
import '../../css/q/qciaqwvey.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="d3_kq194u"/><path class="ggscfwvrn"/><path class="j0pz0qboe wm-shine"/><path class="rbm41o1un wm-k"/><path class="elucg2bmn wm-a"/><path class="gj-_859jw"/><path class="t_795pb8i"/><path class="qciaqwvey wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-up"} {...others} />);
}

export default Component;
