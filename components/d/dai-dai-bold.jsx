import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vhck_3pvp.css';
import '../../css/d/dv9ngv5uw.css';
import '../../css/f/f5ux53b8p.css';
import '../../css/f/fevro_65m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vhck_3pvp"/><path class="dv9ngv5uw"/><path class="f5ux53b8p"/><path class="fevro_65m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dai-dai-bold"} {...others} />);
}

export default Component;
