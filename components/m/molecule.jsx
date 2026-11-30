import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b7bka7qyp.css';
import '../../css/v/vz2mh8f9q.css';
import '../../css/w/wqngo9bap.css';
import '../../css/v/vxtjqnbop.css';
import '../../css/o/otsernnqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b7bka7qyp"/><path class="vz2mh8f9q"/><path class="wqngo9bap"/><path class="vxtjqnbop"/><path class="otsernnqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:molecule"} {...others} />);
}

export default Component;
