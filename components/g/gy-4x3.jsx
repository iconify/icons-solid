import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/k_uf1ob9x.css';
import '../../css/d/dbage8b7q.css';
import '../../css/h/hy7ikx9rc.css';
import '../../css/v/vxcr2--rx.css';
import '../../css/r/rcnvvsb1d.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="d2kvgvbvc"><path class="k_uf1ob9x"/><path class="dbage8b7q"/><path class="hy7ikx9rc"/><path class="vxcr2--rx"/><path class="rcnvvsb1d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gy-4x3"} {...others} />);
}

export default Component;
