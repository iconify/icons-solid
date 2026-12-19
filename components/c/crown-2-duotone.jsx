import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/n5lthsbma.css';
import '../../css/b/bval5vn0a.css';
import '../../css/v/vhwjgtp8v.css';
import '../../css/z/z1qjd9lhf.css';
import '../../css/t/t0jv43-do.css';
import '../../css/g/gqb75vb3b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="n5lthsbma"/><path class="bval5vn0a"/><path class="vhwjgtp8v"/></g><path class="z1qjd9lhf"/><path class="t0jv43-do"/><path class="gqb75vb3b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:crown-2-duotone"} {...others} />);
}

export default Component;
