import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/skdgsrbfs.css';
import '../../css/z/zts6kub-s.css';
import '../../css/g/gmx4uu9dc.css';
import '../../css/d/doh8v6wzz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="skdgsrbfs wm-k"/><path class="zts6kub-s"/><path class="gmx4uu9dc"/><path class="doh8v6wzz wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:clock-plus"} {...others} />);
}

export default Component;
