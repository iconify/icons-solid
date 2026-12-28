import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/clpkk8_rq.css';
import '../../css/i/icyrr3zjt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="clpkk8_rq"/><path class="icyrr3zjt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:snail"} {...others} />);
}

export default Component;
