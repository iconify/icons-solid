import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/p/pgx5v6bne.css';
import '../../css/e/e8tkabp9z.css';
import '../../css/l/lnjub1b_g.css';
import '../../css/g/g5lqa5_oe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="pgx5v6bne"/><path class="e8tkabp9z"/><path class="lnjub1b_g"/><path class="g5lqa5_oe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mail-send"} {...others} />);
}

export default Component;
