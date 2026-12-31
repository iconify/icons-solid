import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/m/mm_wv7bbg.css';
import '../../css/q/qc5umx67p.css';
import '../../css/i/i4b4m9jyq.css';
import '../../css/i/il73mlzwe.css';
import '../../css/o/ovn9vhrct.css';
import '../../css/b/bt0togues.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="mm_wv7bbg"/><path class="qc5umx67p"/><path class="i4b4m9jyq"/><path class="il73mlzwe"/><path class="ovn9vhrct"/><path class="bt0togues"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:francophonie"} {...others} />);
}

export default Component;
