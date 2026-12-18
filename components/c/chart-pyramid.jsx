import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h1mpgzb8h.css';
import '../../css/b/b6ybteb2y.css';
import '../../css/o/o96uanfkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h1mpgzb8h"/><path class="b6ybteb2y"/><path class="o96uanfkn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-pyramid"} {...others} />);
}

export default Component;
