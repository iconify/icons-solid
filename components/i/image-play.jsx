import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oo-y7iwpm.css';
import '../../css/s/sy7kpcbuo.css';
import '../../css/h/h97q2qb0d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oo-y7iwpm"/><path class="sy7kpcbuo wm-a"/><path class="h97q2qb0d wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:image-play"} {...others} />);
}

export default Component;
