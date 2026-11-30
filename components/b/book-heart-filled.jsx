import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y0_15_1dp.css';
import '../../css/e/egxoc4bxo.css';
import '../../css/s/sh-rzgbvs.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y0_15_1dp"/><path class="egxoc4bxo"/><path class="sh-rzgbvs"/><path class="ot8yzyb7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-heart-filled"} {...others} />);
}

export default Component;
