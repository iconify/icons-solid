import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j5bvlnkkc.css';
import '../../css/s/syooriojl.css';
import '../../css/s/sj763fa4j.css';
import '../../css/m/mln6_4b4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j5bvlnkkc"/><path class="syooriojl"/><path class="sj763fa4j"/><path class="mln6_4b4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:globe-check-duotone"} {...others} />);
}

export default Component;
