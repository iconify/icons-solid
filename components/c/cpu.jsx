import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s53brs6cx.css';
import '../../css/w/wk71u3b5k.css';
import '../../css/w/wc416ovia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s53brs6cx"/><path class="wk71u3b5k"/><path class="wc416ovia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cpu"} {...others} />);
}

export default Component;
