import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/v/vz84p0bnr.css';
import '../../css/y/yd2kgsbqt.css';
import '../../css/s/s9oxd9hxx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="asiyx6b6t"/><path class="vz84p0bnr"/><path class="yd2kgsbqt"/><path class="s9oxd9hxx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:microscope"} {...others} />);
}

export default Component;
