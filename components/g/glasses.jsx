import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gqwst8bpl.css';
import '../../css/j/jeoakqunt.css';
import '../../css/b/bn2_a4bsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gqwst8bpl"/><path class="jeoakqunt"/><path class="bn2_a4bsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:glasses"} {...others} />);
}

export default Component;
