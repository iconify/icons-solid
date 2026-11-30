import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ynbba7b-u.css';
import '../../css/l/ltl8_ccdr.css';
import '../../css/e/e-6banm9o.css';
import '../../css/t/t4wuibcxt.css';
import '../../css/s/sfjj6ob6p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ynbba7b-u"/><path class="ltl8_ccdr"/><path class="e-6banm9o"/><path class="ynbba7b-u"/><path class="t4wuibcxt"/><path class="sfjj6ob6p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:washing-machine-duotone"} {...others} />);
}

export default Component;
