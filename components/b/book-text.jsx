import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ivorxd0qf.css';
import '../../css/e/euo5xkb-i.css';
import '../../css/c/czik2qvwl.css';
import '../../css/z/z4u950rsn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ivorxd0qf"/><path class="euo5xkb-i"/><path class="czik2qvwl"/><path class="z4u950rsn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-text"} {...others} />);
}

export default Component;
