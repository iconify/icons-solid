import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b3la0o58o.css';
import '../../css/w/w4k2ltn9s.css';
import '../../css/l/lpa8k6buk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b3la0o58o"/><path class="w4k2ltn9s"/><path class="lpa8k6buk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flower-tulip"} {...others} />);
}

export default Component;
