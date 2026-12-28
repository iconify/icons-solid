import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r7jt_jeyn.css';
import '../../css/g/goz9xpbzp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r7jt_jeyn"/><path class="goz9xpbzp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:turntable"} {...others} />);
}

export default Component;
