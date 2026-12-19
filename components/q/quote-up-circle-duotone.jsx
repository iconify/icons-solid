import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/d/d3m_21b9n.css';
import '../../css/s/s5eggcbjs.css';
import '../../css/g/g86elibid.css';
import '../../css/v/vlkltv_rs.css';
import '../../css/n/njmfdoozh.css';
import '../../css/u/u8eobhpjs.css';
import '../../css/b/b84i6sbup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="d3m_21b9n"/><path class="s5eggcbjs"/></g><path class="g86elibid"/><path class="vlkltv_rs"/><path class="njmfdoozh"/><path class="u8eobhpjs"/><path class="b84i6sbup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-up-circle-duotone"} {...others} />);
}

export default Component;
