import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xc-s242hm.css';
import '../../css/i/iw03qi3sx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xc-s242hm"/><path class="iw03qi3sx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:iteration-ccw"} {...others} />);
}

export default Component;
