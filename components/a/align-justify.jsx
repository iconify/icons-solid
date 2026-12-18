import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ybgsr3ihr.css';
import '../../css/i/is6_vcctw.css';
import '../../css/n/n9h5_9byn.css';
import '../../css/r/r3af1abja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ybgsr3ihr"/><path class="is6_vcctw"/><path class="n9h5_9byn"/><path class="r3af1abja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-justify"} {...others} />);
}

export default Component;
