import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/d4i6gyb8y.css';
import '../../css/d/d-6oy8q3x.css';
import '../../css/o/oa2epwsnu.css';
import '../../css/m/m7qampo_m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="d4i6gyb8y wm-shadow"/><path class="d-6oy8q3x wm-shadow"/><path class="oa2epwsnu"/><path class="m7qampo_m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:fish"} {...others} />);
}

export default Component;
