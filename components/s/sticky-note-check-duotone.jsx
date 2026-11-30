import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ymsgqcbta.css';
import '../../css/i/i9f-ksbvt.css';
import '../../css/z/zmuljubko.css';
import '../../css/q/q-frw9b4o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ymsgqcbta"/><path class="i9f-ksbvt"/><path class="zmuljubko"/><path class="q-frw9b4o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sticky-note-check-duotone"} {...others} />);
}

export default Component;
