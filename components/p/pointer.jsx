import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d2i7x5b8p.css';
import '../../css/q/qgo0r984f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="d2i7x5b8p"/><path class="qgo0r984f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pointer"} {...others} />);
}

export default Component;
