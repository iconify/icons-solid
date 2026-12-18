import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/srbaf2kor.css';
import '../../css/l/lxtm5vbjq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="srbaf2kor"/><path class="lxtm5vbjq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:squares-exclude"} {...others} />);
}

export default Component;
