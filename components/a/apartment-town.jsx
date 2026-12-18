import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/l/lpbke5bhb.css';
import '../../css/w/wi-1fbvue.css';
import '../../css/l/lloyfk14i.css';
import '../../css/p/pp3lscbpq.css';
import '../../css/g/glcerlcue.css';
import '../../css/y/yxybbabni.css';
import '../../css/r/rfmykkbjk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="lpbke5bhb"/><path class="wi-1fbvue"/><path class="lloyfk14i"/><path class="pp3lscbpq"/><path class="glcerlcue"/><path class="yxybbabni"/><path class="rfmykkbjk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:apartment-town"} {...others} />);
}

export default Component;
