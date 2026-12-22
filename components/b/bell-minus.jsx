import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/fampvr_yo.css';
import '../../css/c/ce1wrrbuy.css';
import '../../css/r/rxnkmyb-c.css';
import '../../css/j/jprnakb2y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="fampvr_yo"/><path class="ce1wrrbuy"/><path class="rxnkmyb-c"/><path class="jprnakb2y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:bell-minus"} {...others} />);
}

export default Component;
