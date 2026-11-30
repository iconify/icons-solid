import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m9d5s0qxt.css';
import '../../css/t/t2tup5tmx.css';
import '../../css/x/x1kx8wb6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m9d5s0qxt"/><path class="t2tup5tmx"/><path class="x1kx8wb6n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:replace"} {...others} />);
}

export default Component;
