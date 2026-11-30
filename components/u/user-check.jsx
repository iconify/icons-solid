import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e3bgwy-xz.css';
import '../../css/i/ivi462b9d.css';
import '../../css/c/c2gsislmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="e3bgwy-xz"/><path class="ivi462b9d"/><path class="c2gsislmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-check"} {...others} />);
}

export default Component;
