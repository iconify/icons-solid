import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w_-kamd2p.css';
import '../../css/c/cr7vx_bsf.css';
import '../../css/h/hy0cu_rbb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w_-kamd2p wm-k"/><path class="cr7vx_bsf wm-k"/><path class="hy0cu_rbb wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:snake"} {...others} />);
}

export default Component;
