import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r1xlcabjf.css';
import '../../css/v/v0p_1-wqk.css';
import '../../css/i/ie8jz0bes.css';
import '../../css/n/nj0bl2b6j.css';
import '../../css/o/o0sps0b5j.css';
import '../../css/y/yr5z-vu-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r1xlcabjf"/><path class="v0p_1-wqk"/><path class="ie8jz0bes"/><path class="nj0bl2b6j"/><path class="o0sps0b5j"/><path class="yr5z-vu-e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:alarm-clock-plus"} {...others} />);
}

export default Component;
