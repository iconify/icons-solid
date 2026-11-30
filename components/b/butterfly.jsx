import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k9-g8-p_z.css';
import '../../css/u/ukhsrgbqn.css';
import '../../css/p/pms96acfa.css';
import '../../css/q/qpinm7n9u.css';
import '../../css/g/gpj0uh6nu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k9-g8-p_z"/><path class="ukhsrgbqn"/><path class="pms96acfa"/><path class="qpinm7n9u"/><path class="gpj0uh6nu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:butterfly"} {...others} />);
}

export default Component;
