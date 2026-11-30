import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/awvebgb0f.css';
import '../../css/j/jpskoo7eo.css';
import '../../css/s/s6y21y24a.css';
import '../../css/u/un9sg_b3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="awvebgb0f"/><path class="jpskoo7eo"/><path class="s6y21y24a"/><path class="un9sg_b3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ice-cream-duotone"} {...others} />);
}

export default Component;
