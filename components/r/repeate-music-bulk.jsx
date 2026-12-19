import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n4ikkbpfv.css';
import '../../css/k/kwxpt-b9q.css';
import '../../css/y/y53d_nbld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="n4ikkbpfv"/><path class="kwxpt-b9q"/><path class="y53d_nbld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeate-music-bulk"} {...others} />);
}

export default Component;
