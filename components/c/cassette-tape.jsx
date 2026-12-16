import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nggz07nus.css';
import '../../css/f/fksjsbxlm.css';
import '../../css/d/dhvzdt4rw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="nggz07nus"/><path class="fksjsbxlm"/><path class="dhvzdt4rw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:cassette-tape"} {...others} />);
}

export default Component;
