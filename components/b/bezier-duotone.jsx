import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/riira9pvx.css';
import '../../css/l/le55sybqk.css';
import '../../css/o/odu51tbkx.css';
import '../../css/n/nrw1tbcax.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="riira9pvx"/><path class="le55sybqk"/><path class="odu51tbkx"/><path class="riira9pvx"/><path class="nrw1tbcax"/><path class="le55sybqk"/><path class="odu51tbkx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bezier-duotone"} {...others} />);
}

export default Component;
