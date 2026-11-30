import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qnsytubww.css';
import '../../css/n/na1u0vbvd.css';
import '../../css/m/mxg1uqzbf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qnsytubww"/><path class="na1u0vbvd"/><path class="mxg1uqzbf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fuel"} {...others} />);
}

export default Component;
