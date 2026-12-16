import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ofki415oj.css';
import '../../css/s/syd_du9-j.css';
import '../../css/u/ul97mdb6q.css';
import '../../css/n/nw4c6ocwr.css';
import '../../css/e/edewhpbwb.css';
import '../../css/h/h5adojzec.css';
import '../../css/i/i0euufb0h.css';
import '../../css/u/uyape3rgs.css';
import '../../css/z/zuawt9b5q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ofki415oj wm-shadow"/><path class="syd_du9-j wm-k"/><path class="ul97mdb6q wm-k"/><path class="nw4c6ocwr wm-k"/><path class="edewhpbwb wm-k"/><path class="h5adojzec wm-k"/><path class="i0euufb0h wm-shine"/><path class="uyape3rgs wm-a"/><path class="wm-a zuawt9b5q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:lungs"} {...others} />);
}

export default Component;
