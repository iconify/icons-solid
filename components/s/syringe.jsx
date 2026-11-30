import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/omwyfsb0f.css';
import '../../css/v/vu56z3boz.css';
import '../../css/c/c078ynblu.css';
import '../../css/a/aakfujqtq.css';
import '../../css/o/orz7081vs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="omwyfsb0f"/><path class="vu56z3boz"/><path class="c078ynblu"/><path class="aakfujqtq"/><path class="orz7081vs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:syringe"} {...others} />);
}

export default Component;
