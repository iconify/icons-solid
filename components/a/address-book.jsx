import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rhn4zcrae.css';
import '../../css/w/wmht2jbmu.css';
import '../../css/j/jphfxrbef.css';
import '../../css/k/kxq4qqb2u.css';
import '../../css/x/xlryadbwv.css';
import '../../css/p/p-oynpbed.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rhn4zcrae"/><path class="wmht2jbmu"/><path class="jphfxrbef"/><path class="kxq4qqb2u"/><path class="xlryadbwv"/><path class="p-oynpbed"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:address-book"} {...others} />);
}

export default Component;
