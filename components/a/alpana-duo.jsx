import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wiliodbnh.css';
import '../../css/n/nc8mt05kq.css';
import '../../css/t/tnz3qdbvt.css';
import '../../css/z/zv03m5b3x.css';
import '../../css/r/rpkpfpb8b.css';
import '../../css/a/a9mk0jb2q.css';
import '../../css/x/x1d4cmben.css';
import '../../css/e/e7c4b0gfl.css';
import '../../css/w/wsso4nbgo.css';
import '../../css/c/c5xmlbc7p.css';
import '../../css/r/rf60rfrjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wiliodbnh wm-k"/><path class="nc8mt05kq wm-k"/><circle class="tnz3qdbvt wm-k"/><circle class="wm-a zv03m5b3x"/><circle class="rpkpfpb8b wm-a"/><circle class="a9mk0jb2q wm-a"/><circle class="wm-a x1d4cmben"/><circle class="e7c4b0gfl wm-a"/><circle class="wm-a wsso4nbgo"/><circle class="c5xmlbc7p wm-a"/><circle class="rf60rfrjh wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:alpana-duo"} {...others} />);
}

export default Component;
