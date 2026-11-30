import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r77uihbbb.css';
import '../../css/j/jfzfspbwx.css';
import '../../css/t/tp0sckcnv.css';
import '../../css/t/tpshu1lpz.css';
import '../../css/g/g60s734fk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r77uihbbb"/><path class="jfzfspbwx"/><path class="tp0sckcnv"/><path class="tpshu1lpz"/><path class="g60s734fk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:motorcycle"} {...others} />);
}

export default Component;
