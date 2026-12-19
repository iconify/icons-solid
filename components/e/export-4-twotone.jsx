import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/w/wad_7-cki.css';
import '../../css/n/nipv2s65c.css';
import '../../css/t/thqu6wrlm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="wad_7-cki"/><path class="nipv2s65c"/></g><path class="thqu6wrlm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-4-twotone"} {...others} />);
}

export default Component;
