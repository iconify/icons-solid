import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rmnu7zcsq.css';
import '../../css/b/bi1179zyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rmnu7zcsq"/><path class="bi1179zyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:turtle"} {...others} />);
}

export default Component;
