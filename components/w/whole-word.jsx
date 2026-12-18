import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t_j0sobsp.css';
import '../../css/y/y_fezwb6g.css';
import '../../css/d/dqmbhob0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t_j0sobsp"/><path class="y_fezwb6g"/><path class="dqmbhob0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:whole-word"} {...others} />);
}

export default Component;
