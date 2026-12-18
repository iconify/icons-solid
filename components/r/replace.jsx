import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/ha7h4ymxi.css';
import '../../css/x/x6uo8bbvu.css';
import '../../css/d/d9cqipt7l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ha7h4ymxi"/><path class="x6uo8bbvu"/><path class="d9cqipt7l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:replace"} {...others} />);
}

export default Component;
