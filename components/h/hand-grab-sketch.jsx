import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/k6tczmkgt.css';
import '../../css/s/snd9s_sri.css';
import '../../css/t/tonxkub3i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="k6tczmkgt"/><path class="snd9s_sri"/><path class="tonxkub3i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-grab-sketch"} {...others} />);
}

export default Component;
