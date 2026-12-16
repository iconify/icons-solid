import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p9ewanb7h.css';
import '../../css/r/rh_ujpbir.css';
import '../../css/d/dfibd616g.css';
import '../../css/r/r-hrgcc2d.css';
import '../../css/r/rqfv0cc7i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p9ewanb7h wm-k"/><path class="rh_ujpbir wm-a"/><path class="dfibd616g wm-a"/><path class="r-hrgcc2d wm-a"/><path class="rqfv0cc7i wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:scan-qr-code"} {...others} />);
}

export default Component;
