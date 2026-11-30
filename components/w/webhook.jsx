import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fgew00b5f.css';
import '../../css/d/d6zsxw5bo.css';
import '../../css/j/jtzz1pben.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fgew00b5f"/><path class="d6zsxw5bo"/><path class="jtzz1pben"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:webhook"} {...others} />);
}

export default Component;
