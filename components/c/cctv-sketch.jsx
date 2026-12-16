import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c2z6_o6gu.css';
import '../../css/z/z4axd4bys.css';
import '../../css/k/k6glacc0g.css';
import '../../css/h/hh4qwkmyn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="c2z6_o6gu"/><path class="wm-k z4axd4bys"/><path class="k6glacc0g wm-k"/><path class="hh4qwkmyn wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cctv-sketch"} {...others} />);
}

export default Component;
