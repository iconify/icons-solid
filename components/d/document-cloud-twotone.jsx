import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1mogcx4h.css';
import '../../css/e/ettzxw6bj.css';
import '../../css/n/noyz8j3kg.css';
import '../../css/f/ffchvxtau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u1mogcx4h"/><path class="ettzxw6bj"/><path class="noyz8j3kg"/><path class="ffchvxtau"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-cloud-twotone"} {...others} />);
}

export default Component;
