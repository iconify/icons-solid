import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c8isrwevn.css';
import '../../css/a/a32cnnbml.css';
import '../../css/d/d1emcj9db.css';
import '../../css/l/luevtxusz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c8isrwevn wm-k"/><path class="a32cnnbml wm-k"/><path class="d1emcj9db wm-k"/><path class="luevtxusz wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:abacus"} {...others} />);
}

export default Component;
