import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r1xlcabjf.css';
import '../../css/v/v0p_1-wqk.css';
import '../../css/b/bgzju_zsr.css';
import '../../css/n/nj0bl2b6j.css';
import '../../css/o/o0sps0b5j.css';
import '../../css/h/h-3eqtbix.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r1xlcabjf"/><path class="v0p_1-wqk"/><path class="bgzju_zsr"/><path class="nj0bl2b6j"/><path class="o0sps0b5j"/><path class="h-3eqtbix"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:alarm-clock-minus"} {...others} />);
}

export default Component;
