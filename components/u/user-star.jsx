import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yhywk9bjh.css';
import '../../css/o/ou_oetbxk.css';
import '../../css/a/acfajeblw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yhywk9bjh"/><path class="ou_oetbxk"/><path class="acfajeblw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-star"} {...others} />);
}

export default Component;
