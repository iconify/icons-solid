import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fgbe-niuo.css';
import '../../css/b/b6tbtz-ko.css';
import '../../css/w/w30fyozde.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fgbe-niuo"/><path class="b6tbtz-ko"/><path class="w30fyozde"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:mail-clock"} {...others} />);
}

export default Component;
