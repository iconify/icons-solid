import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mv8q6-bkq.css';
import '../../css/r/ra6abwbbu.css';
import '../../css/u/uvbnmrzfm.css';
import '../../css/v/vgm_jfmzw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mv8q6-bkq"/><path class="ra6abwbbu"/><path class="uvbnmrzfm"/><path class="vgm_jfmzw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:camera-x"} {...others} />);
}

export default Component;
