import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jxnjijbbs.css';
import '../../css/w/wuhgv8bir.css';
import '../../css/r/r7nza1b3q.css';
import '../../css/x/xc5ez1eoe.css';
import '../../css/x/xf7hyhbft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jxnjijbbs"/><path class="wuhgv8bir"/><path class="r7nza1b3q"/></g><path class="xc5ez1eoe"/><path class="xf7hyhbft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:health-duotone"} {...others} />);
}

export default Component;
