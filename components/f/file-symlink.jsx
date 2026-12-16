import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/d3_kq194u.css';
import '../../css/t/tpc2v3bgd.css';
import '../../css/j/j0pz0qboe.css';
import '../../css/r/rbm41o1un.css';
import '../../css/u/u8x816qlj.css';
import '../../css/u/upystybtc.css';
import '../../css/i/i2x05-w4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="d3_kq194u"/><path class="tpc2v3bgd"/><path class="j0pz0qboe wm-shine"/><path class="rbm41o1un wm-k"/><path class="u8x816qlj wm-a"/><path class="upystybtc"/><path class="i2x05-w4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-symlink"} {...others} />);
}

export default Component;
