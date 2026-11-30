import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ed2sppb5s.css';
import '../../css/t/tjpkesxog.css';
import '../../css/m/m2vjesbgf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ed2sppb5s"/><path class="tjpkesxog"/><path class="m2vjesbgf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:unlink"} {...others} />);
}

export default Component;
