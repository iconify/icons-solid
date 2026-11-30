import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u3rivwbxf.css';
import '../../css/c/czik2qvwl.css';
import '../../css/s/sgi-yngfy.css';
import '../../css/s/skn_-3b1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u3rivwbxf"/><path class="czik2qvwl"/><path class="sgi-yngfy"/><path class="skn_-3b1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:receipt"} {...others} />);
}

export default Component;
