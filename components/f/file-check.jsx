import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/g9mt46brz.css';
import '../../css/j/jyyp3ormh.css';
import '../../css/j/j0pz0qboe.css';
import '../../css/r/rbm41o1un.css';
import '../../css/j/jkjpo30-n.css';
import '../../css/c/cedi-3b7q.css';
import '../../css/j/jarhj-c0q.css';
import '../../css/j/jysxhdbhz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="g9mt46brz"/><path class="jyyp3ormh"/><path class="j0pz0qboe wm-shine"/><path class="rbm41o1un wm-k"/><path class="jkjpo30-n wm-a"/><path class="cedi-3b7q"/><path class="jarhj-c0q"/><path class="jysxhdbhz wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-check"} {...others} />);
}

export default Component;
