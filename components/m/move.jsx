import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ygrcqpbvd.css';
import '../../css/s/smt26gbvz.css';
import '../../css/l/ljitaibne.css';
import '../../css/z/z6pfk24wa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ygrcqpbvd"/><path class="smt26gbvz"/><path class="ljitaibne"/><path class="z6pfk24wa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:move"} {...others} />);
}

export default Component;
