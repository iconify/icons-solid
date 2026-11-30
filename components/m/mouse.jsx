import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gixweq-7y.css';
import '../../css/t/t-5sxxbsd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gixweq-7y"/><path class="t-5sxxbsd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mouse"} {...others} />);
}

export default Component;
