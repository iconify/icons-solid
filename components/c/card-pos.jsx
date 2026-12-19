import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cks-eebyy.css';
import '../../css/w/wt5ktwk0p.css';
import '../../css/w/w8kwkrbnl.css';
import '../../css/u/un126vbte.css';
import '../../css/q/qi4us4gvu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cks-eebyy"/><path class="wt5ktwk0p"/><path class="w8kwkrbnl"/><path class="un126vbte"/><path class="qi4us4gvu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-pos"} {...others} />);
}

export default Component;
