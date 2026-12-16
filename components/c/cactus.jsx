import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/ml_93qbyk.css';
import '../../css/e/eqxfxbbsm.css';
import '../../css/k/ktxlbkbon.css';
import '../../css/e/el_mqzk3m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="ml_93qbyk wm-shadow"/><path class="eqxfxbbsm wm-shadow"/><path class="ktxlbkbon"/><path class="el_mqzk3m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:cactus"} {...others} />);
}

export default Component;
