import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/o9r8htrgf.css';
import '../../css/d/d7lqf9bkl.css';
import '../../css/n/nolwlh6pv.css';
import '../../css/u/uoo69gwqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="o9r8htrgf"/><path class="d7lqf9bkl"/></g><path class="nolwlh6pv"/><path class="uoo69gwqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bookmark-2-duotone"} {...others} />);
}

export default Component;
