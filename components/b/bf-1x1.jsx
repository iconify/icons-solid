import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tcwpesbdp.css';
import '../../css/l/lo_ze6xrk.css';
import '../../css/g/g7zpl6y8j.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="tcwpesbdp"/><path class="lo_ze6xrk"/><path class="g7zpl6y8j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bf-1x1"} {...others} />);
}

export default Component;
