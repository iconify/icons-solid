import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hehpwwb_z.css';
import '../../css/v/vpv5twb8p.css';
import '../../css/b/buwkqop7h.css';
import '../../css/i/i12y8tars.css';
import '../../css/a/ad03o1t6o.css';
import '../../css/c/cih998bno.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hehpwwb_z"/><path class="vpv5twb8p"/><path class="buwkqop7h"/><path class="i12y8tars"/><path class="ad03o1t6o"/><path class="cih998bno"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clock-fading"} {...others} />);
}

export default Component;
