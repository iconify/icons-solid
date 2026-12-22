import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g81x6jest.css';
import '../../css/b/b-3ej8zuf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="g81x6jest"/><path class="b-3ej8zuf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-backup"} {...others} />);
}

export default Component;
