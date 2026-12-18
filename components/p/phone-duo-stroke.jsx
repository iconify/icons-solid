import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wfr-_wf8r.css';
import '../../css/k/k9z2c7b1h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wfr-_wf8r"/><path class="k9z2c7b1h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:phone-duo-stroke"} {...others} />);
}

export default Component;
