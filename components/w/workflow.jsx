import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlja4ky5z.css';
import '../../css/z/zv9amn04m.css';
import '../../css/s/sk7p9q68l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dlja4ky5z"/><path class="zv9amn04m"/><path class="sk7p9q68l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:workflow"} {...others} />);
}

export default Component;
