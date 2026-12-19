import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/t4i9t5bbj.css';
import '../../css/p/pvdt09tve.css';
import '../../css/s/saa-03boh.css';
import '../../css/b/bkm1c3muz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="t4i9t5bbj"/><path class="pvdt09tve"/></g><path class="saa-03boh"/><path class="bkm1c3muz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pill-duotone"} {...others} />);
}

export default Component;
