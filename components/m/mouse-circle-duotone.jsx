import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hagf1_bsa.css';
import '../../css/w/w829if8bc.css';
import '../../css/b/brwwuu42t.css';
import '../../css/x/x-6du028k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hagf1_bsa"/><path class="w829if8bc"/></g><path class="brwwuu42t"/><path class="x-6du028k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mouse-circle-duotone"} {...others} />);
}

export default Component;
