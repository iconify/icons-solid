import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bn5cj-ban.css';
import '../../css/c/czgzx9bfv.css';
import '../../css/l/lbns4rj2x.css';
import '../../css/o/owgnjgb-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bn5cj-ban"/><path class="czgzx9bfv"/><path class="lbns4rj2x"/><path class="owgnjgb-y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:network"} {...others} />);
}

export default Component;
