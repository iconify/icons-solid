import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/t7o2rjzux.css';
import '../../css/a/a93bmr5pl.css';
import '../../css/m/maoyh3b9q.css';
import '../../css/x/xh884i_hh.css';
import '../../css/x/x1sgvvxqg.css';
import '../../css/s/seyfm9brf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="t7o2rjzux"/><path class="a93bmr5pl"/></g><path class="maoyh3b9q"/><path class="xh884i_hh"/><path class="x1sgvvxqg"/><path class="seyfm9brf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:monitor-duotone"} {...others} />);
}

export default Component;
