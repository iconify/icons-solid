import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x-dlt7blj.css';
import '../../css/l/l22ehjm4a.css';
import '../../css/r/r6jo6hb4o.css';
import '../../css/t/t7wypobfx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x-dlt7blj"/><path class="l22ehjm4a"/><path class="r6jo6hb4o"/><path class="t7wypobfx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:smoke-detector"} {...others} />);
}

export default Component;
