import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n1v3uubeg.css';
import '../../css/k/k-sm-nbrg.css';
import '../../css/j/jsrtotble.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n1v3uubeg"/><path class="k-sm-nbrg"/><path class="jsrtotble"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flower-tulip"} {...others} />);
}

export default Component;
