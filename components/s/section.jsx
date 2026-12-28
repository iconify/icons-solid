import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xsm4cfk7e.css';
import '../../css/o/ocaezf9de.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xsm4cfk7e"/><path class="ocaezf9de"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:section"} {...others} />);
}

export default Component;
