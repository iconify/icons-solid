import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/anvbe78wv.css';
import '../../css/y/ylz5aut-d.css';
import '../../css/a/a_iqcq3nv.css';
import '../../css/c/cvf0-s3jv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="anvbe78wv"/><path class="ylz5aut-d"/><path class="a_iqcq3nv"/></g><path class="cvf0-s3jv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:unlimited-duotone"} {...others} />);
}

export default Component;
