import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ii0d2nxmv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ii0d2nxmv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wgpu-logo"} {...others} />);
}

export default Component;
