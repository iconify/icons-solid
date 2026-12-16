import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rdivqbcek.css';
import '../../css/w/wtt6gfbbk.css';
import '../../css/c/c8j0vsbem.css';
import '../../css/i/i4lnu5bzz.css';
import '../../css/c/cg3bfc_vb.css';
import '../../css/f/fzuq2k5kc.css';
import '../../css/c/cz-tvmmdz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rdivqbcek wm-k"/><path class="wm-k wtt6gfbbk"/><path class="c8j0vsbem wm-k"/><path class="i4lnu5bzz wm-k"/><path class="cg3bfc_vb wm-k"/><path class="fzuq2k5kc wm-k"/><path class="cz-tvmmdz wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:oven"} {...others} />);
}

export default Component;
