import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qplkczkha.css';
import '../../css/b/bzbryizgz.css';
import '../../css/c/czik2qvwl.css';
import '../../css/s/sgi-yngfy.css';
import '../../css/q/qr_ea695g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qplkczkha"/><path class="bzbryizgz"/><path class="czik2qvwl"/><path class="sgi-yngfy"/><path class="qr_ea695g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:server-rack"} {...others} />);
}

export default Component;
