import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rxc0-5b9p.css';
import '../../css/m/m3ru_yqoy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rxc0-5b9p"/><path class="m3ru_yqoy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:hand-truck"} {...others} />);
}

export default Component;
