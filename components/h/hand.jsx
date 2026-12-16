import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/ldxigibfb.css';
import '../../css/i/ikh2u2ixj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ldxigibfb wm-k"/><path class="ikh2u2ixj wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:hand"} {...others} />);
}

export default Component;
