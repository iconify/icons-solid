import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/ddex3gb-h.css';
import '../../css/k/k4tcwhxft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ddex3gb-h"/><path class="k4tcwhxft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:package"} {...others} />);
}

export default Component;
