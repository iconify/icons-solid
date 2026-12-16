import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/m/mkq3w7btj.css';
import '../../css/t/twnyl4p5m.css';
import '../../css/t/tv943llam.css';
import '../../css/o/o9i7vxote.css';
import '../../css/z/zktlexsvz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="mkq3w7btj"/><path class="twnyl4p5m"/><path class="tv943llam"/><path class="o9i7vxote"/><path class="zktlexsvz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:folder-heart"} {...others} />);
}

export default Component;
