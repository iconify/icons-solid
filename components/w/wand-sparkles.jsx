import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/otlqz6q3a.css';
import '../../css/s/srxz3pvgj.css';
import '../../css/j/j3-3o2b7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="otlqz6q3a"/><path class="srxz3pvgj"/><path class="j3-3o2b7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wand-sparkles"} {...others} />);
}

export default Component;
