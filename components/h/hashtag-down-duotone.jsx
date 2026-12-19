import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/ow86d7rmj.css';
import '../../css/d/dz4wcea5p.css';
import '../../css/i/igb3a5bhh.css';
import '../../css/d/daldidnjo.css';
import '../../css/b/brzumrbns.css';
import '../../css/g/gma44m6fz.css';
import '../../css/v/vtxxddcxr.css';
import '../../css/j/j6pcdjvfu.css';
import '../../css/w/whx1613an.css';
import '../../css/q/qfciic-1r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ow86d7rmj"/><path class="dz4wcea5p"/><path class="igb3a5bhh"/></g><path class="daldidnjo"/><path class="brzumrbns"/><path class="gma44m6fz"/><path class="vtxxddcxr"/><path class="j6pcdjvfu"/><path class="whx1613an"/><path class="qfciic-1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-down-duotone"} {...others} />);
}

export default Component;
