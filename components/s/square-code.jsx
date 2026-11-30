import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cfh2k6bnq.css';
import '../../css/b/bh9d95b1h.css';
import '../../css/x/x4kbs_b5y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cfh2k6bnq"/><path class="bh9d95b1h"/><path class="x4kbs_b5y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:square-code"} {...others} />);
}

export default Component;
