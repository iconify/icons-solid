import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zict2q9lv.css';
import '../../css/z/znt9-acgk.css';
import '../../css/c/clmpmgbmu.css';
import '../../css/p/p5zs01_br.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zict2q9lv"/><path class="znt9-acgk"/><path class="clmpmgbmu"/><path class="p5zs01_br"/><path class="zict2q9lv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ad-duotone"} {...others} />);
}

export default Component;
