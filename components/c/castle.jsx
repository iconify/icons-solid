import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/za2888pju.css';
import '../../css/w/wd-b0c95c.css';
import '../../css/z/zfl34yb4x.css';
import '../../css/n/nm1xkly5b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="za2888pju"/><path class="wd-b0c95c"/><path class="zfl34yb4x"/><path class="nm1xkly5b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:castle"} {...others} />);
}

export default Component;
