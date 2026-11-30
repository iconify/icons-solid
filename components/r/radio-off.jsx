import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wmddzzbkw.css';
import '../../css/n/nhb-ubc3a.css';
import '../../css/w/wxonuhb6d.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/o/oscfbdt-k.css';
import '../../css/b/b97zolbna.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wmddzzbkw"/><path class="nhb-ubc3a"/><path class="wxonuhb6d"/><path class="sxs-rfblv"/><path class="oscfbdt-k"/><path class="b97zolbna"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:radio-off"} {...others} />);
}

export default Component;
