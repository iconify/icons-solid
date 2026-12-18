import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g0vgbcced.css';
import '../../css/k/k5fvm-bcl.css';
import '../../css/t/tu3ag9n9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="g0vgbcced"/><path class="k5fvm-bcl"/><path class="tu3ag9n9n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:vault"} {...others} />);
}

export default Component;
