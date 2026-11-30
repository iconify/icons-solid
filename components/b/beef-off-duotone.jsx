import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pymjnbjfy.css';
import '../../css/d/d7_zg5lyr.css';
import '../../css/v/ve-nttbcz.css';
import '../../css/j/js2txnbia.css';
import '../../css/r/r2c0cymud.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/d/dhnq8h3ot.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pymjnbjfy"/><path class="d7_zg5lyr"/><path class="ve-nttbcz"/><path class="js2txnbia"/><path class="r2c0cymud"/><path class="sxs-rfblv"/><path class="dhnq8h3ot"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:beef-off-duotone"} {...others} />);
}

export default Component;
