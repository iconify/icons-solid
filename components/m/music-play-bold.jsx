import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xy41mdb1d.css';
import '../../css/v/v5ntj_bsu.css';
import '../../css/q/qs259nb6u.css';
import '../../css/c/c-6pe8beo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xy41mdb1d"/><path class="v5ntj_bsu"/><path class="qs259nb6u"/><path class="c-6pe8beo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-play-bold"} {...others} />);
}

export default Component;
