import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jt4omzmtj.css';
import '../../css/z/zktovinbx.css';
import '../../css/n/n1v3uubeg.css';
import '../../css/x/x5-6csbbm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jt4omzmtj"/><path class="zktovinbx"/><path class="n1v3uubeg"/><path class="x5-6csbbm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gift-bag"} {...others} />);
}

export default Component;
